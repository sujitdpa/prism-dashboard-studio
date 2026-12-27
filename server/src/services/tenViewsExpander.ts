import {
  getTremorBlockMeta,
  getVisualBandRank,
  getWidgetsForDemo,
  matchDemoIdForDashboard,
  resolveTremorBlockId,
  WIDGET_REGISTRY,
  type DashboardBrief,
  type DashboardPlan,
  type DashboardSpec,
  type DashboardTab,
  type DomainWidgetPreset,
  type PlanTab,
  type WidgetSpec,
} from '../../../shared/src/index.js';
import { repairTabLayout } from './validator.js';

export const TARGET_VIEW_COUNT = 10;

interface ViewBlueprint {
  slug: string;
  label: string;
  icon: string;
  purpose: string;
  pick: (presets: DomainWidgetPreset[], idx: number) => DomainWidgetPreset[];
}

function byTypes(presets: DomainWidgetPreset[], types: string[]): DomainWidgetPreset[] {
  return presets.filter((w) => types.includes(w.widget.type));
}

function fallbackSlice(presets: DomainWidgetPreset[], start: number, count: number): DomainWidgetPreset[] {
  const out: DomainWidgetPreset[] = [];
  for (let i = 0; i < count && presets.length > 0; i++) {
    out.push(presets[(start + i) % presets.length]);
  }
  return out;
}

const SUPPLEMENTAL_VIEW_BLUEPRINTS: ViewBlueprint[] = [
  {
    slug: 'scorecard',
    label: 'KPI Scorecard',
    icon: 'layout-dashboard',
    purpose: 'Headline metrics, targets, and attainment gauges at a glance.',
    pick: (p) => {
      const m = byTypes(p, ['kpi_card', 'gauge']);
      return m.length >= 2 ? m.slice(0, 4) : fallbackSlice(p, 0, 3);
    },
  },
  {
    slug: 'trends',
    label: 'Trends & Pacing',
    icon: 'activity',
    purpose: 'Time-series momentum, period comparisons, and velocity curves.',
    pick: (p) => {
      const m = byTypes(p, ['line', 'area', 'bar']);
      return m.length >= 1 ? [...m, ...byTypes(p, ['kpi_card']).slice(0, 1)].slice(0, 3) : fallbackSlice(p, 2, 3);
    },
  },
  {
    slug: 'mix',
    label: 'Mix & Rankings',
    icon: 'bar-chart-3',
    purpose: 'Category share breakdowns and ranked performance comparisons.',
    pick: (p) => {
      const m = byTypes(p, ['horizontal_bar', 'donut', 'pie', 'allocation_grid']);
      return m.length >= 1 ? m.slice(0, 3) : fallbackSlice(p, 3, 3);
    },
  },
  {
    slug: 'flow',
    label: 'Process & Flow',
    icon: 'activity',
    purpose: 'Stage-by-stage conversion funnel, route corridors, or workflow schematic.',
    pick: (p) => {
      const m = byTypes(p, ['pipeline_flow', 'route_map', 'funnel', 'timeline_roadmap']);
      return m.length >= 1 ? [...m, ...byTypes(p, ['gauge']).slice(0, 1)].slice(0, 3) : fallbackSlice(p, 4, 2);
    },
  },
  {
    slug: 'spatial',
    label: 'Operations Map',
    icon: 'globe',
    purpose: 'Spatial floor plan, status wall, geo map, or surge heatmap view.',
    pick: (p) => {
      const m = byTypes(p, ['floor_plan', 'status_matrix', 'geo_map', 'heatmap', 'route_map']);
      return m.length >= 1 ? [...m, ...byTypes(p, ['kpi_card']).slice(0, 1)].slice(0, 3) : fallbackSlice(p, 5, 2);
    },
  },
  {
    slug: 'benchmarks',
    label: 'Drivers & Risk',
    icon: 'bar-chart-3',
    purpose: 'Correlations, scorecards, outliers, and multi-axis benchmarks.',
    pick: (p) => {
      const m = byTypes(p, ['scatter', 'radar', 'heatmap', 'bar', 'horizontal_bar']);
      return m.length >= 1 ? m.slice(0, 3) : fallbackSlice(p, 6, 2);
    },
  },
  {
    slug: 'targets',
    label: 'Goals & SLA',
    icon: 'activity',
    purpose: 'Goal progress gauges, milestone timeline, and pacing checks.',
    pick: (p) => {
      const m = byTypes(p, ['gauge', 'timeline_roadmap', 'allocation_grid', 'kpi_card']);
      return m.length >= 1 ? m.slice(0, 3) : fallbackSlice(p, 7, 2);
    },
  },
  {
    slug: 'records',
    label: 'Data Ledger',
    icon: 'table-2',
    purpose: 'Searchable, sortable entity-level records and status flags.',
    pick: (p) => {
      const m = byTypes(p, ['data_table']);
      return m.length >= 1 ? [...m, ...byTypes(p, ['kpi_card']).slice(0, 1)] : fallbackSlice(p, 8, 2);
    },
  },
  {
    slug: 'insights',
    label: 'Executive Brief',
    icon: 'layout-dashboard',
    purpose: 'Decision-ready highlights, anomalies, and recommended next actions.',
    pick: (p) => {
      const m = byTypes(p, ['insight_card']);
      return m.length >= 1 ? [...m, ...byTypes(p, ['gauge', 'kpi_card']).slice(0, 2)].slice(0, 3) : fallbackSlice(p, 9, 2);
    },
  },
];

function sizeHintFor(w: number): 'sm' | 'md' | 'lg' | 'full' {
  if (w >= 11) return 'full';
  if (w >= 7) return 'lg';
  if (w >= 5) return 'md';
  return 'sm';
}

function uniqueLabel(base: string, existing: Set<string>): string {
  const clean = base.trim();
  if (!existing.has(clean.toLowerCase())) {
    existing.add(clean.toLowerCase());
    return clean;
  }
  let n = 2;
  while (existing.has(`${clean} ${n}`.toLowerCase())) n++;
  const next = `${clean} ${n}`;
  existing.add(next.toLowerCase());
  return next;
}

export function ensureTenPlanTabs(
  plan: DashboardPlan,
  brief: DashboardBrief
): DashboardPlan {
  if (plan.tabs.length >= TARGET_VIEW_COUNT) return plan;

  const demoId = matchDemoIdForDashboard(plan.title, brief.context);
  const presets = getWidgetsForDemo(demoId);
  if (presets.length === 0) return plan;

  const existingLabels = new Set(plan.tabs.map((t) => t.label.trim().toLowerCase()));
  const existingIds = new Set(plan.tabs.map((t) => t.id));
  const nextTabs: PlanTab[] = [...plan.tabs];

  let bpIndex = 0;
  while (nextTabs.length < TARGET_VIEW_COUNT) {
    const bp = SUPPLEMENTAL_VIEW_BLUEPRINTS[bpIndex % SUPPLEMENTAL_VIEW_BLUEPRINTS.length];
    const picked = bp.pick(presets, bpIndex);
    const label = uniqueLabel(bp.label, existingLabels);
    let tabId = `tab_x_${bp.slug}`;
    if (existingIds.has(tabId)) {
      let c = 2;
      while (existingIds.has(`${tabId}_${c}`)) c++;
      tabId = `${tabId}_${c}`;
    }
    existingIds.add(tabId);

    nextTabs.push({
      id: tabId,
      label,
      icon: bp.icon,
      purpose: bp.purpose,
      widgets: picked.map((preset, wi) => ({
        id: `vx_${bp.slug}_${wi}_${preset.id}`,
        title: preset.widget.title,
        type: preset.widget.type,
        sizeHint: sizeHintFor(preset.recommendedSize.w),
        rationale: preset.widget.subtitle || bp.purpose,
      })),
    });
    bpIndex++;
  }

  return {
    ...plan,
    tabs: nextTabs,
  };
}

/**
 * Consolidates a DashboardPlan into exactly ONE cohesive single-page view
 * containing all relevant unique widgets without splitting them across tabs.
 */
export function collapsePlanToSingleView(plan: DashboardPlan): DashboardPlan {
  if (plan.tabs.length <= 1) return plan;

  const first = plan.tabs[0];
  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  const mergedWidgets: PlanTab['widgets'] = [];

  for (const tab of plan.tabs) {
    for (const w of tab.widgets) {
      const titleKey = w.title.trim().toLowerCase();
      if (seenIds.has(w.id) || seenTitles.has(titleKey)) continue;
      seenIds.add(w.id);
      seenTitles.add(titleKey);
      mergedWidgets.push(w);
      if (mergedWidgets.length >= 16) break;
    }
    if (mergedWidgets.length >= 16) break;
  }

  const orderedWidgets = mergedWidgets
    .map((w, idx) => ({
      w,
      idx,
      band: getVisualBandRank({
        type: w.type,
        blockId: w.type === 'tremor_block' ? w.blockId : undefined,
      }),
    }))
    .sort((a, b) => a.band - b.band || a.idx - b.idx)
    .map((entry) => entry.w);

  return {
    ...plan,
    tabs: [
      {
        ...first,
        id: first.id || 'overview',
        label: first.label || plan.title || 'Dashboard',
        purpose: first.purpose || plan.subtitle || 'Unified single-page dashboard view.',
        widgets: orderedWidgets.length > 0 ? orderedWidgets : first.widgets,
      },
    ],
  };
}

function buildWidgetsForSupplementalTab(
  tab: DashboardTab | PlanTab,
  presets: DomainWidgetPreset[]
): { widgets: WidgetSpec[]; layout: DashboardTab['layout'] } {
  const byId = new Map(presets.map((p) => [p.id, p]));
  const presetIds = presets.map((p) => p.id);

  const widgets: WidgetSpec[] = tab.widgets.map((pw, idx) => {
    const editedSubtitle =
      'rationale' in pw && typeof pw.rationale === 'string' ? pw.rationale.trim() : '';
    if (pw.type === 'tremor_block') {
      const rawBlockId = 'blockId' in pw && typeof pw.blockId === 'string' ? pw.blockId : undefined;
      const resolvedId = resolveTremorBlockId(rawBlockId, pw.title) ?? 'kpi_goal_card';
      const meta = getTremorBlockMeta(resolvedId);
      return {
        id: pw.id,
        type: 'tremor_block',
        title: pw.title || meta?.name || 'Tremor Block',
        subtitle: editedSubtitle || meta?.bestFor || meta?.description,
        blockId: resolvedId,
        category: meta?.category,
      };
    }
    // Match preset id embedded in `vx_<slug>_<idx>_<presetId>`
    const matchedKey = presetIds.find((pid) => pw.id.endsWith(`_${pid}`));
    const preset = (matchedKey ? byId.get(matchedKey) : undefined) || presets[idx % presets.length];
    const cloned = structuredClone(preset.widget);
    return {
      ...cloned,
      id: pw.id,
      title: pw.title || cloned.title,
      subtitle: editedSubtitle || cloned.subtitle,
    } as WidgetSpec;
  });

  const seededLayout = widgets.map((w, idx) => {
    const matchedKey = presetIds.find((pid) => w.id.endsWith(`_${pid}`));
    const preset = (matchedKey ? byId.get(matchedKey) : undefined) || presets[idx % presets.length];
    const meta = WIDGET_REGISTRY[w.type];
    const span = widgets.length === 1 ? 12 : Math.min(12, Math.max(meta.minW, preset.recommendedSize.w));
    return {
      i: w.id,
      x: 0,
      y: idx * 5,
      w: span,
      h: Math.max(meta.minH, preset.recommendedSize.h),
      minW: meta.minW,
      minH: meta.minH,
    };
  });

  return {
    widgets,
    layout: repairTabLayout(widgets, seededLayout),
  };
}

export function materializeSupplementalTab(
  planTab: PlanTab,
  title: string,
  context: string
): DashboardTab {
  const demoId = matchDemoIdForDashboard(title, context);
  const presets = getWidgetsForDemo(demoId);
  const { widgets, layout } = buildWidgetsForSupplementalTab(planTab, presets);
  return {
    id: planTab.id,
    label: planTab.label,
    icon: planTab.icon,
    description: planTab.purpose,
    widgets,
    layout,
  };
}

export function ensureTenDashboardTabs(spec: DashboardSpec): DashboardSpec {
  if (spec.tabs.length >= TARGET_VIEW_COUNT) return spec;

  const tempPlan: DashboardPlan = {
    title: spec.title,
    subtitle: spec.subtitle,
    recommendedTheme: spec.themeId,
    themeRationale: '',
    layoutArchetype: spec.layoutArchetype,
    density: spec.density,
    filters: spec.globalFilters,
    tabs: spec.tabs.map((t) => ({
      id: t.id,
      label: t.label,
      icon: t.icon,
      purpose: t.description || spec.subtitle,
      widgets: t.widgets.map((w) => ({
        id: w.id,
        title: w.title,
        type: w.type,
        sizeHint: 'md' as const,
        rationale: w.subtitle || '',
      })),
    })),
  };

  const expandedPlan = ensureTenPlanTabs(tempPlan, spec.brief);
  const extraPlanTabs = expandedPlan.tabs.slice(spec.tabs.length);
  const extraTabs = extraPlanTabs.map((pt) =>
    materializeSupplementalTab(pt, spec.title, spec.brief.context)
  );

  return {
    ...spec,
    tabs: [...spec.tabs, ...extraTabs],
  };
}
