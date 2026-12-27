import { describe, expect, it } from 'vitest';
import { DashboardBriefSchema, DashboardSpecSchema, type DatasetProfile } from '@shared/index.js';
import { buildBriefFromDatasetProfile, buildDashboardFromDataset } from '../lib/datasetDashboard.js';
import { tryParsePrismDashboardJson } from '../lib/exporters/jsonCsv.js';

function makeMixedProfile(): DatasetProfile {
  return {
    id: 'ds_abc123',
    filename: 'regional_sales_2026.csv',
    rowCount: 4,
    columnCount: 6,
    sizeBytes: 1024,
    mode: 'raw',
    createdAt: '2026-12-27T00:00:00.000Z',
    expiresAt: '2026-12-27T02:00:00.000Z',
    dateRange: { column: 'order_date', min: '2026-01-10', max: '2026-04-15' },
    columns: [
      {
        name: 'order_date',
        inferredType: 'date',
        nullCount: 0,
        nullRate: 0,
        uniqueCount: 4,
        min: '2026-01-10',
        max: '2026-04-15',
        topValues: [{ value: '2026-01-10', count: 1 }],
        sampleValues: ['2026-01-10', '2026-02-14'],
      },
      {
        name: 'revenue',
        inferredType: 'currency',
        nullCount: 0,
        nullRate: 0,
        uniqueCount: 4,
        min: 1200,
        max: 4800,
        mean: 2950,
        median: 2900,
        sum: 11800,
        topValues: [],
        sampleValues: ['$1,200', '$4,800'],
      },
      {
        name: 'units',
        inferredType: 'number',
        nullCount: 0,
        nullRate: 0,
        uniqueCount: 4,
        min: 10,
        max: 45,
        mean: 26,
        median: 25,
        sum: 104,
        topValues: [],
        sampleValues: ['10', '45'],
      },
      {
        name: 'margin_pct',
        inferredType: 'percent',
        nullCount: 0,
        nullRate: 0,
        uniqueCount: 4,
        min: 18,
        max: 34,
        mean: 26.5,
        median: 26,
        sum: 106,
        topValues: [],
        sampleValues: ['18%', '34%'],
      },
      {
        name: 'segment',
        inferredType: 'category',
        nullCount: 0,
        nullRate: 0,
        uniqueCount: 2,
        topValues: [
          { value: 'Enterprise', count: 2 },
          { value: 'SMB', count: 2 },
        ],
        sampleValues: ['Enterprise', 'SMB'],
      },
      {
        name: 'country',
        inferredType: 'geo',
        nullCount: 0,
        nullRate: 0,
        uniqueCount: 3,
        topValues: [
          { value: 'United States', count: 2 },
          { value: 'Germany', count: 1 },
          { value: 'Japan', count: 1 },
        ],
        sampleValues: ['United States', 'Germany', 'Japan'],
      },
    ],
    sampleRows: [
      { order_date: '2026-01-10', revenue: '$1,200', units: 10, margin_pct: '18%', segment: 'SMB', country: 'Germany' },
      { order_date: '2026-02-14', revenue: '$3,100', units: 28, margin_pct: '25%', segment: 'Enterprise', country: 'United States' },
      { order_date: '2026-03-08', revenue: '$2,700', units: 21, margin_pct: '29%', segment: 'SMB', country: 'Japan' },
      { order_date: '2026-04-15', revenue: '$4,800', units: 45, margin_pct: '34%', segment: 'Enterprise', country: 'United States' },
    ],
    precomputedAggregations: [
      {
        id: 'time_order_date_revenue',
        label: 'revenue by order_date',
        groupBy: 'order_date',
        metric: 'revenue',
        agg: 'sum',
        rows: [
          { key: '2026-01', value: 1200, count: 1 },
          { key: '2026-02', value: 3100, count: 1 },
          { key: '2026-03', value: 2700, count: 1 },
          { key: '2026-04', value: 4800, count: 1 },
        ],
      },
    ],
  };
}

describe('buildDashboardFromDataset', () => {
  it('builds a schema-valid single-page dashboard straight from a mixed dataset profile', () => {
    const spec = buildDashboardFromDataset(makeMixedProfile(), {
      themeId: 'obsidian_dark',
      density: 'compact',
    });

    const parsed = DashboardSpecSchema.safeParse(spec);
    expect(parsed.success).toBe(true);
    expect(spec.title).toBe('Regional Sales 2026');
    expect(spec.themeId).toBe('obsidian_dark');
    expect(spec.density).toBe('compact');
    expect(spec.dataSource.type).toBe('dataset');
    expect(spec.dataSource.datasetName).toBe('regional_sales_2026.csv');
    expect(spec.model).toBe('instant-dataset-profiler');

    expect(spec.tabs.length).toBe(1);
    const page = spec.tabs[0];
    const widgetTypes = page.widgets.map((w) => w.type);
    expect(widgetTypes).toContain('kpi_card');
    expect(widgetTypes).toContain('area');
    expect(widgetTypes).toContain('donut');
    expect(widgetTypes).toContain('geo_map');
    expect(widgetTypes).toContain('scatter');
    expect(widgetTypes).toContain('insight_card');
    expect(widgetTypes).toContain('data_table');

    // KPIs appear first, insights after charts, data table last
    const firstKpi = widgetTypes.indexOf('kpi_card');
    const firstChart = widgetTypes.findIndex((t) => t === 'area' || t === 'donut' || t === 'bar' || t === 'geo_map' || t === 'scatter');
    const firstInsight = widgetTypes.indexOf('insight_card');
    const tableIdx = widgetTypes.indexOf('data_table');
    expect(firstKpi).toBeLessThan(firstChart);
    expect(firstChart).toBeLessThan(firstInsight);
    expect(tableIdx).toBe(widgetTypes.length - 1);

    // Numeric strings coerced for scatter & table sorting
    expect(spec.datasets.records[0].revenue).toBe(1200);
    expect(spec.datasets.records[0].margin_pct).toBe(18);

    // Filters generated from real categorical columns
    expect(spec.globalFilters.some((f) => f.type === 'search')).toBe(true);
    expect(spec.globalFilters.some((f) => f.field === 'segment')).toBe(true);
  });

  it('handles numeric-only profiles without crashing', () => {
    const profile: DatasetProfile = {
      id: 'ds_num',
      filename: 'metrics.json',
      rowCount: 3,
      columnCount: 2,
      sizeBytes: 256,
      mode: 'raw',
      createdAt: '2026-12-27T00:00:00.000Z',
      expiresAt: '2026-12-27T02:00:00.000Z',
      columns: [
        { name: 'latency_ms', inferredType: 'number', nullCount: 0, nullRate: 0, uniqueCount: 3, min: 12, max: 48, mean: 28, median: 24, sum: 84, topValues: [], sampleValues: [] },
        { name: 'rps', inferredType: 'number', nullCount: 0, nullRate: 0, uniqueCount: 3, min: 100, max: 400, mean: 250, median: 250, sum: 750, topValues: [], sampleValues: [] },
      ],
      sampleRows: [
        { latency_ms: 12, rps: 100 },
        { latency_ms: 24, rps: 250 },
        { latency_ms: 48, rps: 400 },
      ],
      precomputedAggregations: [],
    };

    const spec = buildDashboardFromDataset(profile);
    expect(DashboardSpecSchema.safeParse(spec).success).toBe(true);
    expect(spec.tabs.length).toBe(1);
    const widgetTypes = spec.tabs[0].widgets.map((w) => w.type);
    expect(widgetTypes).toContain('scatter');
    expect(widgetTypes).toContain('data_table');
  });

  it('handles categorical-only profiles with null warnings cleanly', () => {
    const profile: DatasetProfile = {
      id: 'ds_cat',
      filename: 'feedback_tags.csv',
      rowCount: 5,
      columnCount: 2,
      sizeBytes: 128,
      mode: 'raw',
      createdAt: '2026-12-27T00:00:00.000Z',
      expiresAt: '2026-12-27T02:00:00.000Z',
      columns: [
        {
          name: 'status',
          inferredType: 'category',
          nullCount: 0,
          nullRate: 0,
          uniqueCount: 2,
          topValues: [
            { value: 'Open', count: 3 },
            { value: 'Closed', count: 2 },
          ],
          sampleValues: ['Open', 'Closed'],
        },
        {
          name: 'notes',
          inferredType: 'string',
          nullCount: 2,
          nullRate: 0.4,
          uniqueCount: 3,
          topValues: [],
          sampleValues: ['Follow up'],
        },
      ],
      sampleRows: [
        { status: 'Open', notes: 'Follow up' },
        { status: 'Closed', notes: '' },
      ],
      precomputedAggregations: [],
    };

    const spec = buildDashboardFromDataset(profile);
    expect(DashboardSpecSchema.safeParse(spec).success).toBe(true);
    expect(spec.tabs.length).toBe(1);
    const insight = spec.tabs[0].widgets.find((w) => w.type === 'insight_card');
    expect(insight && insight.type === 'insight_card' && insight.tone).toBe('warning');
  });
});

describe('tryParsePrismDashboardJson', () => {
  it('returns the exact original DashboardSpec for an exported Prism JSON', () => {
    const original = buildDashboardFromDataset(makeMixedProfile(), {
      themeId: 'modern_ocean',
      density: 'spacious',
    });
    const raw = JSON.stringify(original, null, 2);

    const restored = tryParsePrismDashboardJson(raw);
    expect(restored).not.toBeNull();
    expect(restored).toEqual(original);
    expect(restored?.updatedAt).toBe(original.updatedAt);
    expect(restored?.id).toBe(original.id);
    expect(restored?.themeId).toBe('modern_ocean');
    expect(restored?.tabs.length).toBe(original.tabs.length);
  });

  it('returns null for raw data JSON arrays, envelopes, and invalid JSON', () => {
    expect(tryParsePrismDashboardJson(JSON.stringify([{ revenue: 100, region: 'US' }]))).toBeNull();
    expect(tryParsePrismDashboardJson(JSON.stringify({ data: [{ a: 1 }] }))).toBeNull();
    expect(tryParsePrismDashboardJson(JSON.stringify({ title: 'Not a dashboard' }))).toBeNull();
    expect(tryParsePrismDashboardJson('{broken json')).toBeNull();
  });
});

describe('buildBriefFromDatasetProfile', () => {
  it('synthesizes a schema-valid brief anchored to real dataset columns', () => {
    const brief = buildBriefFromDatasetProfile(makeMixedProfile(), {
      themeId: 'executive_slate',
      density: 'compact',
    });
    expect(DashboardBriefSchema.safeParse(brief).success).toBe(true);
    expect(brief.context).toContain('regional_sales_2026.csv');
    expect(brief.context).toContain('2026-01-10');
    expect(brief.keyMetrics).toEqual(['revenue', 'units', 'margin_pct']);
    expect(brief.preferredTheme).toBe('executive_slate');
    expect(brief.density).toBe('compact');
  });
});
