import type {
  DashboardSpec,
  DashboardTab,
  GridItem,
  GlobalFilter,
  WidgetSpec,
} from './schema.js';
import { getOfficialTremorBlock } from './tremorOfficialCatalog.js';
import { SHOWCASE_SECTORS_A } from './showcase/sectorsA.js';
import { SHOWCASE_SECTORS_B } from './showcase/sectorsB.js';
import { buildGeneratedShowcaseDashboards } from './showcase/generated5000.js';
import {
  SHOWCASE_SECTORS,
  type ShowcaseDashboardEntry,
  type ShowcaseSector,
} from './showcase/types.js';

export type { ShowcaseDashboardEntry, ShowcaseSector };
export { SHOWCASE_SECTORS };

export const SHOWCASE_DASHBOARDS: ShowcaseDashboardEntry[] = [
  ...SHOWCASE_SECTORS_A,
  ...SHOWCASE_SECTORS_B,
  ...buildGeneratedShowcaseDashboards(101),
].sort((a, b) => a.rank - b.rank);

const SHOWCASE_MAP = new Map<string, ShowcaseDashboardEntry>(
  SHOWCASE_DASHBOARDS.map((d) => [d.id, d])
);

export function getShowcaseDashboard(id: string): ShowcaseDashboardEntry | undefined {
  return SHOWCASE_MAP.get(id);
}

/** Returns deduplicated official Tremor template IDs combined in a showcase entry. */
export function getShowcaseTemplateIds(entry: ShowcaseDashboardEntry): string[] {
  const raw = [
    ...entry.kpis.map((k) => k.blockId),
    entry.heroChart.blockId,
    entry.sideBreakdown.blockId,
    entry.ledger.blockId,
    entry.workflowPanel.blockId,
    ...entry.deepDive.map((d) => d.blockId),
  ];
  return Array.from(new Set(raw));
}

function deterministicFactor(rank: number, idx: number): number {
  const wave = Math.sin((idx + 1) * 1.15 + rank * 0.43);
  return 0.72 + (idx % 5) * 0.14 + wave * 0.12;
}

function buildShowcaseDatasetRows(entry: ShowcaseDashboardEntry): {
  records: Record<string, unknown>[];
  monthly: Record<string, unknown>[];
} {
  const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const records: Record<string, unknown>[] = [];

  for (let ei = 0; ei < entry.entities.length; ei++) {
    const entity = entry.entities[ei];
    const seg = entry.segments[ei % entry.segments.length];
    const factor = deterministicFactor(entry.rank, ei);
    const primaryVal =
      entry.baseMetric >= 100
        ? Math.round(entry.baseMetric * factor)
        : Number((entry.baseMetric * factor).toFixed(2));
    const secRaw = entry.secondaryBase * (0.94 + (ei % 3) * 0.035);
    const secondaryVal =
      entry.ledger.secondaryFormat === 'percent'
        ? Math.min(99.9, Math.max(1.2, Number(secRaw.toFixed(1))))
        : Number(secRaw.toFixed(1));
    const growthPct = Number((((factor - 0.88) * 32) + (ei === 4 ? -3.4 : 4.2)).toFixed(1));
    const status = ei === 4 && entry.rank % 3 !== 0 ? 'Watch' : 'Healthy';

    records.push({
      entity,
      segment: seg,
      period: months[(ei + 3) % months.length],
      primaryMetric: primaryVal,
      secondaryMetric: secondaryVal,
      deltaPct: growthPct,
      status,
    });
  }

  const monthly: Record<string, unknown>[] = months.map((period, mi) => {
    const growth = 0.82 + mi * 0.045 + Math.sin(mi * 0.9 + entry.rank * 0.25) * 0.05;
    const s1 =
      entry.baseMetric >= 100
        ? Math.round(entry.baseMetric * growth)
        : Number((entry.baseMetric * growth).toFixed(2));
    const s2 =
      entry.baseMetric >= 100
        ? Math.round(entry.baseMetric * (growth * 0.86 + 0.06))
        : Number((entry.baseMetric * (growth * 0.86 + 0.06)).toFixed(2));
    return {
      period,
      seriesA: s1,
      seriesB: s2,
      segment: entry.segments[mi % entry.segments.length],
    };
  });

  return { records, monthly };
}

function makeTremorWidget(
  id: string,
  blockId: string,
  title: string,
  subtitle: string,
  extras: Partial<Extract<WidgetSpec, { type: 'tremor_block' }>>
): Extract<WidgetSpec, { type: 'tremor_block' }> {
  const official = getOfficialTremorBlock(blockId);
  return {
    id,
    type: 'tremor_block',
    title,
    subtitle,
    blockId,
    category: official?.prismCategory || 'KPIs',
    ...(official?.unitSpec.unit && !extras.unit ? { unit: official.unitSpec.unit } : {}),
    ...(official?.unitSpec.valueFormat && !extras.format ? { format: official.unitSpec.valueFormat } : {}),
    ...extras,
  };
}

/**
 * Converts any of the 100 deeply researched industry showcase entries into a full,
 * multi-tab, schema-valid DashboardSpec ready for Prism Studio editing and React/Vercel export.
 */
export function buildShowcaseDashboardSpec(entryOrId: string | ShowcaseDashboardEntry): DashboardSpec {
  const entry =
    typeof entryOrId === 'string'
      ? getShowcaseDashboard(entryOrId) ?? SHOWCASE_DASHBOARDS[0]
      : entryOrId;

  const { records, monthly } = buildShowcaseDatasetRows(entry);
  const nowIso = '2026-12-27T18:00:00.000Z';

  // Tab 1: Overview (3 KPIs + Hero Chart + Side Breakdown + Primary Ledger + Workflow Health)
  const kpiWidgets = entry.kpis.map((k, idx) =>
    makeTremorWidget(`w_kpi_${idx + 1}`, k.blockId, k.title, k.comparisonLabel, {
      value: k.value,
      ...(k.target !== undefined ? { target: k.target } : {}),
      delta: k.delta,
      deltaLabel: k.deltaLabel ?? `${k.delta > 0 ? '+' : ''}${k.delta}%`,
      comparisonLabel: k.comparisonLabel,
      format: k.format,
      ...(k.unit ? { unit: k.unit } : {}),
      datasetKey: 'records',
      xKey: 'entity',
      valueKey: 'primaryMetric',
    })
  );

  const heroWidget = makeTremorWidget(
    'w_hero_trend',
    entry.heroChart.blockId,
    entry.heroChart.title,
    entry.heroChart.subtitle,
    {
      datasetKey: 'monthly',
      xKey: 'period',
      series: [
        { key: 'seriesA', label: entry.seriesLabels[0] },
        { key: 'seriesB', label: entry.seriesLabels[1] },
      ],
      ...(entry.heroChart.format ? { format: entry.heroChart.format } : {}),
      ...(entry.heroChart.unit ? { unit: entry.heroChart.unit } : {}),
      inlineData: monthly,
    }
  );

  const sideWidget = makeTremorWidget(
    'w_side_breakdown',
    entry.sideBreakdown.blockId,
    entry.sideBreakdown.title,
    entry.sideBreakdown.subtitle,
    {
      datasetKey: 'records',
      nameKey: 'entity',
      xKey: 'entity',
      valueKey: 'primaryMetric',
      ...(entry.sideBreakdown.format ? { format: entry.sideBreakdown.format } : {}),
      ...(entry.sideBreakdown.unit ? { unit: entry.sideBreakdown.unit } : {}),
      inlineData: records,
    }
  );

  const ledgerWidget = makeTremorWidget(
    'w_primary_ledger',
    entry.ledger.blockId,
    entry.ledger.title,
    entry.ledger.subtitle,
    {
      datasetKey: 'records',
      xKey: 'entity',
      valueKey: 'primaryMetric',
      format: entry.ledger.primaryFormat,
      columns: [
        { key: 'entity', label: entry.ledger.entityColLabel, sortable: true },
        { key: 'segment', label: entry.ledger.segmentColLabel, sortable: true },
        {
          key: 'primaryMetric',
          label: entry.ledger.primaryColLabel,
          format: entry.ledger.primaryFormat,
          align: 'right',
          sortable: true,
        },
        {
          key: 'secondaryMetric',
          label: entry.ledger.secondaryColLabel,
          format: entry.ledger.secondaryFormat,
          align: 'right',
          sortable: true,
        },
        { key: 'status', label: 'Status', badge: true, sortable: true },
      ],
      inlineData: records,
    }
  );

  const workflowWidget = makeTremorWidget(
    'w_workflow_panel',
    entry.workflowPanel.blockId,
    entry.workflowPanel.title,
    entry.workflowPanel.subtitle,
    {
      datasetKey: 'records',
      xKey: 'entity',
      valueKey: 'secondaryMetric',
      ...(entry.workflowPanel.format ? { format: entry.workflowPanel.format } : {}),
      ...(entry.workflowPanel.unit ? { unit: entry.workflowPanel.unit } : {}),
      inlineData: records,
    }
  );

  const overviewLayout: GridItem[] = [
    { i: 'w_kpi_1', x: 0, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
    { i: 'w_kpi_2', x: 4, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
    { i: 'w_kpi_3', x: 8, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
    { i: 'w_hero_trend', x: 0, y: 3, w: 8, h: 5, minW: 4, minH: 4 },
    { i: 'w_side_breakdown', x: 8, y: 3, w: 4, h: 5, minW: 3, minH: 4 },
    { i: 'w_primary_ledger', x: 0, y: 8, w: 8, h: 5, minW: 4, minH: 4 },
    { i: 'w_workflow_panel', x: 8, y: 8, w: 4, h: 5, minW: 3, minH: 3 },
  ];

  // Tab 2: Deep Dive & Controls (3 additional Tremor templates combined cleanly)
  const [dd0, dd1, dd2] = entry.deepDive;
  const deepDiveWidgets: WidgetSpec[] = [
    makeTremorWidget('w_dd_controls', dd0.blockId, dd0.title, dd0.subtitle, {
      datasetKey: 'records',
      xKey: 'entity',
      valueKey: 'primaryMetric',
      inlineData: records,
    }),
    makeTremorWidget('w_dd_analysis', dd1.blockId, dd1.title, dd1.subtitle, {
      datasetKey: 'monthly',
      xKey: 'period',
      series: [
        { key: 'seriesA', label: entry.seriesLabels[0] },
        { key: 'seriesB', label: entry.seriesLabels[1] },
      ],
      ...(dd1.format ? { format: dd1.format } : {}),
      ...(dd1.unit ? { unit: dd1.unit } : {}),
      inlineData: monthly,
    }),
    makeTremorWidget('w_dd_governance', dd2.blockId, dd2.title, dd2.subtitle, {
      datasetKey: 'records',
      xKey: 'entity',
      valueKey: 'secondaryMetric',
      ...(dd2.format ? { format: dd2.format } : {}),
      ...(dd2.unit ? { unit: dd2.unit } : {}),
      inlineData: records,
    }),
  ];

  const deepDiveLayout: GridItem[] = [
    { i: 'w_dd_controls', x: 0, y: 0, w: 12, h: 3, minW: 6, minH: 2 },
    { i: 'w_dd_analysis', x: 0, y: 3, w: 6, h: 5, minW: 4, minH: 4 },
    { i: 'w_dd_governance', x: 6, y: 3, w: 6, h: 5, minW: 4, minH: 4 },
  ];

  const tabs: DashboardTab[] = [
    {
      id: 'tab_overview',
      label: 'Executive Overview',
      icon: 'layout-dashboard',
      description: `${entry.useCase} · Tailored for ${entry.persona}`,
      layout: overviewLayout,
      widgets: [...kpiWidgets, heroWidget, sideWidget, ledgerWidget, workflowWidget],
    },
    {
      id: 'tab_deep_dive',
      label: 'Operations & Deep Dive',
      icon: 'layers',
      description: `Granular controls, benchmarks & governance for ${entry.sector}`,
      layout: deepDiveLayout,
      widgets: deepDiveWidgets,
    },
  ];

  const globalFilters: GlobalFilter[] = [
    {
      id: 'f_segment',
      label: entry.ledger.segmentColLabel,
      type: 'select',
      field: 'segment',
      datasetKey: 'records',
      options: ['All', ...entry.segments],
      defaultValue: 'All',
    },
    {
      id: 'f_status',
      label: 'Health Status',
      type: 'select',
      field: 'status',
      datasetKey: 'records',
      options: ['All', 'Healthy', 'Watch'],
      defaultValue: 'All',
    },
  ];

  return {
    schemaVersion: '1.0',
    id: `showcase_${entry.id}`,
    createdAt: nowIso,
    updatedAt: nowIso,
    title: entry.title,
    subtitle: `${entry.sector} · ${entry.useCase} — Built with ${getShowcaseTemplateIds(entry).length} curated Tremor UI templates`,
    themeId: entry.themeId,
    layoutArchetype: entry.layoutArchetype,
    density: entry.density,
    brief: {
      context: `${entry.sector}: ${entry.summary}`,
      intent: entry.useCase,
      outcome: entry.decisionImpact,
      purpose: entry.purpose,
      audience: entry.persona,
      keyMetrics: entry.kpis.map((k) => k.title),
      preferredTheme: entry.themeId,
      density: entry.density,
    },
    dataSource: {
      type: 'synthetic',
      rowCount: records.length,
    },
    datasets: {
      records,
      monthly,
    },
    globalFilters,
    tabs,
    generatedBy: 'demo',
    model: 'showcase-research-v1',
  };
}
