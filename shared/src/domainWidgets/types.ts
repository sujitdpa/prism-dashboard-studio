import type { StarterCategory } from '../starterDemos.js';
import type { ValueFormat, WidgetSpec, WidgetType } from '../schema.js';

export type WidgetPresetKind = 'KPI' | 'Chart' | 'Graphic' | 'Table' | 'Insight';

export interface DomainWidgetPreset {
  id: string;
  demoId: string;
  category: StarterCategory;
  kind: WidgetPresetKind;
  tags: string[];
  recommendedSize: { w: number; h: number };
  widget: WidgetSpec;
}

export const WIDGET_PRESET_KINDS: WidgetPresetKind[] = [
  'KPI',
  'Chart',
  'Graphic',
  'Table',
  'Insight',
];

export function kindForWidgetType(type: WidgetType): WidgetPresetKind {
  if (type === 'kpi_card' || type === 'gauge') return 'KPI';
  if (type === 'data_table') return 'Table';
  if (type === 'insight_card') return 'Insight';
  if (
    type === 'floor_plan' ||
    type === 'route_map' ||
    type === 'pipeline_flow' ||
    type === 'timeline_roadmap' ||
    type === 'status_matrix' ||
    type === 'allocation_grid' ||
    type === 'tremor_block' ||
    type === 'geo_map'
  ) {
    return 'Graphic';
  }
  return 'Chart';
}

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type WidgetSpecInput = DistributiveOmit<WidgetSpec, 'id'> & { id?: string };

export function p(
  demoId: string,
  category: StarterCategory,
  slug: string,
  recommendedSize: { w: number; h: number },
  tags: string[],
  widget: WidgetSpecInput
): DomainWidgetPreset {
  const id = `${demoId}_${slug}`;
  return {
    id,
    demoId,
    category,
    kind: kindForWidgetType(widget.type),
    tags,
    recommendedSize,
    widget: { ...widget, id } as WidgetSpec,
  };
}

export function kpiW(
  title: string,
  subtitle: string,
  value: number,
  format: ValueFormat,
  delta: number,
  comparisonLabel: string,
  sparkline: number[],
  opts?: {
    unit?: string;
    goodDirection?: 'up' | 'down';
    status?: 'positive' | 'warning' | 'negative' | 'neutral';
  }
): WidgetSpecInput {
  return {
    type: 'kpi_card',
    title,
    subtitle,
    value,
    format,
    unit: opts?.unit,
    delta,
    deltaDirection: delta > 0 ? 'up' : delta < 0 ? 'down' : 'neutral',
    goodDirection: opts?.goodDirection ?? 'up',
    comparisonLabel,
    sparkline,
    status: opts?.status ?? (delta >= 0 ? 'positive' : 'warning'),
  } as WidgetSpecInput;
}

export function lineW(
  title: string,
  subtitle: string,
  format: ValueFormat,
  seriesA: string,
  seriesB: string,
  points: Array<[string, number, number]>,
  type: 'line' | 'area' | 'bar' = 'line'
): WidgetSpecInput {
  return {
    type,
    title,
    subtitle,
    format,
    xKey: 'label',
    series: [
      { key: 'a', label: seriesA },
      { key: 'b', label: seriesB },
    ],
    smooth: type !== 'bar',
    showLegend: true,
    inlineData: points.map(([label, a, b]) => ({ label, a, b })),
  } as WidgetSpecInput;
}

export function hbarW(
  title: string,
  subtitle: string,
  format: ValueFormat,
  metricLabel: string,
  items: Array<[string, number]>,
  unit?: string
): WidgetSpecInput {
  return {
    type: 'horizontal_bar',
    title,
    subtitle,
    format,
    unit,
    xKey: 'label',
    series: [{ key: 'value', label: metricLabel }],
    showLegend: false,
    inlineData: items.map(([label, value]) => ({ label, value })),
  } as WidgetSpecInput;
}

export function donutW(
  title: string,
  subtitle: string,
  format: ValueFormat,
  centerLabel: string,
  items: Array<[string, number]>,
  type: 'donut' | 'pie' | 'funnel' = 'donut'
): WidgetSpecInput {
  return {
    type,
    title,
    subtitle,
    format,
    nameKey: 'name',
    valueKey: 'value',
    centerLabel: type === 'donut' ? centerLabel : undefined,
    showLegend: true,
    inlineData: items.map(([name, value]) => ({ name, value })),
  } as WidgetSpecInput;
}

export function gaugeW(
  title: string,
  subtitle: string,
  value: number,
  target: number,
  label: string,
  max = 100
): WidgetSpecInput {
  return {
    type: 'gauge',
    title,
    subtitle,
    value,
    min: 0,
    max,
    target,
    label,
  } as WidgetSpecInput;
}

export function scatterW(
  title: string,
  subtitle: string,
  xLabel: string,
  yLabel: string,
  points: Array<[string, number, number, number?]>
): WidgetSpecInput {
  return {
    type: 'scatter',
    title,
    subtitle,
    xKey: 'x',
    yKey: 'y',
    xLabel,
    yLabel,
    labelKey: 'name',
    sizeKey: 'size',
    inlineData: points.map(([name, x, y, size = 18]) => ({ name, x, y, size })),
  } as WidgetSpecInput;
}

export function radarW(
  title: string,
  subtitle: string,
  indicators: Array<[string, number]>,
  series: Array<[string, number[]]>
): WidgetSpecInput {
  return {
    type: 'radar',
    title,
    subtitle,
    indicators: indicators.map(([name, max]) => ({ name, max })),
    series: series.map(([name, values]) => ({ name, values })),
  } as WidgetSpecInput;
}

export function heatmapW(
  title: string,
  subtitle: string,
  xLabels: string[],
  yLabels: string[],
  matrix: Array<[number, number, number]>
): WidgetSpecInput {
  return {
    type: 'heatmap',
    title,
    subtitle,
    xLabels,
    yLabels,
    matrix,
    min: Math.min(...matrix.map((m) => m[2])),
    max: Math.max(...matrix.map((m) => m[2])),
  } as WidgetSpecInput;
}

export function tableW(
  title: string,
  subtitle: string,
  columns: Array<{
    key: string;
    label: string;
    format?: ValueFormat;
    align?: 'left' | 'right' | 'center';
    badge?: boolean;
  }>,
  rows: Record<string, unknown>[],
  defaultSortKey?: string
): WidgetSpecInput {
  return {
    type: 'data_table',
    title,
    subtitle,
    columns: columns.map((c) => ({ ...c, sortable: true })),
    pageSize: 6,
    searchable: true,
    defaultSortKey,
    defaultSortDir: 'desc',
    inlineData: rows,
  } as WidgetSpecInput;
}

export function insightW(
  title: string,
  tone: 'positive' | 'info' | 'warning' | 'critical',
  headline: string,
  summary: string,
  highlights: [string, string],
  recommendedActions: [string, string]
): WidgetSpecInput {
  return {
    type: 'insight_card',
    title,
    tone,
    headline,
    summary,
    highlights,
    recommendedActions,
  } as WidgetSpecInput;
}
