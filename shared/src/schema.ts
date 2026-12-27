import { z } from 'zod';

export const ThemeIdSchema = z.enum([
  'minimal_light',
  'obsidian_dark',
  'executive_slate',
  'modern_ocean',
  'warm_editorial',
]);
export type ThemeId = z.infer<typeof ThemeIdSchema>;

export const DensitySchema = z.enum(['compact', 'comfortable', 'spacious']);
export type Density = z.infer<typeof DensitySchema>;

export const ValueFormatSchema = z.enum([
  'number',
  'currency',
  'percent',
  'compact',
  'duration',
  'integer',
]);
export type ValueFormat = z.infer<typeof ValueFormatSchema>;

export const WidgetTypeSchema = z.enum([
  'kpi_card',
  'line',
  'area',
  'bar',
  'horizontal_bar',
  'donut',
  'pie',
  'funnel',
  'scatter',
  'heatmap',
  'radar',
  'gauge',
  'geo_map',
  'data_table',
  'insight_card',
  'floor_plan',
  'route_map',
  'pipeline_flow',
  'timeline_roadmap',
  'status_matrix',
  'allocation_grid',
  'tremor_block',
]);
export type WidgetType = z.infer<typeof WidgetTypeSchema>;

export const PurposeSchema = z.enum([
  'Executive Monitoring',
  'Operational Tracking',
  'Growth Analysis',
  'Product Analytics',
  'Financial Review',
  'Presentation',
]);
export type DashboardPurpose = z.infer<typeof PurposeSchema>;

export const LayoutArchetypeSchema = z.enum([
  'executive_briefing',
  'command_center',
  'conversion_lab',
  'financial_ledger',
  'regional_atlas',
  'editorial_scorecard',
]);
export type LayoutArchetype = z.infer<typeof LayoutArchetypeSchema>;

export const DashboardBriefSchema = z.object({
  context: z.string().min(3, 'Please describe the domain or context').max(2000),
  intent: z.string().min(3, 'Please describe the key questions or intent').max(2000),
  outcome: z.string().max(1000).optional(),
  purpose: PurposeSchema.default('Executive Monitoring'),
  audience: z.string().min(2).max(200).default('Leadership & Product Team'),
  keyMetrics: z.array(z.string().min(1).max(80)).max(20).default([]),
  preferredTheme: z.union([z.literal('auto'), ThemeIdSchema]).default('auto'),
  density: DensitySchema.default('comfortable'),
  datasetId: z.string().optional(),
  datasetName: z.string().optional(),
});
export type DashboardBrief = z.infer<typeof DashboardBriefSchema>;

export const ColumnTypeSchema = z.enum([
  'number',
  'currency',
  'percent',
  'date',
  'category',
  'boolean',
  'geo',
  'string',
]);
export type ColumnType = z.infer<typeof ColumnTypeSchema>;

export const ColumnProfileSchema = z.object({
  name: z.string(),
  inferredType: ColumnTypeSchema,
  nullCount: z.number(),
  nullRate: z.number(),
  uniqueCount: z.number(),
  min: z.union([z.number(), z.string()]).optional(),
  max: z.union([z.number(), z.string()]).optional(),
  mean: z.number().optional(),
  median: z.number().optional(),
  sum: z.number().optional(),
  topValues: z
    .array(
      z.object({
        value: z.string(),
        count: z.number(),
      })
    )
    .default([]),
  sampleValues: z.array(z.string()).default([]),
});
export type ColumnProfile = z.infer<typeof ColumnProfileSchema>;

export const PrecomputedAggregationSchema = z.object({
  id: z.string(),
  label: z.string(),
  groupBy: z.string(),
  metric: z.string(),
  agg: z.enum(['sum', 'avg', 'count', 'min', 'max']),
  rows: z.array(
    z.object({
      key: z.string(),
      value: z.number(),
      count: z.number().optional(),
    })
  ),
});
export type PrecomputedAggregation = z.infer<typeof PrecomputedAggregationSchema>;

export const DatasetProfileSchema = z.object({
  id: z.string(),
  filename: z.string(),
  rowCount: z.number(),
  columnCount: z.number(),
  sizeBytes: z.number(),
  mode: z.enum(['raw', 'hybrid']),
  columns: z.array(ColumnProfileSchema),
  dateRange: z
    .object({
      column: z.string(),
      min: z.string(),
      max: z.string(),
    })
    .optional(),
  sampleRows: z.array(z.record(z.string(), z.unknown())).default([]),
  precomputedAggregations: z.array(PrecomputedAggregationSchema).default([]),
  createdAt: z.string(),
  expiresAt: z.string(),
});
export type DatasetProfile = z.infer<typeof DatasetProfileSchema>;

export const GridItemSchema = z.object({
  i: z.string(),
  x: z.number().int().min(0).max(11),
  y: z.number().int().min(0),
  w: z.number().int().min(1).max(12),
  h: z.number().int().min(1).max(20),
  minW: z.number().int().min(1).max(12).optional(),
  minH: z.number().int().min(1).max(12).optional(),
});
export type GridItem = z.infer<typeof GridItemSchema>;

export const GlobalFilterSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: z.enum(['date_range', 'select', 'multi_select', 'search']),
  field: z.string(),
  datasetKey: z.string().optional(),
  options: z.array(z.string()).optional(),
  defaultValue: z.union([z.string(), z.array(z.string())]).optional(),
});
export type GlobalFilter = z.infer<typeof GlobalFilterSchema>;

export const PlanWidgetSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: WidgetTypeSchema,
  blockId: z.string().optional(),
  selectionMode: z.enum(['tremor_default', 'prism_fallback']).optional(),
  sizeHint: z.enum(['sm', 'md', 'lg', 'full']).default('md'),
  rationale: z.string(),
  suggestedMetric: z.string().optional(),
  dimensions: z.string().optional(),
});
export type PlanWidget = z.infer<typeof PlanWidgetSchema>;

export const PlanTabSchema = z.object({
  id: z.string(),
  label: z.string(),
  icon: z.string().default('layout-dashboard'),
  purpose: z.string(),
  widgets: z.array(PlanWidgetSchema).min(1),
});
export type PlanTab = z.infer<typeof PlanTabSchema>;

export const DashboardPlanSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  recommendedTheme: ThemeIdSchema,
  themeRationale: z.string(),
  layoutArchetype: LayoutArchetypeSchema.optional(),
  archetypeRationale: z.string().optional(),
  density: DensitySchema.default('comfortable'),
  filters: z.array(GlobalFilterSchema).default([]),
  tabs: z.array(PlanTabSchema).min(1).max(12),
});
export type DashboardPlan = z.infer<typeof DashboardPlanSchema>;

export const SeriesConfigSchema = z.object({
  key: z.string(),
  label: z.string(),
  color: z.string().optional(),
  type: z.enum(['line', 'bar', 'area']).optional(),
});
export type SeriesConfig = z.infer<typeof SeriesConfigSchema>;

export const TableColumnSchema = z.object({
  key: z.string(),
  label: z.string(),
  format: ValueFormatSchema.optional(),
  align: z.enum(['left', 'right', 'center']).optional(),
  sortable: z.boolean().default(true),
  badge: z.boolean().optional(),
});
export type TableColumn = z.infer<typeof TableColumnSchema>;

export const GeoDatumSchema = z.object({
  name: z.string(),
  value: z.number(),
  lng: z.number().optional(),
  lat: z.number().optional(),
  label: z.string().optional(),
});
export type GeoDatum = z.infer<typeof GeoDatumSchema>;

const BaseWidgetSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  datasetKey: z.string().optional(),
  unit: z.string().optional(),
  format: ValueFormatSchema.optional(),
  filterField: z.string().optional(),
  description: z.string().optional(),
});

export const KpiCardWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('kpi_card'),
  value: z.union([z.number(), z.string()]),
  delta: z.number().optional(),
  deltaLabel: z.string().optional(),
  deltaDirection: z.enum(['up', 'down', 'neutral']).default('neutral'),
  goodDirection: z.enum(['up', 'down']).default('up'),
  comparisonLabel: z.string().optional(),
  sparkline: z.array(z.number()).optional(),
  target: z.number().optional(),
  status: z.enum(['positive', 'warning', 'negative', 'neutral']).default('neutral'),
});

export const CartesianChartWidgetSchema = BaseWidgetSchema.extend({
  type: z.enum(['line', 'area', 'bar', 'horizontal_bar']),
  xKey: z.string(),
  series: z.array(SeriesConfigSchema).min(1),
  stacked: z.boolean().optional(),
  smooth: z.boolean().optional(),
  showLegend: z.boolean().optional(),
  referenceLine: z
    .object({
      value: z.number(),
      label: z.string().optional(),
    })
    .optional(),
  inlineData: z.array(z.record(z.string(), z.unknown())).optional(),
});

export const CategoryChartWidgetSchema = BaseWidgetSchema.extend({
  type: z.enum(['donut', 'pie', 'funnel']),
  nameKey: z.string(),
  valueKey: z.string(),
  centerLabel: z.string().optional(),
  showLegend: z.boolean().optional(),
  inlineData: z.array(z.record(z.string(), z.unknown())).optional(),
});

export const ScatterWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('scatter'),
  xKey: z.string(),
  yKey: z.string(),
  xLabel: z.string().optional(),
  yLabel: z.string().optional(),
  sizeKey: z.string().optional(),
  groupKey: z.string().optional(),
  labelKey: z.string().optional(),
  inlineData: z.array(z.record(z.string(), z.unknown())).optional(),
});

export const HeatmapWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('heatmap'),
  xLabels: z.array(z.string()).min(1),
  yLabels: z.array(z.string()).min(1),
  matrix: z.array(z.tuple([z.number(), z.number(), z.number()])),
  min: z.number().optional(),
  max: z.number().optional(),
});

export const RadarWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('radar'),
  indicators: z.array(
    z.object({
      name: z.string(),
      max: z.number(),
    })
  ),
  series: z.array(
    z.object({
      name: z.string(),
      values: z.array(z.number()),
    })
  ),
});

export const GaugeWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('gauge'),
  value: z.number(),
  min: z.number().default(0),
  max: z.number().default(100),
  target: z.number().optional(),
  label: z.string().optional(),
});

export const GeoMapWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('geo_map'),
  mapScope: z.enum(['world', 'us']).default('world'),
  mode: z.enum(['choropleth', 'bubble']).default('choropleth'),
  regions: z.array(GeoDatumSchema),
});

export const DataTableWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('data_table'),
  columns: z.array(TableColumnSchema).min(1),
  pageSize: z.number().int().min(3).max(50).default(8),
  searchable: z.boolean().default(true),
  defaultSortKey: z.string().optional(),
  defaultSortDir: z.enum(['asc', 'desc']).optional(),
  inlineData: z.array(z.record(z.string(), z.unknown())).optional(),
});

export const InsightCardWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('insight_card'),
  headline: z.string(),
  summary: z.string(),
  tone: z.enum(['positive', 'info', 'warning', 'critical']).default('info'),
  highlights: z.array(z.string()).default([]),
  recommendedActions: z.array(z.string()).default([]),
});

export const FloorPlanWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('floor_plan'),
  floorLabel: z.string().optional(),
  zones: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      code: z.string().optional(),
      x: z.number(),
      y: z.number(),
      w: z.number(),
      h: z.number(),
      utilization: z.number().min(0).max(100),
      metric: z.string(),
      detail: z.string().optional(),
      status: z.enum(['optimal', 'healthy', 'watch', 'critical']).default('healthy'),
    })
  ).min(1),
});

export const RouteMapWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('route_map'),
  hubs: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      code: z.string(),
      x: z.number().min(0).max(100),
      y: z.number().min(0).max(100),
      volume: z.number(),
      status: z.enum(['optimal', 'healthy', 'watch', 'critical']).default('healthy'),
    })
  ).min(2),
  routes: z.array(
    z.object({
      from: z.string(),
      to: z.string(),
      label: z.string(),
      metric: z.string(),
      status: z.enum(['optimal', 'healthy', 'watch', 'critical']).default('healthy'),
      volume: z.number().optional(),
    })
  ).min(1),
});

export const PipelineFlowWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('pipeline_flow'),
  stages: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      code: z.string().optional(),
      metric: z.string(),
      subMetric: z.string().optional(),
      dropOff: z.string().optional(),
      status: z.enum(['optimal', 'healthy', 'watch', 'critical']).default('healthy'),
      owner: z.string().optional(),
    })
  ).min(2),
});

export const TimelineRoadmapWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('timeline_roadmap'),
  rangeLabel: z.string().optional(),
  todayPct: z.number().min(0).max(100).optional(),
  phases: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      owner: z.string().optional(),
      startPct: z.number().min(0).max(100),
      endPct: z.number().min(0).max(100),
      progress: z.number().min(0).max(100),
      milestone: z.string().optional(),
      status: z.enum(['complete', 'on_track', 'at_risk', 'upcoming']).default('on_track'),
    })
  ).min(1),
});

export const StatusMatrixWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('status_matrix'),
  groupLabel: z.string().optional(),
  columns: z.number().int().min(2).max(8).default(4),
  units: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      subLabel: z.string().optional(),
      metric: z.string().optional(),
      status: z.enum(['online', 'busy', 'degraded', 'offline', 'idle']).default('online'),
    })
  ).min(1),
});

export const AllocationGridWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('allocation_grid'),
  headline: z.string().optional(),
  segments: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
      percent: z.number().optional(),
      color: z.string().optional(),
    })
  ).min(2),
});

export const TremorBlockWidgetSchema = BaseWidgetSchema.extend({
  type: z.literal('tremor_block'),
  blockId: z.string(),
  category: z.string().optional(),
  value: z.union([z.number(), z.string()]).optional(),
  target: z.number().optional(),
  delta: z.number().optional(),
  deltaLabel: z.string().optional(),
  comparisonLabel: z.string().optional(),
  sparkline: z.array(z.number()).optional(),
  xKey: z.string().optional(),
  nameKey: z.string().optional(),
  valueKey: z.string().optional(),
  series: z.array(SeriesConfigSchema).optional(),
  columns: z.array(TableColumnSchema).optional(),
  segments: z
    .array(
      z.object({
        label: z.string(),
        value: z.number(),
        color: z.string().optional(),
      })
    )
    .optional(),
  inlineData: z.array(z.record(z.string(), z.unknown())).optional(),
});

export const WidgetSpecSchema = z.discriminatedUnion('type', [
  KpiCardWidgetSchema,
  CartesianChartWidgetSchema.extend({ type: z.literal('line') }),
  CartesianChartWidgetSchema.extend({ type: z.literal('area') }),
  CartesianChartWidgetSchema.extend({ type: z.literal('bar') }),
  CartesianChartWidgetSchema.extend({ type: z.literal('horizontal_bar') }),
  CategoryChartWidgetSchema.extend({ type: z.literal('donut') }),
  CategoryChartWidgetSchema.extend({ type: z.literal('pie') }),
  CategoryChartWidgetSchema.extend({ type: z.literal('funnel') }),
  ScatterWidgetSchema,
  HeatmapWidgetSchema,
  RadarWidgetSchema,
  GaugeWidgetSchema,
  GeoMapWidgetSchema,
  DataTableWidgetSchema,
  InsightCardWidgetSchema,
  FloorPlanWidgetSchema,
  RouteMapWidgetSchema,
  PipelineFlowWidgetSchema,
  TimelineRoadmapWidgetSchema,
  StatusMatrixWidgetSchema,
  AllocationGridWidgetSchema,
  TremorBlockWidgetSchema,
]);
export type WidgetSpec = z.infer<typeof WidgetSpecSchema>;

export const DashboardTabSchema = z.object({
  id: z.string(),
  label: z.string(),
  icon: z.string().default('layout-dashboard'),
  description: z.string().optional(),
  layout: z.array(GridItemSchema),
  widgets: z.array(WidgetSpecSchema).min(1),
});
export type DashboardTab = z.infer<typeof DashboardTabSchema>;

export const DashboardSpecSchema = z.object({
  schemaVersion: z.literal('1.0').default('1.0'),
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  title: z.string(),
  subtitle: z.string(),
  themeId: ThemeIdSchema,
  layoutArchetype: LayoutArchetypeSchema.optional(),
  density: DensitySchema.default('comfortable'),
  brief: DashboardBriefSchema,
  dataSource: z.object({
    type: z.enum(['synthetic', 'dataset']),
    datasetId: z.string().optional(),
    datasetName: z.string().optional(),
    rowCount: z.number().optional(),
    mode: z.enum(['raw', 'hybrid']).optional(),
  }),
  datasets: z.record(z.string(), z.array(z.record(z.string(), z.unknown()))).default({}),
  globalFilters: z.array(GlobalFilterSchema).default([]),
  tabs: z.array(DashboardTabSchema).min(1).max(12),
  generatedBy: z.enum(['gemini', 'demo']).default('demo'),
  model: z.string().optional(),
});
export type DashboardSpec = z.infer<typeof DashboardSpecSchema>;

export const ChatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  timestamp: z.string(),
  changes: z.array(z.string()).optional(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export const RefineRequestSchema = z.object({
  dashboard: DashboardSpecSchema,
  instruction: z.string().min(2).max(2000),
  activeTabId: z.string(),
  history: z.array(ChatMessageSchema).max(20).optional(),
  datasetId: z.string().optional(),
});
export type RefineRequest = z.infer<typeof RefineRequestSchema>;

export const RefineResponseSchema = z.object({
  dashboard: DashboardSpecSchema,
  summary: z.string(),
  changes: z.array(z.string()).default([]),
  suggestions: z.array(z.string()).default([]),
  source: z.enum(['gemini', 'demo']),
  model: z.string().optional(),
});
export type RefineResponse = z.infer<typeof RefineResponseSchema>;

export const DatasetQueryRequestSchema = z.object({
  filters: z
    .record(
      z.string(),
      z.union([
        z.string(),
        z.array(z.string()),
        z.object({
          from: z.string().optional(),
          to: z.string().optional(),
        }),
      ])
    )
    .default({}),
  groupBy: z.string().optional(),
  metric: z.string().optional(),
  agg: z.enum(['sum', 'avg', 'count', 'min', 'max']).default('sum'),
  limit: z.number().int().min(1).max(500).default(100),
});
export type DatasetQueryRequest = z.infer<typeof DatasetQueryRequestSchema>;
