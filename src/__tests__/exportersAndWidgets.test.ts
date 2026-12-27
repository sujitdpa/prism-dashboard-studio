import { describe, expect, it } from 'vitest';
import { THEMES } from '@shared/index.js';
import { generateDemoDashboard, generateDemoPlan } from '../../server/src/services/demoFallback.js';
import { buildEChartOption } from '@/components/widgets/optionBuilders.js';
import { applyFiltersToRows } from '@/lib/filterEngine.js';
import { escapeCsvCell, parseImportedDashboardJson, rowsToCsv } from '@/lib/exporters/jsonCsv.js';
import { buildOfflineHtmlString } from '@/lib/exporters/offlineHtml.js';
import { buildReactExportZip } from '@/lib/exporters/reactZip.js';
import {
  generateTremorWidgetJsx,
  getTremorBlockGridSize,
  TREMOR_BLOCKS,
} from '@/lib/exporters/tremorJsx.js';
import { WidgetSpecSchema } from '@shared/index.js';

const sampleBrief = {
  context: 'E-commerce hardware store selling online globally.',
  intent: 'Track GMV, funnel conversion, and US/World regional performance.',
  purpose: 'Growth Analysis' as const,
  audience: 'Growth Team',
  keyMetrics: ['GMV', 'Conversion Rate', 'AOV', 'Repeat Rate'],
  preferredTheme: 'modern_ocean' as const,
  density: 'comfortable' as const,
};

describe('exporters, filterEngine & optionBuilders', () => {
  it('neutralizes CSV formula injection and escapes quotes', () => {
    expect(escapeCsvCell('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)");
    expect(escapeCsvCell('@cmd|calc')).toBe("'@cmd|calc");
    expect(escapeCsvCell(-42.5)).toBe('-42.5');
    expect(escapeCsvCell('Hello, "World"')).toBe('"Hello, ""World"""');
    const csv = rowsToCsv([{ name: 'Alpha', formula: '=1+1' }]);
    expect(csv).toContain("'=1+1");
  });

  it('builds valid ECharts options for all analytical & geo widget types across domains', () => {
    const briefs = [
      sampleBrief,
      {
        context: 'Multi-specialty outpatient clinic with Cardiology, Pediatrics, and ER Triage.',
        intent: 'Track patient satisfaction and arrival surges.',
        purpose: 'Presentation' as const,
        audience: 'Medical Director',
        keyMetrics: [],
        preferredTheme: 'auto' as const,
        density: 'comfortable' as const,
      },
      {
        context: 'Regional multifamily real estate operator across Austin, Seattle, and Denver.',
        intent: 'Compare state-level Net Operating Income and cap rates.',
        purpose: 'Financial Review' as const,
        audience: 'Investment Committee',
        keyMetrics: [],
        preferredTheme: 'auto' as const,
        density: 'comfortable' as const,
      },
      {
        context: 'Corporate treasury and cashflow planning for a Series B startup.',
        intent: 'Monitor monthly burn, runway, and expense mix.',
        purpose: 'Financial Review' as const,
        audience: 'CFO',
        keyMetrics: [],
        preferredTheme: 'auto' as const,
        density: 'comfortable' as const,
      },
    ];

    const seenTypes = new Set<string>();
    for (const brief of briefs) {
      const spec = generateDemoDashboard(brief, generateDemoPlan(brief));
      const theme = THEMES[spec.themeId];
      const nonEchartsTypes = new Set([
        'kpi_card',
        'data_table',
        'insight_card',
        'floor_plan',
        'route_map',
        'pipeline_flow',
        'timeline_roadmap',
        'status_matrix',
        'allocation_grid',
      ]);
      const chartWidgets = spec.tabs.flatMap((t) =>
        t.widgets.filter((w) => !nonEchartsTypes.has(w.type))
      );
      for (const w of chartWidgets) {
        seenTypes.add(w.type);
        const rows = ('inlineData' in w && w.inlineData) || (w.datasetKey ? spec.datasets[w.datasetKey] || [] : []);
        const opt = buildEChartOption(w, rows, theme);
        expect(opt.series).toBeDefined();
      }
    }
    expect(seenTypes.size).toBeGreaterThanOrEqual(9);
  });

  it('filters inline rows using global filter values', () => {
    const rows = [
      { segment: 'Direct', period: 'Q4', revenue: 100 },
      { segment: 'Email', period: 'Q4', revenue: 200 },
      { segment: 'Direct', period: 'Q1', revenue: 50 },
    ];
    const filters = [
      { id: 'f1', label: 'Segment', type: 'select' as const, field: 'segment' },
      { id: 'f2', label: 'Search', type: 'search' as const, field: '__search__' },
    ];
    expect(applyFiltersToRows(rows, filters, { f1: 'Direct' }).length).toBe(2);
    expect(applyFiltersToRows(rows, filters, { f1: 'Direct', f2: 'Q4' }).length).toBe(1);
  });

  it('generates self-contained offline HTML safely escaping script tags and bundling used maps', () => {
    const reBrief = {
      context: 'Regional multifamily real estate operator across Austin, Seattle, and Denver.',
      intent: 'Compare state-level Net Operating Income and cap rates.',
      purpose: 'Financial Review' as const,
      audience: 'Investment Committee',
      keyMetrics: [],
      preferredTheme: 'auto' as const,
      density: 'comfortable' as const,
    };
    const spec = generateDemoDashboard(reBrief, generateDemoPlan(reBrief));
    spec.title = 'Safe </script> Title';
    const html = buildOfflineHtmlString(spec, 'window.echarts = { registerMap(){}, init(){ return { setOption(){}, resize(){}, dispose(){} }; } };');
    expect(html).toContain('<!doctype html>');
    expect(html).toContain('prism_us');
    expect(html).toContain("w.type === 'floor_plan'");
    expect(html).toContain("w.type === 'route_map'");
    expect(html).toContain("w.type === 'pipeline_flow'");
    expect(html).toContain("w.type === 'timeline_roadmap'");
    expect(html).toContain("w.type === 'status_matrix'");
    expect(html).toContain("w.type === 'allocation_grid'");
    expect(html).toContain("w.type === 'tremor_block'");
    expect(html).not.toContain('Safe </script> Title');
  });

  it('generates runnable multi-file React + Tailwind ZIP archive', async () => {
    const spec = generateDemoDashboard(sampleBrief, generateDemoPlan(sampleBrief));
    const reimported = parseImportedDashboardJson(JSON.stringify(spec));
    expect(reimported.id).toBe(spec.id);

    const zip = await buildReactExportZip(spec);
    const files = Object.keys(zip.files);
    expect(files).toContain('package.json');
    expect(files).toContain('src/components/Dashboard.tsx');
    expect(files).toContain('src/components/widgets/ChartCard.tsx');
    expect(files).toContain('src/data.ts');
    expect(files).toContain('src/theme.css');
  });

  it('generates valid copy-paste Tremor JSX for widgets and replicates all 32 Tremor blocks verbatim', () => {
    const spec = generateDemoDashboard(sampleBrief, generateDemoPlan(sampleBrief));
    const allWidgets = spec.tabs.flatMap((t) => t.widgets);
    const kpi = allWidgets.find((w) => w.type === 'kpi_card');
    const insight = allWidgets.find((w) => w.type === 'insight_card');
    const table = allWidgets.find((w) => w.type === 'data_table');
    const bar = allWidgets.find((w) => w.type === 'bar');
    const lineOrArea = allWidgets.find((w) => w.type === 'line' || w.type === 'area');
    const donut = allWidgets.find((w) => w.type === 'donut' || w.type === 'pie');
    const funnel = allWidgets.find((w) => w.type === 'funnel');
    const gauge = allWidgets.find((w) => w.type === 'gauge');

    expect(kpi && generateTremorWidgetJsx(kpi)).toContain('tabular-nums');
    expect(insight && generateTremorWidgetJsx(insight)).toContain('border-l-4');
    expect(table && generateTremorWidgetJsx(table, [{ a: 1 }])).toContain('<table');
    if (bar) expect(generateTremorWidgetJsx(bar, [{ x: 'Q1', y: 10 }])).toContain('BarChart');
    if (lineOrArea) expect(generateTremorWidgetJsx(lineOrArea, [{ x: 'Jan', y: 10 }])).toContain('<svg');
    if (donut) expect(generateTremorWidgetJsx(donut, [{ name: 'A', value: 10 }])).toContain('DonutChart');
    if (funnel) expect(generateTremorWidgetJsx(funnel, [{ name: 'Visit', value: 100 }])).toContain('Funnel');
    if (gauge) expect(generateTremorWidgetJsx(gauge)).toContain('ProgressCircle');

    expect(TREMOR_BLOCKS.length).toBe(32);
    const uniqueIds = new Set(TREMOR_BLOCKS.map((b) => b.id));
    expect(uniqueIds.size).toBe(TREMOR_BLOCKS.length);

    const categories = new Set(TREMOR_BLOCKS.map((b) => b.category));
    expect(categories).toEqual(
      new Set(['KPIs', 'Charts', 'Monitoring', 'Breakdown', 'Narrative', 'Tables', 'Controls', 'Layout'])
    );

    for (const block of TREMOR_BLOCKS) {
      expect(block.code).toContain('export function');
      const widget = {
        id: `w_${block.id}`,
        type: 'tremor_block' as const,
        title: block.name,
        subtitle: block.description,
        blockId: block.id,
        category: block.category,
      };
      expect(WidgetSpecSchema.safeParse(widget).success).toBe(true);
      expect(generateTremorWidgetJsx(widget)).toBe(block.code);
      const size = getTremorBlockGridSize(block);
      expect(size.w).toBeGreaterThanOrEqual(2);
      expect(size.w).toBeLessThanOrEqual(12);
      expect(size.h).toBeGreaterThanOrEqual(2);
    }
  });

  it('resolves real dataset rows for core and official Tremor blocks and exports live visuals in JSX, HTML, and ZIP', async () => {
    const { resolveTremorBlockData } = await import('@shared/index.js');
    const rows = [
      { region: 'North America', revenue: '$2,400,000', margin: '32%', status: 'Operational' },
      { region: 'EMEA', revenue: '$1,500,000', margin: '28%', status: 'Operational' },
      { region: 'APAC', revenue: '$900,000', margin: '24%', status: 'Degraded' },
    ];

    // Official block ID resolves to previewId & aggregates live rows
    const kpiResolved = resolveTremorBlockData(
      {
        id: 'w_off_kpi',
        type: 'tremor_block',
        title: 'Total Regional Revenue',
        blockId: 'kpi-card-01',
        target: 5000000,
      },
      rows
    );
    expect(kpiResolved.previewId).toBe('kpi_goal_card');
    expect(kpiResolved.hasLiveData).toBe(true);
    expect(kpiResolved.kpi.rawValue).toBe(4800000);
    expect(kpiResolved.kpi.formattedValue).toBe('$4.80M');
    expect(kpiResolved.kpi.progressPct).toBe(96);
    expect(kpiResolved.barList[0].name).toBe('North America');
    expect(kpiResolved.donut.items.length).toBe(3);

    // Unbound gallery preview cleanly falls back to sample defaults
    const galleryResolved = resolveTremorBlockData({ blockId: 'kpi_goal_card' }, []);
    expect(galleryResolved.hasLiveData).toBe(false);
    expect(galleryResolved.kpi.formattedValue).toBe('$4.86M');

    // Data-bound JSX uses actual row entities instead of static placeholder strings
    const listWidget = {
      id: 'w_list',
      type: 'tremor_block' as const,
      title: 'Regional Revenue Ranking',
      subtitle: 'Top territories by booked ARR',
      blockId: 'ranked_bar_list',
      category: 'Breakdown',
    };
    const boundJsx = generateTremorWidgetJsx(listWidget, rows);
    expect(boundJsx).toContain('North America');
    expect(boundJsx).not.toContain('Organic Search');

    // Exporters render real Tremor blocks and embed TREMOR_PREVIEW_MAP / TremorBlockCard
    const spec = generateDemoDashboard(sampleBrief, generateDemoPlan(sampleBrief));
    spec.datasets.records = rows;
    spec.tabs[0].widgets.push({
      id: 'w_tr_export',
      type: 'tremor_block',
      title: 'Official Revenue KPI',
      subtitle: 'Live revenue vs target',
      blockId: 'kpi-card-01',
      category: 'KPIs',
      target: 5000000,
      format: 'currency',
    });
    spec.tabs[0].layout.push({ i: 'w_tr_export', x: 0, y: 20, w: 4, h: 3 });

    const html = buildOfflineHtmlString(spec, 'window.echarts = { registerMap(){}, init(){ return { setOption(){}, resize(){}, dispose(){} }; } };');
    expect(html).toContain('TREMOR_PREVIEW_MAP');
    expect(html).toContain('"kpi-card-01":"kpi_goal_card"');
    expect(html).not.toContain('Block ID: ');

    const zip = await buildReactExportZip(spec);
    const zipFiles = Object.keys(zip.files);
    expect(zipFiles).toContain('src/components/widgets/TremorBlockCard.tsx');
    const dataTs = await zip.file('src/data.ts')?.async('string');
    expect(dataTs).toContain('TREMOR_PREVIEW_MAP');
    expect(dataTs).toContain('kpi_goal_card');
    const dashTsx = await zip.file('src/components/Dashboard.tsx')?.async('string');
    expect(dashTsx).toContain('<TremorBlockCard');
  });
});
