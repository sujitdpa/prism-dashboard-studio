import crypto from 'node:crypto';
import {
  THEME_LIST,
  THEMES,
  WIDGET_REGISTRY,
  type DashboardBrief,
  type DashboardPlan,
  type DashboardSpec,
  type DashboardTab,
  type DatasetProfile,
  type GlobalFilter,
  type RefineResponse,
  type ThemeId,
  type WidgetSpec,
  type WidgetType,
} from '../../../shared/src/index.js';
import { repairTabLayout, sanitizeDashboardSpec } from './validator.js';

function pickTheme(brief: DashboardBrief): { themeId: ThemeId; rationale: string } {
  if (brief.preferredTheme !== 'auto') {
    return {
      themeId: brief.preferredTheme,
      rationale: `Using your selected ${THEMES[brief.preferredTheme].name} theme.`,
    };
  }
  const text = `${brief.context} ${brief.intent} ${brief.purpose}`.toLowerCase();
  if (/\b(ops|infra|infrastructure|security|telemetry|cyber|devops|real-time|realtime|trading|crypto|sre|latency|uptime|incident)\b/.test(text)) {
    return {
      themeId: 'obsidian_dark',
      rationale: 'Obsidian Dark provides crisp telemetry contrast for operational and infrastructure monitoring.',
    };
  }
  if (/\b(board|executive|finance|financial|cfo|investor|quarter|audit|risk)\b/.test(text)) {
    return {
      themeId: 'executive_slate',
      rationale: 'Executive Slate brings structured navy authority ideal for financial and boardroom reviews.',
    };
  }
  if (/\b(growth|marketing|ecommerce|e-commerce|shop|retail|campaign|traffic|funnel|ocean|travel)\b/.test(text)) {
    return {
      themeId: 'modern_ocean',
      rationale: 'Modern Ocean pairs airy legibility with energetic teal and sky accents for growth teams.',
    };
  }
  if (/\b(brand|editorial|health|wellness|hospitality|sustainability|climate|culture|education)\b/.test(text)) {
    return {
      themeId: 'warm_editorial',
      rationale: 'Warm Editorial emphasizes calm, story-first reading comfort for narrative reporting.',
    };
  }
  return {
    themeId: 'minimal_light',
    rationale: 'Minimal Light keeps focus squarely on metrics with crisp spacing and indigo accents.',
  };
}

function detectDomain(brief: DashboardBrief): 'saas' | 'ecommerce' | 'ops' | 'generic' {
  const text = `${brief.context} ${brief.intent} ${brief.purpose}`.toLowerCase();
  if (/e-commerce|ecommerce|shop|store|retail|orders|aov|cart|sku|shopify/.test(text)) return 'ecommerce';
  if (/ops|operations|supply|logistics|incident|sla|latency|uptime|warehouse|fleet/.test(text)) return 'ops';
  if (/saas|mrr|arr|churn|subscription|trial|b2b|retention|nrr|seat/.test(text)) return 'saas';
  return 'generic';
}

function deriveTitle(brief: DashboardBrief, profile?: DatasetProfile): string {
  if (profile) {
    const clean = profile.filename.replace(/\.(csv|json|tsv)$/i, '').replace(/[_-]+/g, ' ');
    return `${clean.replace(/\b\w/g, (c) => c.toUpperCase())} Command Center`;
  }
  const domain = detectDomain(brief);
  if (domain === 'ecommerce') return 'Commerce Growth & Conversion Studio';
  if (domain === 'ops') return 'Operations & Service Reliability';
  if (domain === 'saas') return 'SaaS Revenue & Retention Intelligence';
  const snippet = brief.context.split(/[.,;\n]/)[0].trim();
  const capped = snippet.length > 42 ? `${snippet.slice(0, 39).trim()}…` : snippet;
  return capped ? `${capped} Dashboard` : `${brief.purpose} Dashboard`;
}

export function generateDemoPlan(brief: DashboardBrief, profile?: DatasetProfile): DashboardPlan {
  const { themeId, rationale } = pickTheme(brief);
  const title = deriveTitle(brief, profile);
  const domain = detectDomain(brief);
  const hasGeo = profile?.columns.some((c) => c.inferredType === 'geo');

  const filters: GlobalFilter[] = profile
    ? buildFiltersFromProfile(profile)
    : [
        {
          id: 'flt_period',
          label: 'Period',
          type: 'select',
          field: 'period',
          options: ['Q1', 'Q2', 'Q3', 'Q4'],
        },
        {
          id: 'flt_segment',
          label: 'Segment',
          type: 'select',
          field: 'segment',
          options:
            domain === 'ecommerce'
              ? ['Direct', 'Paid Search', 'Social', 'Email']
              : domain === 'ops'
                ? ['US-East', 'US-West', 'EU-Central', 'APAC']
                : ['Enterprise', 'Mid-Market', 'SMB', 'Self-Serve'],
        },
        {
          id: 'flt_search',
          label: 'Search Records',
          type: 'search',
          field: '__search__',
        },
      ];

  const kpiTitles =
    brief.keyMetrics.length >= 4
      ? brief.keyMetrics.slice(0, 4)
      : domain === 'ecommerce'
        ? ['Gross Merchandise Value', 'Conversion Rate', 'Average Order Value', 'Repeat Purchase Rate']
        : domain === 'ops'
          ? ['System Uptime SLA', 'Avg Resolution Time', 'Active Incidents', 'On-Time Fulfillment']
          : ['Annual Recurring Revenue', 'Net Revenue Retention', 'Active Customers', 'Logo Churn Rate'];

  const tabs: DashboardPlan['tabs'] = [
    {
      id: 'tab_overview',
      label: 'Overview',
      icon: 'layout-dashboard',
      purpose: 'Executive headline KPIs, trajectory over time, revenue mix, and prioritized actions.',
      widgets: [
        ...kpiTitles.map((m, idx) => ({
          id: `w_kpi_${idx + 1}`,
          title: m,
          type: 'kpi_card' as WidgetType,
          sizeHint: 'sm' as const,
          rationale: `Tracks headline performance for ${m}.`,
          suggestedMetric: m,
        })),
        {
          id: 'w_primary_trend',
          title:
            profile?.precomputedAggregations[0]?.label ||
            (domain === 'ecommerce' ? 'Monthly GMV vs Target' : domain === 'ops' ? 'Throughput & Incident Volume' : 'MRR Growth & Expansion Trend'),
          type: 'area',
          sizeHint: 'lg',
          rationale: 'Reveals momentum, seasonality, and inflection points across the period.',
        },
        {
          id: 'w_mix_donut',
          title: domain === 'ecommerce' ? 'Revenue by Channel' : domain === 'ops' ? 'Incidents by Severity' : 'ARR by Segment',
          type: 'donut',
          sizeHint: 'md',
          rationale: 'Clarifies share-of-total concentration at a glance.',
        },
        {
          id: 'w_exec_insight',
          title: 'Executive Briefing',
          type: 'insight_card',
          sizeHint: 'lg',
          rationale: 'Synthesizes key trends, anomalies, and immediate recommended actions.',
        },
        {
          id: 'w_top_bar',
          title: domain === 'ecommerce' ? 'Top Product Categories' : domain === 'ops' ? 'Latency by Service' : 'Top Growth Drivers',
          type: 'horizontal_bar',
          sizeHint: 'md',
          rationale: 'Ranks the highest-impact contributors for fast prioritization.',
        },
      ],
    },
    {
      id: 'tab_diagnostics',
      label: 'Deep Dive',
      icon: 'activity',
      purpose: 'Conversion funnel, correlations, weekly intensity heatmap, multi-axis scorecard, and goal gauge.',
      widgets: [
        {
          id: 'w_funnel',
          title: domain === 'ecommerce' ? 'Checkout Conversion Funnel' : domain === 'ops' ? 'Incident Triage Pipeline' : 'Acquisition & Activation Funnel',
          type: 'funnel',
          sizeHint: 'md',
          rationale: 'Pinpoints stage-by-stage drop-off opportunities.',
        },
        {
          id: 'w_scatter',
          title: domain === 'ecommerce' ? 'Ad Spend vs Return on Spend' : domain === 'ops' ? 'Traffic Load vs P95 Latency' : 'CAC vs LTV by Cohort',
          type: 'scatter',
          sizeHint: 'lg',
          rationale: 'Exposes efficiency outliers and correlations across segments.',
        },
        {
          id: 'w_heatmap',
          title: 'Activity Intensity Heatmap',
          type: 'heatmap',
          sizeHint: 'md',
          rationale: 'Surfaces weekday and time-band peaks or bottleneck clusters.',
        },
        {
          id: 'w_radar',
          title: 'Capability & Health Scorecard',
          type: 'radar',
          sizeHint: 'md',
          rationale: 'Compares performance vs target benchmark across 6 dimensions.',
        },
        {
          id: 'w_gauge',
          title: 'Annual Target Attainment',
          type: 'gauge',
          sizeHint: 'md',
          rationale: 'Shows exact pacing toward the primary goal threshold.',
        },
      ],
    },
    {
      id: 'tab_geo',
      label: 'Geography',
      icon: 'globe',
      purpose: hasGeo
        ? 'Regional breakdown built directly from geographic columns in your dataset.'
        : 'Global and regional concentration with offline vector choropleth mapping.',
      widgets: [
        {
          id: 'w_geo_world',
          title: 'Global Performance Footprint',
          type: 'geo_map',
          sizeHint: 'lg',
          rationale: 'Visualizes market concentration across countries with zero external API keys.',
        },
        {
          id: 'w_geo_rank',
          title: 'Regional Share & Growth',
          type: 'bar',
          sizeHint: 'md',
          rationale: 'Compares top markets side by side with target baseline.',
        },
        {
          id: 'w_geo_us',
          title: 'United States Regional Detail',
          type: 'geo_map',
          sizeHint: 'full',
          rationale: 'State-level intensity view for North American expansion planning.',
        },
      ],
    },
    {
      id: 'tab_records',
      label: 'Records',
      icon: 'table-2',
      purpose: 'Searchable, sortable, export-ready granular records powering this dashboard.',
      widgets: [
        {
          id: 'w_data_table',
          title: profile ? `${profile.filename} Records` : 'Detailed Performance Ledger',
          type: 'data_table',
          sizeHint: 'full',
          rationale: 'Enables direct row inspection, sorting, searching, and CSV export.',
        },
      ],
    },
  ];

  return {
    title,
    subtitle: `${brief.purpose} · Designed for ${brief.audience}`,
    recommendedTheme: themeId,
    themeRationale: rationale,
    density: brief.density,
    filters,
    tabs,
  };
}

function buildFiltersFromProfile(profile: DatasetProfile): GlobalFilter[] {
  const filters: GlobalFilter[] = [];
  const catCols = profile.columns.filter(
    (c) => (c.inferredType === 'category' || c.inferredType === 'geo') && c.uniqueCount >= 2 && c.uniqueCount <= 25
  );
  for (const col of catCols.slice(0, 2)) {
    filters.push({
      id: `flt_${col.name.replace(/\W+/g, '_')}`,
      label: col.name,
      type: 'select',
      field: col.name,
      datasetKey: 'records',
      options: col.topValues.map((v) => v.value).slice(0, 15),
    });
  }
  filters.push({
    id: 'flt_search',
    label: 'Search',
    type: 'search',
    field: '__search__',
    datasetKey: 'records',
  });
  return filters;
}

function buildRecordsFromDomain(domain: 'saas' | 'ecommerce' | 'ops' | 'generic') {
  if (domain === 'ecommerce') {
    return [
      { id: 'ORD-9401', date: '2026-12-18', period: 'Q4', segment: 'Direct', category: 'Home Studio', region: 'North America', revenue: 48200, orders: 312, conversion: 4.8, status: 'Growing' },
      { id: 'ORD-9402', date: '2026-12-19', period: 'Q4', segment: 'Paid Search', category: 'Audio Gear', region: 'Europe', revenue: 39600, orders: 245, conversion: 3.9, status: 'Healthy' },
      { id: 'ORD-9403', date: '2026-12-20', period: 'Q4', segment: 'Social', category: 'Wearables', region: 'APAC', revenue: 28400, orders: 198, conversion: 3.2, status: 'Watch' },
      { id: 'ORD-9404', date: '2026-11-28', period: 'Q4', segment: 'Email', category: 'Accessories', region: 'North America', revenue: 54100, orders: 480, conversion: 6.1, status: 'Growing' },
      { id: 'ORD-9405', date: '2026-09-14', period: 'Q3', segment: 'Direct', category: 'Smart Lighting', region: 'Europe', revenue: 31200, orders: 210, conversion: 4.1, status: 'Healthy' },
      { id: 'ORD-9406', date: '2026-08-22', period: 'Q3', segment: 'Paid Search', category: 'Desk Setup', region: 'North America', revenue: 42900, orders: 268, conversion: 4.4, status: 'Growing' },
      { id: 'ORD-9407', date: '2026-06-11', period: 'Q2', segment: 'Social', category: 'Travel Kits', region: 'APAC', revenue: 22800, orders: 165, conversion: 2.9, status: 'Watch' },
      { id: 'ORD-9408', date: '2026-05-03', period: 'Q2', segment: 'Email', category: 'Audio Gear', region: 'Europe', revenue: 36500, orders: 224, conversion: 5.2, status: 'Growing' },
      { id: 'ORD-9409', date: '2026-03-19', period: 'Q1', segment: 'Direct', category: 'Home Studio', region: 'North America', revenue: 33100, orders: 205, conversion: 4.0, status: 'Healthy' },
      { id: 'ORD-9410', date: '2026-02-09', period: 'Q1', segment: 'Paid Search', category: 'Accessories', region: 'LATAM', revenue: 19400, orders: 174, conversion: 3.1, status: 'Watch' },
      { id: 'ORD-9411', date: '2026-10-12', period: 'Q4', segment: 'Direct', category: 'Wearables', region: 'North America', revenue: 46800, orders: 289, conversion: 4.9, status: 'Growing' },
      { id: 'ORD-9412', date: '2026-07-24', period: 'Q3', segment: 'Email', category: 'Smart Lighting', region: 'APAC', revenue: 27900, orders: 186, conversion: 4.5, status: 'Healthy' },
    ];
  }
  if (domain === 'ops') {
    return [
      { id: 'SRV-01', service: 'Auth Gateway', period: 'Q4', segment: 'US-East', uptime: 99.98, p95_ms: 42, incidents: 1, sla_status: 'Optimal' },
      { id: 'SRV-02', service: 'Billing Core', period: 'Q4', segment: 'US-West', uptime: 99.94, p95_ms: 78, incidents: 2, sla_status: 'Healthy' },
      { id: 'SRV-03', service: 'Search Indexer', period: 'Q4', segment: 'EU-Central', uptime: 99.81, p95_ms: 146, incidents: 5, sla_status: 'Watch' },
      { id: 'SRV-04', service: 'Webhook Worker', period: 'Q3', segment: 'APAC', uptime: 99.91, p95_ms: 94, incidents: 3, sla_status: 'Healthy' },
      { id: 'SRV-05', service: 'Edge CDN', period: 'Q3', segment: 'US-East', uptime: 99.99, p95_ms: 18, incidents: 0, sla_status: 'Optimal' },
      { id: 'SRV-06', service: 'ETL Pipeline', period: 'Q2', segment: 'US-West', uptime: 99.72, p95_ms: 215, incidents: 6, sla_status: 'At Risk' },
      { id: 'SRV-07', service: 'Notification Bus', period: 'Q2', segment: 'EU-Central', uptime: 99.95, p95_ms: 53, incidents: 1, sla_status: 'Optimal' },
      { id: 'SRV-08', service: 'Analytics API', period: 'Q1', segment: 'APAC', uptime: 99.89, p95_ms: 112, incidents: 3, sla_status: 'Healthy' },
      { id: 'SRV-09', service: 'Billing Core', period: 'Q1', segment: 'US-East', uptime: 99.96, p95_ms: 68, incidents: 1, sla_status: 'Optimal' },
      { id: 'SRV-10', service: 'Export Renderer', period: 'Q4', segment: 'US-West', uptime: 99.84, p95_ms: 164, incidents: 4, sla_status: 'Watch' },
    ];
  }
  return [
    { id: 'ACC-101', account: 'Northstar Logistics', period: 'Q4', segment: 'Enterprise', region: 'United States', mrr: 42500, growth: 18.4, health: 94, status: 'Expanding' },
    { id: 'ACC-102', account: 'Helios Cloud Systems', period: 'Q4', segment: 'Enterprise', region: 'United Kingdom', mrr: 38200, growth: 14.2, health: 91, status: 'Healthy' },
    { id: 'ACC-103', account: 'Kestrel Robotics', period: 'Q4', segment: 'Mid-Market', region: 'Germany', mrr: 19400, growth: 24.8, health: 89, status: 'Expanding' },
    { id: 'ACC-104', account: 'Meridian BioLabs', period: 'Q3', segment: 'Enterprise', region: 'Canada', mrr: 31800, growth: 9.6, health: 83, status: 'Healthy' },
    { id: 'ACC-105', account: 'Fjord Analytics', period: 'Q3', segment: 'Mid-Market', region: 'Sweden', mrr: 16200, growth: -2.4, health: 61, status: 'At Risk' },
    { id: 'ACC-106', account: 'Boreal Commerce', period: 'Q3', segment: 'SMB', region: 'Australia', mrr: 8900, growth: 12.1, health: 87, status: 'Healthy' },
    { id: 'ACC-107', account: 'Lumen FinTech', period: 'Q2', segment: 'Enterprise', region: 'Singapore', mrr: 44100, growth: 29.5, health: 96, status: 'Expanding' },
    { id: 'ACC-108', account: 'Cobalt Health', period: 'Q2', segment: 'Mid-Market', region: 'United States', mrr: 21500, growth: 7.3, health: 78, status: 'Watch' },
    { id: 'ACC-109', account: 'Solstice Energy', period: 'Q1', segment: 'Self-Serve', region: 'France', mrr: 5400, growth: 15.6, health: 88, status: 'Healthy' },
    { id: 'ACC-110', account: 'Vanguard Retail', period: 'Q1', segment: 'Enterprise', region: 'Japan', mrr: 36700, growth: 11.4, health: 90, status: 'Healthy' },
    { id: 'ACC-111', account: 'Apex Mobility', period: 'Q4', segment: 'Mid-Market', region: 'Netherlands', mrr: 18600, growth: 19.2, health: 92, status: 'Expanding' },
    { id: 'ACC-112', account: 'Alder Partners', period: 'Q2', segment: 'SMB', region: 'India', mrr: 9800, growth: 31.0, health: 95, status: 'Expanding' },
  ];
}

function buildTrendSeries(domain: 'saas' | 'ecommerce' | 'ops' | 'generic') {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (domain === 'ecommerce') {
    return months.map((m, i) => ({
      month: m,
      actual: [410, 445, 490, 520, 575, 610, 595, 650, 710, 790, 940, 1085][i],
      target: [400, 430, 470, 505, 550, 590, 610, 640, 680, 760, 890, 1020][i],
      period: i < 3 ? 'Q1' : i < 6 ? 'Q2' : i < 9 ? 'Q3' : 'Q4',
    }));
  }
  if (domain === 'ops') {
    return months.map((m, i) => ({
      month: m,
      requests_k: [820, 870, 940, 1010, 1085, 1140, 1210, 1290, 1340, 1460, 1590, 1720][i],
      baseline_k: [780, 820, 880, 940, 990, 1060, 1120, 1180, 1240, 1330, 1440, 1550][i],
      period: i < 3 ? 'Q1' : i < 6 ? 'Q2' : i < 9 ? 'Q3' : 'Q4',
    }));
  }
  return months.map((m, i) => ({
    month: m,
    actual: [182, 194, 208, 221, 238, 254, 269, 286, 304, 326, 349, 378][i],
    expansion: [22, 26, 29, 34, 39, 43, 48, 52, 59, 66, 74, 83][i],
    period: i < 3 ? 'Q1' : i < 6 ? 'Q2' : i < 9 ? 'Q3' : 'Q4',
  }));
}

function buildWidgetFromPlanItem(
  planWidget: DashboardPlan['tabs'][number]['widgets'][number],
  idx: number,
  domain: 'saas' | 'ecommerce' | 'ops' | 'generic',
  profile?: DatasetProfile
): WidgetSpec {
  const numericCols = profile?.columns.filter((c) => ['currency', 'number', 'percent'].includes(c.inferredType)) || [];
  const catCols = profile?.columns.filter((c) => c.inferredType === 'category' || c.inferredType === 'geo') || [];

  switch (planWidget.type) {
    case 'kpi_card': {
      if (profile && numericCols[idx]) {
        const col = numericCols[idx];
        const isPct = col.inferredType === 'percent';
        const val = isPct ? col.mean ?? 0 : col.sum ?? col.mean ?? 0;
        return {
          id: planWidget.id,
          type: 'kpi_card',
          title: planWidget.title || col.name,
          value: val,
          format: col.inferredType === 'currency' ? 'currency' : isPct ? 'percent' : 'compact',
          delta: idx === 3 ? -1.4 : 11.8 + idx * 2.1,
          deltaDirection: idx === 3 ? 'down' : 'up',
          goodDirection: /churn|incident|latency|cost/i.test(col.name) ? 'down' : 'up',
          comparisonLabel: `${profile.rowCount.toLocaleString()} rows analyzed`,
          sparkline: [42, 46, 44, 51, 55, 58, 63, 61, 68, 72],
          status: idx === 3 ? 'warning' : 'positive',
        };
      }
      const presets =
        domain === 'ecommerce'
          ? [
              { value: 7815000, format: 'currency' as const, delta: 24.6, dir: 'up' as const, good: 'up' as const, cmp: 'vs $6.27M prior year', spark: [410, 445, 490, 520, 575, 610, 595, 650, 710, 790, 940, 1085], status: 'positive' as const },
              { value: 4.3, format: 'percent' as const, delta: 0.7, dir: 'up' as const, good: 'up' as const, cmp: 'vs 3.6% benchmark', spark: [3.4, 3.6, 3.7, 3.9, 3.8, 4.0, 4.1, 4.0, 4.2, 4.4, 4.6, 4.3], status: 'positive' as const },
              { value: 158, format: 'currency' as const, delta: 9.2, dir: 'up' as const, good: 'up' as const, cmp: 'vs $145 prior year', spark: [139, 141, 144, 142, 148, 149, 151, 152, 155, 154, 162, 158], status: 'positive' as const },
              { value: 38.4, format: 'percent' as const, delta: -1.1, dir: 'down' as const, good: 'up' as const, cmp: 'target 42.0%', spark: [39, 40, 41, 40.5, 40.2, 39.8, 39.4, 39.1, 39.0, 38.8, 38.6, 38.4], status: 'warning' as const },
            ]
          : domain === 'ops'
            ? [
                { value: 99.94, format: 'percent' as const, delta: 0.08, dir: 'up' as const, good: 'up' as const, cmp: 'SLA target 99.90%', spark: [99.82, 99.86, 99.89, 99.91, 99.92, 99.90, 99.93, 99.94, 99.95, 99.94], status: 'positive' as const },
                { value: 112, format: 'duration' as const, delta: -18.4, dir: 'down' as const, good: 'down' as const, cmp: 'vs 137s last quarter', spark: [148, 142, 138, 132, 129, 124, 119, 118, 115, 112], status: 'positive' as const },
                { value: 4, format: 'integer' as const, delta: 1.0, dir: 'up' as const, good: 'down' as const, cmp: '1 high severity', spark: [2, 3, 2, 1, 3, 4, 2, 3, 3, 4], status: 'warning' as const },
                { value: 96.8, format: 'percent' as const, delta: 2.3, dir: 'up' as const, good: 'up' as const, cmp: 'vs 94.5% last quarter', spark: [92, 93, 94, 94.5, 95, 95.4, 95.8, 96.1, 96.5, 96.8], status: 'positive' as const },
              ]
            : [
                { value: 4536000, format: 'currency' as const, delta: 28.4, dir: 'up' as const, good: 'up' as const, cmp: 'vs $3.53M prior year', spark: [182, 194, 208, 221, 238, 254, 269, 286, 304, 326, 349, 378], status: 'positive' as const },
                { value: 118.4, format: 'percent' as const, delta: 4.2, dir: 'up' as const, good: 'up' as const, cmp: 'top-quartile SaaS', spark: [111, 112, 113, 114, 114.5, 115, 116, 116.5, 117, 117.6, 118, 118.4], status: 'positive' as const },
                { value: 1428, format: 'integer' as const, delta: 16.5, dir: 'up' as const, good: 'up' as const, cmp: '+202 net new', spark: [1140, 1168, 1192, 1215, 1244, 1272, 1296, 1322, 1349, 1378, 1401, 1428], status: 'positive' as const },
                { value: 2.1, format: 'percent' as const, delta: -0.6, dir: 'down' as const, good: 'down' as const, cmp: 'vs 2.7% last quarter', spark: [3.1, 2.9, 2.8, 2.7, 2.6, 2.5, 2.5, 2.4, 2.3, 2.2, 2.2, 2.1], status: 'positive' as const },
              ];
      const p = presets[idx % presets.length];
      return {
        id: planWidget.id,
        type: 'kpi_card',
        title: planWidget.title,
        value: p.value,
        format: p.format,
        delta: p.delta,
        deltaDirection: p.dir,
        goodDirection: p.good,
        comparisonLabel: p.cmp,
        sparkline: p.spark,
        status: p.status,
      };
    }
    case 'area':
    case 'line': {
      const timeAgg = profile?.precomputedAggregations.find((a) => a.id.startsWith('time_'));
      if (timeAgg) {
        return {
          id: planWidget.id,
          type: planWidget.type,
          title: planWidget.title,
          subtitle: `Aggregated from ${profile?.filename}`,
          xKey: 'key',
          series: [{ key: 'value', label: timeAgg.metric, type: planWidget.type }],
          smooth: true,
          showLegend: false,
          format: profile?.columns.find((c) => c.name === timeAgg.metric)?.inferredType === 'currency' ? 'currency' : 'compact',
          inlineData: timeAgg.rows.map((r) => ({ key: r.key, value: r.value })),
        };
      }
      return {
        id: planWidget.id,
        type: planWidget.type,
        title: planWidget.title,
        subtitle: domain === 'ops' ? 'Monthly traffic throughput (thousands)' : 'Monthly performance trajectory ($K)',
        datasetKey: 'monthly_trend',
        xKey: 'month',
        series:
          domain === 'ops'
            ? [
                { key: 'requests_k', label: 'Requests (K)', type: planWidget.type },
                { key: 'baseline_k', label: 'Capacity Baseline', type: 'line' },
              ]
            : domain === 'ecommerce'
              ? [
                  { key: 'actual', label: 'Actual GMV ($K)', type: planWidget.type },
                  { key: 'target', label: 'Target ($K)', type: 'line' },
                ]
              : [
                  { key: 'actual', label: 'Total MRR ($K)', type: planWidget.type },
                  { key: 'expansion', label: 'Expansion MRR ($K)', type: planWidget.type },
                ],
        smooth: true,
        showLegend: true,
        format: domain === 'ops' ? 'compact' : 'currency',
      };
    }
    case 'donut':
    case 'pie': {
      const catAgg = profile?.precomputedAggregations.find((a) => a.id.startsWith('cat_'));
      if (catAgg) {
        return {
          id: planWidget.id,
          type: planWidget.type,
          title: planWidget.title,
          subtitle: `Grouped by ${catAgg.groupBy}`,
          nameKey: 'key',
          valueKey: 'value',
          centerLabel: catAgg.metric,
          showLegend: true,
          format: 'compact',
          inlineData: catAgg.rows.slice(0, 6).map((r) => ({ key: r.key, value: r.value })),
        };
      }
      return {
        id: planWidget.id,
        type: planWidget.type,
        title: planWidget.title,
        subtitle: 'Current period share',
        nameKey: 'name',
        valueKey: 'value',
        centerLabel: domain === 'ops' ? 'Incidents' : 'Total Mix',
        showLegend: true,
        format: domain === 'ops' ? 'integer' : 'currency',
        inlineData:
          domain === 'ecommerce'
            ? [
                { name: 'Direct', value: 3120000 },
                { name: 'Paid Search', value: 2140000 },
                { name: 'Email', value: 1480000 },
                { name: 'Social', value: 1075000 },
              ]
            : domain === 'ops'
              ? [
                  { name: 'SEV-3 Minor', value: 18 },
                  { name: 'SEV-2 Moderate', value: 8 },
                  { name: 'SEV-1 Major', value: 2 },
                ]
              : [
                  { name: 'Enterprise', value: 2340000 },
                  { name: 'Mid-Market', value: 1280000 },
                  { name: 'SMB', value: 640000 },
                  { name: 'Self-Serve', value: 276000 },
                ],
      };
    }
    case 'horizontal_bar':
    case 'bar': {
      const catAgg =
        profile?.precomputedAggregations.find((a) => a.id.startsWith('cat_') && a.groupBy !== catCols[0]?.name) ||
        profile?.precomputedAggregations.find((a) => a.id.startsWith('cat_'));
      if (catAgg && planWidget.id !== 'w_geo_rank') {
        return {
          id: planWidget.id,
          type: planWidget.type,
          title: planWidget.title,
          subtitle: `Top ${catAgg.groupBy}`,
          xKey: 'key',
          series: [{ key: 'value', label: catAgg.metric }],
          format: 'compact',
          inlineData: catAgg.rows.slice(0, 8).map((r) => ({ key: r.key, value: r.value })),
        };
      }
      if (planWidget.id === 'w_geo_rank') {
        return {
          id: planWidget.id,
          type: 'bar',
          title: planWidget.title,
          subtitle: 'Actual vs prior period ($K)',
          xKey: 'region',
          series: [
            { key: 'current', label: 'Current ($K)' },
            { key: 'prior', label: 'Prior ($K)' },
          ],
          format: 'currency',
          showLegend: true,
          inlineData: [
            { region: 'N. America', current: 2180, prior: 1740 },
            { region: 'Europe', current: 1290, prior: 1010 },
            { region: 'APAC', current: 740, prior: 510 },
            { region: 'LATAM', current: 210, prior: 165 },
            { region: 'MEA', current: 116, prior: 88 },
          ],
        };
      }
      return {
        id: planWidget.id,
        type: planWidget.type,
        title: planWidget.title,
        subtitle: 'Ranked contribution',
        xKey: 'name',
        series: [{ key: 'value', label: domain === 'ops' ? 'P95 Latency (ms)' : 'Contribution ($K)' }],
        format: domain === 'ops' ? 'integer' : 'currency',
        inlineData:
          domain === 'ecommerce'
            ? [
                { name: 'Home Studio', value: 1940 },
                { name: 'Audio Gear', value: 1620 },
                { name: 'Desk Setup', value: 1310 },
                { name: 'Wearables', value: 1120 },
                { name: 'Accessories', value: 940 },
              ]
            : domain === 'ops'
              ? [
                  { name: 'ETL Pipeline', value: 215 },
                  { name: 'Export Renderer', value: 164 },
                  { name: 'Search Indexer', value: 146 },
                  { name: 'Analytics API', value: 112 },
                  { name: 'Webhook Worker', value: 94 },
                ]
              : [
                  { name: 'Platform Expansion', value: 1420 },
                  { name: 'New Enterprise Logos', value: 1180 },
                  { name: 'Seat Upgrades', value: 890 },
                  { name: 'AI Add-on Attach', value: 640 },
                  { name: 'Services & Onboarding', value: 406 },
                ],
      };
    }
    case 'funnel':
      return {
        id: planWidget.id,
        type: 'funnel',
        title: planWidget.title,
        subtitle: 'Stage conversion progression',
        nameKey: 'stage',
        valueKey: 'count',
        format: 'compact',
        showLegend: false,
        inlineData:
          domain === 'ecommerce'
            ? [
                { stage: 'Store Visits', count: 148000 },
                { stage: 'Product Views', count: 84200 },
                { stage: 'Add to Cart', count: 29400 },
                { stage: 'Checkout Start', count: 12100 },
                { stage: 'Completed Order', count: 6360 },
              ]
            : domain === 'ops'
              ? [
                  { stage: 'Raw Alerts', count: 4200 },
                  { stage: 'Deduplicated', count: 1140 },
                  { stage: 'Triaged', count: 380 },
                  { stage: 'Escalated', count: 64 },
                  { stage: 'Resolved in SLA', count: 62 },
                ]
              : [
                  { stage: 'Website Visitors', count: 86400 },
                  { stage: 'Trial Signups', count: 12800 },
                  { stage: 'Activated Teams', count: 5120 },
                  { stage: 'Sales Qualified', count: 2140 },
                  { stage: 'Closed-Won', count: 690 },
                ],
      };
    case 'scatter':
      return {
        id: planWidget.id,
        type: 'scatter',
        title: planWidget.title,
        subtitle: 'Bubble size represents volume',
        xKey: 'x',
        yKey: 'y',
        sizeKey: 'size',
        groupKey: 'group',
        labelKey: 'label',
        xLabel: domain === 'ecommerce' ? 'Spend ($K)' : domain === 'ops' ? 'Load (req/s)' : 'CAC ($K)',
        yLabel: domain === 'ecommerce' ? 'ROAS (x)' : domain === 'ops' ? 'P95 Latency (ms)' : 'LTV ($K)',
        inlineData: [
          { x: 18, y: 82, size: 32, group: 'Enterprise', label: 'Cohort A' },
          { x: 24, y: 94, size: 46, group: 'Enterprise', label: 'Cohort B' },
          { x: 31, y: 118, size: 54, group: 'Enterprise', label: 'Cohort C' },
          { x: 11, y: 48, size: 28, group: 'Mid-Market', label: 'Cohort D' },
          { x: 14, y: 63, size: 35, group: 'Mid-Market', label: 'Cohort E' },
          { x: 19, y: 59, size: 40, group: 'Mid-Market', label: 'Cohort F' },
          { x: 6, y: 26, size: 22, group: 'SMB', label: 'Cohort G' },
          { x: 8, y: 34, size: 30, group: 'SMB', label: 'Cohort H' },
          { x: 10, y: 29, size: 24, group: 'SMB', label: 'Cohort I' },
          { x: 27, y: 72, size: 38, group: 'Mid-Market', label: 'Cohort J' },
        ],
      };
    case 'heatmap': {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const slots = ['00h', '04h', '08h', '12h', '16h', '20h'];
      const matrix: Array<[number, number, number]> = [];
      for (let y = 0; y < days.length; y++) {
        for (let x = 0; x < slots.length; x++) {
          const weekdayBoost = y < 5 ? 35 : 8;
          const workHourBoost = x >= 2 && x <= 4 ? 42 : x === 5 ? 18 : 6;
          const wave = ((x * 7 + y * 13) % 19);
          matrix.push([x, y, Math.min(100, weekdayBoost + workHourBoost + wave)]);
        }
      }
      return {
        id: planWidget.id,
        type: 'heatmap',
        title: planWidget.title,
        subtitle: 'Normalized activity score (0–100)',
        xLabels: slots,
        yLabels: days,
        matrix,
        min: 0,
        max: 100,
      };
    }
    case 'radar':
      return {
        id: planWidget.id,
        type: 'radar',
        title: planWidget.title,
        subtitle: 'Current quarter vs target benchmark',
        indicators: [
          { name: 'Growth', max: 100 },
          { name: 'Efficiency', max: 100 },
          { name: 'Retention', max: 100 },
          { name: 'Velocity', max: 100 },
          { name: 'Quality', max: 100 },
          { name: 'Adoption', max: 100 },
        ],
        series: [
          { name: 'Current', values: [86, 78, 92, 81, 88, 74] },
          { name: 'Target', values: [80, 82, 85, 80, 90, 80] },
        ],
      };
    case 'gauge':
      return {
        id: planWidget.id,
        type: 'gauge',
        title: planWidget.title,
        subtitle: 'YTD pacing against annual plan',
        value: 84.6,
        min: 0,
        max: 100,
        target: 80,
        label: 'Of Annual Goal',
        format: 'percent',
      };
    case 'geo_map':
      if (planWidget.id === 'w_geo_us') {
        return {
          id: planWidget.id,
          type: 'geo_map',
          title: planWidget.title,
          subtitle: 'State-level intensity (offline US TopoJSON)',
          mapScope: 'us',
          mode: 'choropleth',
          format: 'currency',
          regions: [
            { name: 'California', value: 642000 },
            { name: 'New York', value: 488000 },
            { name: 'Texas', value: 394000 },
            { name: 'Washington', value: 286000 },
            { name: 'Massachusetts', value: 244000 },
            { name: 'Florida', value: 218000 },
            { name: 'Illinois', value: 196000 },
            { name: 'Colorado', value: 158000 },
            { name: 'Georgia', value: 142000 },
            { name: 'Virginia', value: 129000 },
            { name: 'North Carolina', value: 118000 },
            { name: 'Pennsylvania', value: 104000 },
          ],
        };
      }
      return {
        id: planWidget.id,
        type: 'geo_map',
        title: planWidget.title,
        subtitle: 'Country-level contribution (offline World TopoJSON)',
        mapScope: 'world',
        mode: 'choropleth',
        format: 'currency',
        regions: [
          { name: 'United States of America', value: 2180000 },
          { name: 'United Kingdom', value: 540000 },
          { name: 'Germany', value: 410000 },
          { name: 'Canada', value: 320000 },
          { name: 'Japan', value: 295000 },
          { name: 'Australia', value: 240000 },
          { name: 'France', value: 215000 },
          { name: 'India', value: 185000 },
          { name: 'Brazil', value: 142000 },
          { name: 'Sweden', value: 128000 },
          { name: 'Netherlands', value: 116000 },
        ],
      };
    case 'data_table': {
      if (profile && profile.sampleRows.length > 0) {
        const cols = profile.columns.slice(0, 8).map((c) => ({
          key: c.name,
          label: c.name,
          format:
            c.inferredType === 'currency'
              ? ('currency' as const)
              : c.inferredType === 'percent'
                ? ('percent' as const)
                : c.inferredType === 'number'
                  ? ('number' as const)
                  : undefined,
          align: ['currency', 'percent', 'number'].includes(c.inferredType)
            ? ('right' as const)
            : ('left' as const),
          sortable: true,
          badge: c.inferredType === 'category' && c.uniqueCount <= 6,
        }));
        return {
          id: planWidget.id,
          type: 'data_table',
          title: planWidget.title,
          subtitle: `Showing ${Math.min(profile.sampleRows.length, 200)} of ${profile.rowCount.toLocaleString()} rows`,
          datasetKey: 'records',
          columns: cols,
          pageSize: 8,
          searchable: true,
        };
      }
      const columns =
        domain === 'ecommerce'
          ? [
              { key: 'id', label: 'Order', sortable: true },
              { key: 'date', label: 'Date', sortable: true },
              { key: 'segment', label: 'Channel', sortable: true },
              { key: 'category', label: 'Category', sortable: true },
              { key: 'region', label: 'Region', sortable: true },
              { key: 'revenue', label: 'Revenue', format: 'currency' as const, align: 'right' as const, sortable: true },
              { key: 'conversion', label: 'Conv %', format: 'percent' as const, align: 'right' as const, sortable: true },
              { key: 'status', label: 'Momentum', badge: true, sortable: true },
            ]
          : domain === 'ops'
            ? [
                { key: 'id', label: 'ID', sortable: true },
                { key: 'service', label: 'Service', sortable: true },
                { key: 'segment', label: 'Region', sortable: true },
                { key: 'uptime', label: 'Uptime', format: 'percent' as const, align: 'right' as const, sortable: true },
                { key: 'p95_ms', label: 'P95 (ms)', format: 'integer' as const, align: 'right' as const, sortable: true },
                { key: 'incidents', label: 'Incidents', format: 'integer' as const, align: 'right' as const, sortable: true },
                { key: 'sla_status', label: 'SLA', badge: true, sortable: true },
              ]
            : [
                { key: 'account', label: 'Account', sortable: true },
                { key: 'segment', label: 'Segment', sortable: true },
                { key: 'region', label: 'Market', sortable: true },
                { key: 'mrr', label: 'MRR', format: 'currency' as const, align: 'right' as const, sortable: true },
                { key: 'growth', label: 'QoQ Growth', format: 'percent' as const, align: 'right' as const, sortable: true },
                { key: 'health', label: 'Health Score', format: 'integer' as const, align: 'right' as const, sortable: true },
                { key: 'status', label: 'Status', badge: true, sortable: true },
              ];
      return {
        id: planWidget.id,
        type: 'data_table',
        title: planWidget.title,
        subtitle: 'Interactive sortable records with quick search and CSV download',
        datasetKey: 'records',
        columns,
        pageSize: 8,
        searchable: true,
        defaultSortKey: domain === 'ops' ? 'p95_ms' : domain === 'ecommerce' ? 'revenue' : 'mrr',
        defaultSortDir: 'desc',
      };
    }
    case 'insight_card':
    default:
      return {
        id: planWidget.id,
        type: 'insight_card',
        title: planWidget.title,
        subtitle: profile ? `Grounded in ${profile.filename}` : 'Automated executive synthesis',
        tone: 'positive',
        headline:
          domain === 'ecommerce'
            ? 'Peak Q4 momentum lifted GMV 24.6% YoY with email driving highest conversion'
            : domain === 'ops'
              ? '99.94% platform SLA maintained while P95 latency dropped across edge services'
              : 'Expansion momentum accelerated 3.7x since January with NRR holding at 118.4%',
        summary: profile
          ? `Analyzed ${profile.rowCount.toLocaleString()} rows across ${profile.columnCount} columns (${profile.mode} mode). Top numeric and categorical distributions have been pre-aggregated directly into the charts above.`
          : 'Core headline metrics are pacing ahead of annual target. The strongest leverage sits in optimizing mid-funnel conversion and scaling high-margin top segments.',
        highlights:
          domain === 'ecommerce'
            ? [
                'Email channel converts at 5.2–6.1%, outperforming paid social by ~2x.',
                'Home Studio and Audio Gear account for 46% of total revenue contribution.',
                'Repeat purchase rate slipped 1.1 pts — opportunity for post-delivery flows.',
              ]
            : domain === 'ops'
              ? [
                  'Edge CDN and Auth Gateway maintained zero high-severity incidents.',
                  'ETL Pipeline P95 latency (215ms) accounts for the largest share of SLA risk.',
                  'Mean resolution time improved 18.4% quarter-over-quarter.',
                ]
              : [
                  'Enterprise represents 51.6% of ARR while posting the lowest churn profile.',
                  'AI add-on attach contributed $640K in high-velocity expansion revenue.',
                  'APAC and Germany cohorts show fastest QoQ expansion (+24% to +31%).',
                ],
        recommendedActions:
          domain === 'ecommerce'
            ? ['Shift 12% of low-ROAS social spend toward lifecycle email & Direct.', 'Bundle Accessories with Home Studio to lift AOV past $170.']
            : domain === 'ops'
              ? ['Prioritize query batching on ETL Pipeline before next peak traffic window.', 'Add predictive autoscaling ahead of 08:00–16:00 UTC weekday peaks.']
              : ['Double down on Enterprise expansion playbooks in North America & EMEA.', 'Trigger executive health check-ins for accounts scoring below 70.'],
      };
  }
}

export function generateDemoDashboard(
  brief: DashboardBrief,
  plan: DashboardPlan,
  profile?: DatasetProfile
): DashboardSpec {
  const domain = detectDomain(brief);
  const now = new Date().toISOString();
  const records = profile ? profile.sampleRows.slice(0, 200) : buildRecordsFromDomain(domain);
  const datasets: Record<string, Record<string, unknown>[]> = {
    monthly_trend: buildTrendSeries(domain),
    records,
  };

  const tabs: DashboardTab[] = plan.tabs.map((planTab) => {
    const widgets = planTab.widgets.map((pw, idx) =>
      buildWidgetFromPlanItem(pw, idx, domain, profile)
    );
    const presetLayout = planTab.widgets.map((pw, idx) => {
      const meta = WIDGET_REGISTRY[pw.type];
      if (pw.type === 'kpi_card') {
        return { i: pw.id, x: (idx % 4) * 3, y: Math.floor(idx / 4) * 3, w: 3, h: 3, minW: meta.minW, minH: meta.minH };
      }
      if (pw.id === 'w_primary_trend') return { i: pw.id, x: 0, y: 3, w: 8, h: 5, minW: 4, minH: 4 };
      if (pw.id === 'w_mix_donut') return { i: pw.id, x: 8, y: 3, w: 4, h: 5, minW: 3, minH: 4 };
      if (pw.id === 'w_exec_insight') return { i: pw.id, x: 0, y: 8, w: 7, h: 5, minW: 4, minH: 3 };
      if (pw.id === 'w_top_bar') return { i: pw.id, x: 7, y: 8, w: 5, h: 5, minW: 3, minH: 4 };
      if (pw.id === 'w_funnel') return { i: pw.id, x: 0, y: 0, w: 5, h: 5, minW: 3, minH: 4 };
      if (pw.id === 'w_scatter') return { i: pw.id, x: 5, y: 0, w: 7, h: 5, minW: 4, minH: 4 };
      if (pw.id === 'w_heatmap') return { i: pw.id, x: 0, y: 5, w: 5, h: 5, minW: 4, minH: 4 };
      if (pw.id === 'w_radar') return { i: pw.id, x: 5, y: 5, w: 4, h: 5, minW: 4, minH: 4 };
      if (pw.id === 'w_gauge') return { i: pw.id, x: 9, y: 5, w: 3, h: 5, minW: 3, minH: 3 };
      if (pw.id === 'w_geo_world') return { i: pw.id, x: 0, y: 0, w: 7, h: 6, minW: 4, minH: 5 };
      if (pw.id === 'w_geo_rank') return { i: pw.id, x: 7, y: 0, w: 5, h: 6, minW: 4, minH: 4 };
      if (pw.id === 'w_geo_us') return { i: pw.id, x: 0, y: 6, w: 12, h: 6, minW: 5, minH: 5 };
      if (pw.id === 'w_data_table') return { i: pw.id, x: 0, y: 0, w: 12, h: 7, minW: 6, minH: 4 };
      const w = pw.sizeHint === 'full' ? 12 : pw.sizeHint === 'lg' ? 7 : pw.sizeHint === 'sm' ? 3 : 5;
      return { i: pw.id, x: 0, y: idx * 5, w, h: meta.defaultH, minW: meta.minW, minH: meta.minH };
    });

    return {
      id: planTab.id,
      label: planTab.label,
      icon: planTab.icon,
      description: planTab.purpose,
      widgets,
      layout: repairTabLayout(widgets, presetLayout),
    };
  });

  return sanitizeDashboardSpec({
    schemaVersion: '1.0',
    id: `dash_${crypto.randomBytes(5).toString('hex')}`,
    createdAt: now,
    updatedAt: now,
    title: plan.title,
    subtitle: plan.subtitle,
    themeId: plan.recommendedTheme,
    density: plan.density,
    brief,
    dataSource: profile
      ? {
          type: 'dataset',
          datasetId: profile.id,
          datasetName: profile.filename,
          rowCount: profile.rowCount,
          mode: profile.mode,
        }
      : { type: 'synthetic' },
    datasets,
    globalFilters: plan.filters,
    tabs,
    generatedBy: 'demo',
    model: 'demo-fallback',
  });
}

export function refineDemoDashboard(
  dashboard: DashboardSpec,
  instruction: string,
  activeTabId: string
): RefineResponse {
  const lower = instruction.toLowerCase();
  const next: DashboardSpec = structuredClone(dashboard);
  next.updatedAt = new Date().toISOString();
  const changes: string[] = [];

  // Theme changes
  for (const theme of THEME_LIST) {
    const keyMatch = theme.id.replace('_', ' ');
    if (lower.includes(theme.name.toLowerCase()) || lower.includes(keyMatch) || lower.includes(theme.id)) {
      next.themeId = theme.id;
      changes.push(`Switched theme to ${theme.name}`);
      break;
    }
  }
  if (changes.length === 0 && /\bdark\b/.test(lower)) {
    next.themeId = 'obsidian_dark';
    changes.push('Switched theme to Obsidian Dark');
  } else if (changes.length === 0 && /\blight\b/.test(lower)) {
    next.themeId = 'minimal_light';
    changes.push('Switched theme to Minimal Light');
  }

  // Density changes
  if (/\bcompact|denser|dense|tight\b/.test(lower)) {
    next.density = 'compact';
    changes.push('Set layout density to Compact');
  } else if (/\bspacious|airy|roomy\b/.test(lower)) {
    next.density = 'spacious';
    changes.push('Set layout density to Spacious');
  } else if (/\bcomfortable\b/.test(lower)) {
    next.density = 'comfortable';
    changes.push('Set layout density to Comfortable');
  }

  // Add requested widget to active tab
  const tab = next.tabs.find((t) => t.id === activeTabId) || next.tabs[0];
  const addMatch = lower.match(/\b(add|insert|include|create|show)\b/);
  if (addMatch && tab) {
    const widgetTypes: Array<{ test: RegExp; type: WidgetType; title: string }> = [
      { test: /funnel/, type: 'funnel', title: 'Conversion Funnel' },
      { test: /gauge|goal|target/, type: 'gauge', title: 'Goal Attainment' },
      { test: /heatmap|matrix/, type: 'heatmap', title: 'Weekly Activity Heatmap' },
      { test: /radar|scorecard/, type: 'radar', title: 'Balanced Scorecard' },
      { test: /scatter|bubble|correlation/, type: 'scatter', title: 'Efficiency Correlation' },
      { test: /us map|united states/, type: 'geo_map', title: 'US Regional Footprint' },
      { test: /map|geo|world|country/, type: 'geo_map', title: 'Global Footprint' },
      { test: /insight|summary|takeaway|anomal/, type: 'insight_card', title: 'AI Anomaly Highlights' },
      { test: /donut/, type: 'donut', title: 'Segment Distribution' },
      { test: /table|ledger|records/, type: 'data_table', title: 'Detailed Records' },
      { test: /kpi|metric card|stat card/, type: 'kpi_card', title: 'Net Margin Rate' },
    ];
    const matched = widgetTypes.find((w) => w.test.test(lower));
    if (matched) {
      const id = `w_ai_${crypto.randomBytes(3).toString('hex')}`;
      const newWidget = buildWidgetFromPlanItem(
        {
          id: matched.title.toLowerCase().includes('us regional') ? 'w_geo_us' : id,
          title: matched.title,
          type: matched.type,
          sizeHint: 'md',
          rationale: 'Added via AI refinement',
        },
        tab.widgets.length,
        detectDomain(next.brief)
      );
      newWidget.id = id;
      const meta = WIDGET_REGISTRY[matched.type];
      const maxY = tab.layout.reduce((acc, item) => Math.max(acc, item.y + item.h), 0);
      tab.widgets.push(newWidget);
      tab.layout.push({
        i: id,
        x: 0,
        y: maxY,
        w: Math.min(12, meta.defaultW + 1),
        h: meta.defaultH,
        minW: meta.minW,
        minH: meta.minH,
      });
      changes.push(`Added ${meta.label} ("${matched.title}") to ${tab.label}`);
    }
  }

  // Rename title
  const renameMatch = instruction.match(/(?:rename|title)\s+(?:to|as)\s+["']?([^"'\n]+)["']?/i);
  if (renameMatch?.[1]) {
    next.title = renameMatch[1].trim();
    changes.push(`Renamed dashboard to "${next.title}"`);
  }

  // Swap trend charts
  if (/\bswitch\b.*\barea\b|\bline to area\b/.test(lower) && tab) {
    let swapped = 0;
    tab.widgets = tab.widgets.map((w) => {
      if (w.type === 'line' || w.type === 'bar') {
        swapped += 1;
        return { ...w, type: 'area' };
      }
      return w;
    });
    if (swapped) changes.push(`Converted ${swapped} trend chart(s) to Area view`);
  } else if (/\bswitch\b.*\bbar\b/.test(lower) && tab) {
    let swapped = 0;
    tab.widgets = tab.widgets.map((w) => {
      if (w.type === 'line' || w.type === 'area') {
        swapped += 1;
        return { ...w, type: 'bar' };
      }
      return w;
    });
    if (swapped) changes.push(`Converted ${swapped} trend chart(s) to Bar view`);
  }

  // Default intelligent insight polish if nothing structural matched
  if (changes.length === 0 && tab) {
    const insight = tab.widgets.find((w) => w.type === 'insight_card');
    if (insight && insight.type === 'insight_card') {
      insight.highlights = [
        ...insight.highlights.slice(0, 2),
        `Refined focus: "${instruction.slice(0, 90)}"`,
      ];
      changes.push(`Updated insight commentary on "${tab.label}" to reflect your note`);
    } else {
      changes.push('Applied refinement note (set GEMINI_API_KEY on server for full free-form AI edits)');
    }
  }

  return {
    dashboard: sanitizeDashboardSpec(next),
    summary:
      changes.length > 0
        ? `Done — ${changes.join('; ')}.`
        : 'Dashboard preserved. Try asking to change theme, density, or add a chart type.',
    changes,
    suggestions: [
      'Switch to Obsidian Dark and make it compact',
      'Add a conversion funnel to this tab',
      'Add a US regional geo map',
    ],
    source: 'demo',
    model: 'demo-fallback',
  };
}
