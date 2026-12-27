import { OFFICIAL_TREMOR_BLOCK_ID_SET } from './tremorOfficialCatalog.js';

export type TremorCatalogCategory =
  | 'KPIs'
  | 'Charts'
  | 'Monitoring'
  | 'Breakdown'
  | 'Narrative'
  | 'Tables'
  | 'Controls'
  | 'Layout';

export interface TremorBlockMeta {
  id: string;
  name: string;
  category: TremorCatalogCategory;
  description: string;
  bestFor: string;
  defaultW: number;
  defaultH: number;
}

/**
 * Shared single source of truth for all 32 native Tremor blocks.
 * Used by Gemini prompts/planning, server validation, Demo Architect, and Plan Review UI.
 */
export const TREMOR_BLOCK_CATALOG: TremorBlockMeta[] = [
  // KPIs (5)
  {
    id: 'kpi_goal_card',
    name: 'KPI Card with Ring Delta & Goal Bar',
    category: 'KPIs',
    description: 'Signature Tremor KPI card with ring-inset badge, tabular numerals, and target progress strip.',
    bestFor: 'Revenue, ARR, sales targets, or any headline metric measured against a numeric goal',
    defaultW: 4,
    defaultH: 3,
  },
  {
    id: 'kpi_delta_bar_card',
    name: 'KPI DeltaBar Variance Card',
    category: 'KPIs',
    description: 'Tremor diverging DeltaBar centered at zero to show positive/negative variance vs plan.',
    bestFor: 'Budget vs actual variance, margin drift, SLA delta, or over/under-target KPIs',
    defaultW: 4,
    defaultH: 3,
  },
  {
    id: 'kpi_marker_bar_card',
    name: 'KPI MarkerBar Target Range',
    category: 'KPIs',
    description: 'Tremor MarkerBar highlighting acceptable threshold band with a live needle marker.',
    bestFor: 'NPS score, utilization band, occupancy target range, or quality score thresholds',
    defaultW: 4,
    defaultH: 3,
  },
  {
    id: 'progress_circle_goal',
    name: 'Goal Progress Circle',
    category: 'KPIs',
    description: 'Compact Tremor radial completion ring paired with concise target copy.',
    bestFor: 'Quota attainment, rollout completion %, OKR progress, or single-metric target rings',
    defaultW: 4,
    defaultH: 4,
  },
  {
    id: 'revenue_area_card',
    name: 'Revenue Trend Area Card',
    category: 'KPIs',
    description: 'Clean Tremor headline card combining metric value, delta ring, and area spark curve.',
    bestFor: 'Headline MRR/revenue/growth KPI paired with a smooth directional area trend',
    defaultW: 6,
    defaultH: 5,
  },

  // Charts (6)
  {
    id: 'spark_chart_grid',
    name: 'SparkArea, SparkLine & SparkBar Trio',
    category: 'Charts',
    description: 'Compact Tremor micro-visualizations built for dense ticker rows and scorecards.',
    bestFor: 'Compact multi-metric sparkline scorecards, daily active trends, or executive pulse strips',
    defaultW: 6,
    defaultH: 3,
  },
  {
    id: 'combo_bar_line_card',
    name: 'Combo Chart (Bars + Trend Line)',
    category: 'Charts',
    description: 'Tremor dual-series ComboChart combining revenue bars with a margin % line overlay.',
    bestFor: 'Volume + rate comparisons (revenue & margin %, orders & conversion %, traffic & bounce %)',
    defaultW: 8,
    defaultH: 5,
  },
  {
    id: 'stacked_area_card',
    name: 'Stacked Area Composition',
    category: 'Charts',
    description: 'Tremor stacked AreaChart illustrating revenue mix evolution over time.',
    bestFor: 'Time-series composition mix (subscriptions vs usage vs services, cost layers over time)',
    defaultW: 8,
    defaultH: 5,
  },
  {
    id: 'grouped_bar_chart',
    name: 'Grouped Comparison Bar Chart',
    category: 'Charts',
    description: 'Side-by-side Tremor BarChart comparing this year vs prior year by quarter.',
    bestFor: 'Period-over-period comparisons (YoY, QoQ, actual vs prior period, team A vs B)',
    defaultW: 6,
    defaultH: 5,
  },
  {
    id: 'multi_line_chart',
    name: 'Multi-Series Line Chart',
    category: 'Charts',
    description: 'Clean Tremor LineChart tracking actual performance against benchmark and target.',
    bestFor: 'Latency vs SLO, pacing vs target line, benchmark comparisons, or multi-metric trends',
    defaultW: 6,
    defaultH: 5,
  },
  {
    id: 'donut_chart_legend',
    name: 'Donut Chart with Ranked Legend',
    category: 'Charts',
    description: 'Signature Tremor DonutChart paired with aligned color legend and tabular shares.',
    bestFor: 'Part-to-whole share breakdown across 3–6 categories (traffic, revenue, expense mix)',
    defaultW: 5,
    defaultH: 5,
  },

  // Monitoring (4)
  {
    id: 'uptime_tracker',
    name: 'Service Uptime Tracker',
    category: 'Monitoring',
    description: 'Iconic Tremor vertical bar status strip for rolling SLA monitoring across 30–45 days.',
    bestFor: 'Rolling 30-day uptime/SLA history, daily reliability, or pass/fail check streaks',
    defaultW: 8,
    defaultH: 4,
  },
  {
    id: 'incident_sla_card',
    name: 'Multi-Service Incident Monitor',
    category: 'Monitoring',
    description: 'Compact Tremor status monitoring block stacking uptime trackers per core service.',
    bestFor: 'Service/cluster health lists, live status pages, operational endpoint monitoring',
    defaultW: 6,
    defaultH: 4,
  },
  {
    id: 'progress_bar_quota',
    name: 'Resource Utilization ProgressBar Stack',
    category: 'Monitoring',
    description: 'Stacked Tremor ProgressBar meters tracking CPU, memory, and storage capacity.',
    bestFor: 'Capacity/resource utilization stacks (CPU, RAM, disk, seats, quota, budget spend)',
    defaultW: 5,
    defaultH: 4,
  },
  {
    id: 'chart_tooltip_showcase',
    name: 'Custom Chart Tooltip Card',
    category: 'Monitoring',
    description: 'Elevated Tremor floating tooltip pattern with color swatches, deltas, and tabular alignment.',
    bestFor: 'Detailed point-in-time metric snapshot or drilldown callout card',
    defaultW: 4,
    defaultH: 4,
  },

  // Breakdown (3)
  {
    id: 'category_bar',
    name: 'Segmented CategoryBar with Marker',
    category: 'Breakdown',
    description: 'Compact Tremor distribution strip with a target threshold marker needle.',
    bestFor: 'Compact horizontal proportional mix with threshold marker (budget/cost/time split)',
    defaultW: 6,
    defaultH: 4,
  },
  {
    id: 'ranked_bar_list',
    name: 'Top Channels BarList',
    category: 'Breakdown',
    description: 'Tremor embedded-bar ranked breakdown keeping labels inside soft tinted bars.',
    bestFor: 'Ranked top-N lists (channels, pages, products, departments, referrers, contributors)',
    defaultW: 5,
    defaultH: 5,
  },
  {
    id: 'grid_list_workspaces',
    name: 'Workspace Grid List',
    category: 'Breakdown',
    description: 'Responsive Tremor Grid List cards displaying accounts, regions, and active status pills.',
    bestFor: 'Card-grid directory of workspaces, accounts, branches, stores, clinics, or cohorts',
    defaultW: 8,
    defaultH: 4,
  },

  // Narrative (4)
  {
    id: 'callout_banner',
    name: 'Operational Callout Banner',
    category: 'Narrative',
    description: 'Left-accented Tremor status callout ideal for anomalies and next actions.',
    bestFor: 'Executive insight summary, anomaly callouts, risk warnings, or recommended next actions',
    defaultW: 6,
    defaultH: 4,
  },
  {
    id: 'announcement_banner',
    name: 'Dismissible Alert Banner',
    category: 'Narrative',
    description: 'Full-width Tremor Banner block for releases, quota alerts, or maintenance windows.',
    bestFor: 'Full-width status notices, maintenance windows, rollout alerts, or board highlights',
    defaultW: 12,
    defaultH: 3,
  },
  {
    id: 'onboarding_feed',
    name: 'Onboarding Checklist & Activity Feed',
    category: 'Narrative',
    description: 'Tremor Onboarding & Feed timeline guiding new workspaces through activation milestones.',
    bestFor: 'Activation checklists, action-plan steps, rollout readiness, or milestone trackers',
    defaultW: 6,
    defaultH: 5,
  },
  {
    id: 'empty_state_card',
    name: 'Actionable Empty State Card',
    category: 'Narrative',
    description: 'Clean Tremor Empty State placeholder guiding users when a view has no records yet.',
    bestFor: 'Zero-alert / pending setup sections prompting next user action',
    defaultW: 6,
    defaultH: 4,
  },

  // Tables (3)
  {
    id: 'compact_billing_table',
    name: 'Compact Usage & Billing Table',
    category: 'Tables',
    description: 'Tremor crisp tabular-nums ledger with subtle row dividers and status ring pills.',
    bestFor: 'Clean invoice/transaction/account ledger tables with right-aligned numbers & status pills',
    defaultW: 12,
    defaultH: 5,
  },
  {
    id: 'table_actions_pagination',
    name: 'Table Actions & Pagination Bar',
    category: 'Tables',
    description: 'Tremor table footer combining search, bulk action buttons, and page controls.',
    bestFor: 'Paginated record list controls or bulk-action table footer bar',
    defaultW: 12,
    defaultH: 3,
  },
  {
    id: 'billing_usage_meter',
    name: 'Billing & Usage Quota Panel',
    category: 'Tables',
    description: 'Tremor Billing & Usage summary pairing plan cost with metered consumption bars.',
    bestFor: 'Subscription cost summary paired with metered usage / API quota bars',
    defaultW: 6,
    defaultH: 4,
  },

  // Controls (4)
  {
    id: 'filterbar_control',
    name: 'Dashboard Filterbar Strip',
    category: 'Controls',
    description: 'Tremor Filterbar combining search input, segment select, and timeframe toggle.',
    bestFor: 'View-level search, segment, and timeframe control strip',
    defaultW: 12,
    defaultH: 3,
  },
  {
    id: 'badges_showcase',
    name: 'Status Badges & Metric Pills',
    category: 'Controls',
    description: 'Accessible Tremor ring-inset semantic badges for operational state and KPI deltas.',
    bestFor: 'Status legend / state pill reference card (Healthy, Watch, Critical, Live Sync)',
    defaultW: 4,
    defaultH: 4,
  },
  {
    id: 'file_upload_dropzone',
    name: 'Structured File Upload Dropzone',
    category: 'Controls',
    description: 'Tremor File Upload dropzone for CSV, Excel, and JSON imports.',
    bestFor: 'Data ingestion / import workflow sections',
    defaultW: 6,
    defaultH: 4,
  },
  {
    id: 'account_access_card',
    name: 'Team Members & Role Access',
    category: 'Controls',
    description: 'Tremor Account & User Management list with avatar initials and role selector pills.',
    bestFor: 'Stakeholders, owners, reviewers, or team RBAC roster cards',
    defaultW: 6,
    defaultH: 4,
  },

  // Layout (3)
  {
    id: 'page_shell_header',
    name: 'Dashboard Page Shell Header',
    category: 'Layout',
    description: 'Tremor Page Shell header combining workspace title, underline tabs, and primary action.',
    bestFor: 'Executive report header banner with sub-view tabs and export action',
    defaultW: 12,
    defaultH: 3,
  },
  {
    id: 'pricing_tiers_card',
    name: 'Pricing & Plan Comparison',
    category: 'Layout',
    description: 'Tremor Pricing Section comparing Starter, Growth, and Enterprise tiers cleanly.',
    bestFor: 'Plan/tier packaging, SaaS pricing comparison, or service-level tier cards',
    defaultW: 8,
    defaultH: 4,
  },
  {
    id: 'dialog_confirm_card',
    name: 'Confirmation Dialog & Form Card',
    category: 'Layout',
    description: 'Accessible Tremor Dialog pattern for confirming destructive actions or saving settings.',
    bestFor: 'Governance/approval action card or destructive-action confirmation preview',
    defaultW: 4,
    defaultH: 4,
  },
];

export const TREMOR_BLOCK_ID_SET = new Set(TREMOR_BLOCK_CATALOG.map((b) => b.id));

const META_BY_ID = new Map(TREMOR_BLOCK_CATALOG.map((b) => [b.id, b]));

export function getTremorBlockMeta(blockId: string | undefined): TremorBlockMeta | undefined {
  return blockId ? META_BY_ID.get(blockId) : undefined;
}

/**
 * Resolves a fuzzy/partial blockId or widget title to the closest valid Tremor block ID.
 * Returns undefined only when no sensible match exists.
 */
export function resolveTremorBlockId(rawId?: string, title?: string): string | undefined {
  const trimmed = rawId?.trim();
  if (trimmed && (META_BY_ID.has(trimmed) || OFFICIAL_TREMOR_BLOCK_ID_SET.has(trimmed))) {
    return trimmed;
  }
  const haystack = `${rawId ?? ''} ${title ?? ''}`.toLowerCase();
  if (/uptime|availability|sla\s*track|status\s*strip/.test(haystack)) return 'uptime_tracker';
  if (/incident|cluster|service.*monitor|endpoint/.test(haystack)) return 'incident_sla_card';
  if (/delta.*bar|variance|budget.*vs/.test(haystack)) return 'kpi_delta_bar_card';
  if (/marker.*bar|target\s*band|nps/.test(haystack)) return 'kpi_marker_bar_card';
  if (/progress.*circle|quota\s*attain|radial|ring/.test(haystack)) return 'progress_circle_goal';
  if (/progress.*bar|cpu|memory|capacity|utilization.*stack/.test(haystack)) return 'progress_bar_quota';
  if (/category.*bar|spend\s*mix|allocation/.test(haystack)) return 'category_bar';
  if (/bar\s*list|top\s*channel|ranked/.test(haystack)) return 'ranked_bar_list';
  if (/spark/.test(haystack)) return 'spark_chart_grid';
  if (/combo|bar.*line|margin.*combo/.test(haystack)) return 'combo_bar_line_card';
  if (/stacked.*area|mix\s*over\s*time/.test(haystack)) return 'stacked_area_card';
  if (/grouped.*bar|yoy|comparison.*bar/.test(haystack)) return 'grouped_bar_chart';
  if (/multi.*line|latency.*slo|benchmark/.test(haystack)) return 'multi_line_chart';
  if (/donut|share|pie/.test(haystack)) return 'donut_chart_legend';
  if (/tooltip/.test(haystack)) return 'chart_tooltip_showcase';
  if (/grid.*list|workspace.*card|account.*grid/.test(haystack)) return 'grid_list_workspaces';
  if (/callout|risk|warning|anomaly/.test(haystack)) return 'callout_banner';
  if (/banner|maintenance|notice|alert/.test(haystack)) return 'announcement_banner';
  if (/onboard|checklist|activation|feed/.test(haystack)) return 'onboarding_feed';
  if (/empty\s*state/.test(haystack)) return 'empty_state_card';
  if (/pagination|queue|deploy/.test(haystack)) return 'table_actions_pagination';
  if (/billing.*usage|quota.*panel|metered/.test(haystack)) return 'billing_usage_meter';
  if (/table|ledger|invoice|billing/.test(haystack)) return 'compact_billing_table';
  if (/filter/.test(haystack)) return 'filterbar_control';
  if (/badge|pill/.test(haystack)) return 'badges_showcase';
  if (/upload|dropzone|import/.test(haystack)) return 'file_upload_dropzone';
  if (/member|role|access|team/.test(haystack)) return 'account_access_card';
  if (/page\s*shell|header/.test(haystack)) return 'page_shell_header';
  if (/pricing|tier|plan\s*compar/.test(haystack)) return 'pricing_tiers_card';
  if (/dialog|confirm|archive/.test(haystack)) return 'dialog_confirm_card';
  if (/area|mrr|revenue\s*trend/.test(haystack)) return 'revenue_area_card';
  if (/kpi|goal|target|attainment|metric/.test(haystack)) return 'kpi_goal_card';
  return undefined;
}

export function formatTremorCatalogForPrompt(): string {
  return TREMOR_BLOCK_CATALOG.map(
    (b) => `- "${b.id}" [${b.category}] (${b.name}): Best for ${b.bestFor}`
  ).join('\n');
}
