import type { WidgetType } from './schema.js';

export interface WidgetMeta {
  type: WidgetType;
  label: string;
  category: 'kpi' | 'trend' | 'composition' | 'distribution' | 'geo' | 'table' | 'narrative' | 'graphic';
  defaultW: number;
  defaultH: number;
  minW: number;
  minH: number;
  swappableTo: WidgetType[];
  description: string;
}

export const WIDGET_REGISTRY: Record<WidgetType, WidgetMeta> = {
  kpi_card: {
    type: 'kpi_card',
    label: 'KPI Card',
    category: 'kpi',
    defaultW: 3,
    defaultH: 3,
    minW: 2,
    minH: 2,
    swappableTo: ['gauge'],
    description: 'Headline metric with delta badge and sparkline',
  },
  line: {
    type: 'line',
    label: 'Line Chart',
    category: 'trend',
    defaultW: 6,
    defaultH: 5,
    minW: 4,
    minH: 4,
    swappableTo: ['area', 'bar', 'horizontal_bar'],
    description: 'Multi-series trends over time or sequence',
  },
  area: {
    type: 'area',
    label: 'Area Chart',
    category: 'trend',
    defaultW: 6,
    defaultH: 5,
    minW: 4,
    minH: 4,
    swappableTo: ['line', 'bar', 'horizontal_bar'],
    description: 'Stacked or gradient volume trends',
  },
  bar: {
    type: 'bar',
    label: 'Bar Chart',
    category: 'trend',
    defaultW: 6,
    defaultH: 5,
    minW: 4,
    minH: 4,
    swappableTo: ['horizontal_bar', 'line', 'area'],
    description: 'Grouped or stacked category comparisons',
  },
  horizontal_bar: {
    type: 'horizontal_bar',
    label: 'Horizontal Bar',
    category: 'trend',
    defaultW: 5,
    defaultH: 5,
    minW: 3,
    minH: 4,
    swappableTo: ['bar', 'line', 'area'],
    description: 'Ranked comparisons with readable labels',
  },
  donut: {
    type: 'donut',
    label: 'Donut Chart',
    category: 'composition',
    defaultW: 4,
    defaultH: 5,
    minW: 3,
    minH: 4,
    swappableTo: ['pie', 'funnel'],
    description: 'Share-of-total breakdown with center total',
  },
  pie: {
    type: 'pie',
    label: 'Pie Chart',
    category: 'composition',
    defaultW: 4,
    defaultH: 5,
    minW: 3,
    minH: 4,
    swappableTo: ['donut', 'funnel'],
    description: 'Proportional category slices',
  },
  funnel: {
    type: 'funnel',
    label: 'Funnel Chart',
    category: 'composition',
    defaultW: 5,
    defaultH: 5,
    minW: 3,
    minH: 4,
    swappableTo: ['donut', 'pie'],
    description: 'Stage-by-stage conversion drop-off',
  },
  scatter: {
    type: 'scatter',
    label: 'Scatter / Bubble',
    category: 'distribution',
    defaultW: 6,
    defaultH: 5,
    minW: 4,
    minH: 4,
    swappableTo: [],
    description: 'Two-variable correlation with optional bubble size',
  },
  heatmap: {
    type: 'heatmap',
    label: 'Heatmap',
    category: 'distribution',
    defaultW: 6,
    defaultH: 5,
    minW: 4,
    minH: 4,
    swappableTo: [],
    description: 'Matrix intensity across two dimensions',
  },
  radar: {
    type: 'radar',
    label: 'Radar Chart',
    category: 'distribution',
    defaultW: 5,
    defaultH: 5,
    minW: 4,
    minH: 4,
    swappableTo: [],
    description: 'Multi-axis scorecard comparison',
  },
  gauge: {
    type: 'gauge',
    label: 'Gauge / Goal',
    category: 'kpi',
    defaultW: 4,
    defaultH: 4,
    minW: 3,
    minH: 3,
    swappableTo: [],
    description: 'Progress toward target threshold',
  },
  geo_map: {
    type: 'geo_map',
    label: 'Geo Map',
    category: 'geo',
    defaultW: 7,
    defaultH: 6,
    minW: 4,
    minH: 5,
    swappableTo: [],
    description: 'Offline TopoJSON choropleth & bubble map (World / US)',
  },
  data_table: {
    type: 'data_table',
    label: 'Data Table',
    category: 'table',
    defaultW: 12,
    defaultH: 6,
    minW: 6,
    minH: 4,
    swappableTo: [],
    description: 'Searchable, sortable, paginated records table',
  },
  insight_card: {
    type: 'insight_card',
    label: 'AI Insights',
    category: 'narrative',
    defaultW: 6,
    defaultH: 4,
    minW: 4,
    minH: 3,
    swappableTo: [],
    description: 'Executive summary, highlights, and recommended actions',
  },
  floor_plan: {
    type: 'floor_plan',
    label: 'Floor Plan / Zone Map',
    category: 'graphic',
    defaultW: 7,
    defaultH: 6,
    minW: 4,
    minH: 4,
    swappableTo: [],
    description: 'Interactive spatial zone map (wards, dining room, warehouse, store)',
  },
  route_map: {
    type: 'route_map',
    label: 'Corridor / Route Map',
    category: 'graphic',
    defaultW: 7,
    defaultH: 5,
    minW: 4,
    minH: 4,
    swappableTo: [],
    description: 'Hub-and-spoke animated flow diagram for flights, freight, or transit',
  },
  pipeline_flow: {
    type: 'pipeline_flow',
    label: 'Pipeline / Architecture',
    category: 'graphic',
    defaultW: 12,
    defaultH: 4,
    minW: 6,
    minH: 3,
    swappableTo: [],
    description: 'Connected operational workflow, manufacturing line, or service architecture',
  },
  timeline_roadmap: {
    type: 'timeline_roadmap',
    label: 'Gantt / Phase Timeline',
    category: 'graphic',
    defaultW: 8,
    defaultH: 5,
    minW: 5,
    minH: 4,
    swappableTo: [],
    description: 'Project schedule, clinical trial phases, or milestone roadmap',
  },
  status_matrix: {
    type: 'status_matrix',
    label: 'Live Status Board',
    category: 'graphic',
    defaultW: 6,
    defaultH: 5,
    minW: 4,
    minH: 3,
    swappableTo: [],
    description: 'Unit wall for EV chargers, hospital bays, gates, CNC machines, or servers',
  },
  allocation_grid: {
    type: 'allocation_grid',
    label: 'Waffle Pictogram',
    category: 'graphic',
    defaultW: 5,
    defaultH: 5,
    minW: 4,
    minH: 4,
    swappableTo: ['donut', 'pie'],
    description: '100-cell proportional unit pictogram for allocation & efficiency splits',
  },
  tremor_block: {
    type: 'tremor_block',
    label: 'Tremor Block',
    category: 'graphic',
    defaultW: 6,
    defaultH: 4,
    minW: 3,
    minH: 2,
    swappableTo: [],
    description: 'Exact original Tremor copy-paste block rendered natively in its original format',
  },
};

export const WIDGET_TYPES = Object.keys(WIDGET_REGISTRY) as WidgetType[];

export function formatMetricValue(
  raw: unknown,
  format: string | undefined,
  unit?: string
): string {
  if (raw === null || raw === undefined || raw === '') return '—';
  if (typeof raw === 'string') {
    const asNum = Number(raw);
    if (!Number.isFinite(asNum) || raw.trim() === '') return raw;
    raw = asNum;
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) return String(raw);

  const unitLower = unit?.trim().toLowerCase();
  const isCurrencyUnit = unitLower === 'eur' || unitLower === '€' || unitLower === 'gbp' || unitLower === '£' || unitLower === 'usd' || unitLower === '$';
  const currencySymbol =
    unitLower === 'eur' || unitLower === '€'
      ? '€'
      : unitLower === 'gbp' || unitLower === '£'
        ? '£'
        : '$';
  const currencyCode =
    unitLower === 'eur' || unitLower === '€'
      ? 'EUR'
      : unitLower === 'gbp' || unitLower === '£'
        ? 'GBP'
        : 'USD';

  const suffix =
    unit &&
    format !== 'currency' &&
    format !== 'percent' &&
    !(format === 'duration' && (unitLower === 'ms' || unitLower === 's')) &&
    !isCurrencyUnit
      ? unit.startsWith('/') || unit === 'x'
        ? unit
        : ` ${unit}`
      : '';

  switch (format) {
    case 'currency': {
      const abs = Math.abs(num);
      if (abs >= 1_000_000_000) return `${num < 0 ? '-' : ''}${currencySymbol}${(abs / 1_000_000_000).toFixed(2)}B`;
      if (abs >= 1_000_000) return `${num < 0 ? '-' : ''}${currencySymbol}${(abs / 1_000_000).toFixed(2)}M`;
      if (abs >= 10_000) return `${num < 0 ? '-' : ''}${currencySymbol}${(abs / 1_000).toFixed(1)}K`;
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currencyCode,
        maximumFractionDigits: abs < 100 ? 2 : 0,
      }).format(num);
    }
    case 'percent': {
      if (unitLower === 'sla' || (num > 98 && num < 100 && !Number.isInteger(num))) {
        return `${num.toFixed(2)}%`;
      }
      return `${num.toFixed(Math.abs(num) < 10 ? 1 : 0)}%`;
    }
    case 'compact': {
      const abs = Math.abs(num);
      if (abs >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(2)}B${suffix}`;
      if (abs >= 1_000_000) return `${(num / 1_000_000).toFixed(2)}M${suffix}`;
      if (abs >= 1_000) return `${(num / 1_000).toFixed(1)}K${suffix}`;
      return `${num.toLocaleString('en-US', { maximumFractionDigits: 1 })}${suffix}`;
    }
    case 'integer':
      return `${Math.round(num).toLocaleString('en-US')}${suffix}`;
    case 'duration':
      if (unitLower === 'ms') {
        if (Math.abs(num) >= 1000) return `${(num / 1000).toFixed(2)} s`;
        return `${Math.round(num).toLocaleString('en-US')} ms`;
      }
      if (num >= 3600) return `${(num / 3600).toFixed(1)}h`;
      if (num >= 60) return `${(num / 60).toFixed(1)}m`;
      return `${num.toFixed(1)}s`;
    default:
      return `${num.toLocaleString('en-US', { maximumFractionDigits: Math.abs(num) < 10 ? 2 : 1 })}${suffix}`;
  }
}
