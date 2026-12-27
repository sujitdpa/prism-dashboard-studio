import {
  LAYOUT_ARCHETYPES,
  THEMES,
  type DashboardBrief,
  type DashboardPlan,
  type DatasetProfile,
  type GlobalFilter,
  type GridItem,
  type LayoutArchetype,
  type ThemeId,
  type ValueFormat,
  type WidgetSpec,
} from '../../../shared/src/index.js';

export interface DomainBlueprintResult {
  title: string;
  themeId: ThemeId;
  themeRationale: string;
  archetype: LayoutArchetype;
  archetypeRationale: string;
  filters: GlobalFilter[];
  tabs: DashboardPlan['tabs'];
  widgets: Record<string, WidgetSpec>;
  layouts: Record<string, GridItem[]>;
  datasets: Record<string, Record<string, unknown>[]>;
}

interface ExtraKpi {
  title: string;
  value: number;
  format: ValueFormat;
  unit?: string;
  delta: number;
  goodDirection?: 'up' | 'down';
  comparison: string;
  sparkline: number[];
  status?: 'positive' | 'warning' | 'negative' | 'neutral';
}

interface ExtraSeed {
  id: string;
  match: RegExp;
  title: string;
  themeId: ThemeId;
  archetype: LayoutArchetype;
  tabLabels: [string, string];
  tabIcons: [string, string];
  tabPurposes: [string, string];
  filterField: string;
  filterLabel: string;
  filterOptions: string[];
  searchLabel: string;
  kpis: [ExtraKpi, ExtraKpi, ExtraKpi, ExtraKpi];
  insight: {
    title: string;
    tone: 'positive' | 'info' | 'warning' | 'critical';
    headline: string;
    summary: string;
    highlights: [string, string];
    actions: [string, string];
  };
  barTitle: string;
  barSubtitle: string;
  barFormat: ValueFormat;
  barItems: Array<[string, number]>;
  trendTitle: string;
  trendLabels: [string, string];
  trendFormat: ValueFormat;
  trendPoints: Array<[string, number, number]>;
  mixTitle: string;
  mixFormat: ValueFormat;
  mixItems: Array<[string, number]>;
  funnelTitle?: string;
  funnelItems?: Array<[string, number]>;
  geo?: {
    title: string;
    scope: 'world' | 'us';
    format: ValueFormat;
    regions: Array<[string, number]>;
  };
  gauge: { title: string; value: number; target: number; label: string };
  tableTitle: string;
  columns: Array<{
    key: string;
    label: string;
    format?: ValueFormat;
    align?: 'left' | 'right' | 'center';
    badge?: boolean;
  }>;
  rows: Record<string, unknown>[];
  defaultSortKey: string;
}

const EXTRA_SEEDS: ExtraSeed[] = [
  {
    id: 'fintech_fraud',
    match: /\b(fraud|chargeback|stripe radar|adyen|marqeta|dispute|3ds|card issuing|payments risk)\b/i,
    title: 'Payments Risk & Card Fraud Defense',
    themeId: 'obsidian_dark',
    archetype: 'command_center',
    tabLabels: ['Fraud Defense', 'Dispute Queue'],
    tabIcons: ['activity', 'table-2'],
    tabPurposes: ['Approval health, chargeback basis points, and blocked attack spikes.', 'Merchant risk review queue and dispute resolution SLA.'],
    filterField: 'network',
    filterLabel: 'Network',
    filterOptions: ['Visa', 'Mastercard', 'Amex'],
    searchLabel: 'Search Merchants',
    kpis: [
      { title: 'Auth Approval Rate', value: 96.4, format: 'percent', delta: 0.9, comparison: 'vs 95.5% baseline', sparkline: [94.8, 95.2, 95.5, 95.9, 96.1, 96.4], status: 'positive' },
      { title: 'Chargeback Ratio', value: 5.2, format: 'number', unit: 'bps', delta: -1.6, goodDirection: 'down', comparison: 'Visa threshold 90 bps', sparkline: [7.8, 7.1, 6.8, 6.2, 5.7, 5.2], status: 'positive' },
      { title: 'False Positive Rate', value: 1.8, format: 'percent', delta: -0.4, goodDirection: 'down', comparison: '3DS friction tuned', sparkline: [2.6, 2.4, 2.2, 2.1, 1.9, 1.8], status: 'positive' },
      { title: 'Blocked Fraud Volume', value: 482000, format: 'currency', delta: 14.5, comparison: 'past 30 days prevented', sparkline: [320, 355, 390, 415, 448, 482], status: 'warning' },
    ],
    insight: {
      title: 'Risk Operations Briefing',
      tone: 'warning',
      headline: 'BIN-attack surge blocked on Stripe Radar; chargeback ratio improved to 5.2 bps',
      summary: 'Coordinated card-testing hit prepaid Mastercard bins Tuesday night. Velocity rules stopped 98.4% without lowering good-buyer approvals.',
      highlights: ['Adyen Risk cut false declines 0.4 pts on EU SCA transactions.', 'Manual review queue cleared in 4.2h median (SLA 6h).'],
      actions: ['Enable adaptive 3DS challenge on digital gift-card SKUs >$250.', 'Throttle repeat declines per device fingerprint after 3 retries.'],
    },
    barTitle: 'Blocked Fraud by Rule ($K)',
    barSubtitle: 'Prevented losses trailing 30 days',
    barFormat: 'currency',
    barItems: [['Velocity BIN Guard', 194], ['Stripe Radar ML', 142], ['Geo-IP Mismatch', 81], ['AVS Zip Check', 42], ['Device Reuse', 23]],
    trendTitle: 'Approved vs Flagged Volume ($K)',
    trendLabels: ['Approved ($K)', 'Flagged ($K)'],
    trendFormat: 'currency',
    trendPoints: [['W1', 1840, 82], ['W2', 1910, 74], ['W3', 1980, 96], ['W4', 2040, 88], ['W5', 2120, 69], ['W6', 2210, 76]],
    mixTitle: 'Disputes by Reason Code',
    mixFormat: 'integer',
    mixItems: [['Unauthorized Card', 142], ['Item Not Received', 84], ['Subscription Cancel', 52], ['Friendly Fraud', 39]],
    gauge: { title: 'Auto-Decision Accuracy', value: 94.6, target: 92, label: 'Auto-Cleared', },
    tableTitle: 'Merchant Risk & Dispute Log',
    columns: [
      { key: 'merchant', label: 'Merchant' },
      { key: 'network', label: 'Network' },
      { key: 'volume', label: 'Volume', format: 'currency', align: 'right' },
      { key: 'approval', label: 'Approval', format: 'percent', align: 'right' },
      { key: 'cb_bps', label: 'CB (bps)', format: 'number', align: 'right' },
      { key: 'status', label: 'Risk Tier', badge: true },
    ],
    rows: [
      { merchant: 'Nordic Electronics', network: 'Visa', volume: 820000, approval: 97.4, cb_bps: 3.1, status: 'Optimal' },
      { merchant: 'Pulse Digital Goods', network: 'Mastercard', volume: 310000, approval: 93.8, cb_bps: 11.4, status: 'Watch' },
      { merchant: 'Harbor Travel Co', network: 'Amex', volume: 640000, approval: 96.9, cb_bps: 4.0, status: 'Healthy' },
      { merchant: 'Kinetic Apparel', network: 'Visa', volume: 495000, approval: 96.2, cb_bps: 4.8, status: 'Healthy' },
      { merchant: 'Apex Gift Cards', network: 'Mastercard', volume: 185000, approval: 91.2, cb_bps: 16.2, status: 'At Risk' },
    ],
    defaultSortKey: 'cb_bps',
  },
  {
    id: 'supply_chain_freight',
    match: /\b(supply chain|freight|container|port|maersk|dhl|flexport|otif|shipping|ocean|dwell)\b/i,
    title: 'Global Freight & Port Logistics',
    themeId: 'executive_slate',
    archetype: 'regional_atlas',
    tabLabels: ['Port Lanes', 'Carrier Ledger'],
    tabIcons: ['globe', 'table-2'],
    tabPurposes: ['Global lane delays, dwell times, and container cost trends.', 'Shipment-level carrier reliability and OTIF compliance.'],
    filterField: 'carrier',
    filterLabel: 'Carrier',
    filterOptions: ['Maersk', 'Flexport Ocean', 'DHL Air'],
    searchLabel: 'Search Lanes',
    kpis: [
      { title: 'OTIF Delivery Rate', value: 91.8, format: 'percent', delta: 3.2, comparison: 'target 94.0%', sparkline: [86, 87.5, 88.6, 89.8, 90.9, 91.8], status: 'positive' },
      { title: 'Avg Port Dwell Time', value: 4.6, format: 'number', unit: 'days', delta: -1.1, goodDirection: 'down', comparison: 'LA port improved 1.4d', sparkline: [6.4, 6.0, 5.7, 5.2, 4.9, 4.6], status: 'positive' },
      { title: 'Cost per TEU', value: 2840, format: 'currency', delta: -6.5, goodDirection: 'down', comparison: 'vs $3,037 Q3 spot', sparkline: [3240, 3180, 3090, 3010, 2920, 2840], status: 'positive' },
      { title: 'Delayed Containers', value: 19, format: 'integer', delta: 3, goodDirection: 'down', comparison: '12 routed via Rotterdam', sparkline: [14, 15, 13, 17, 16, 19], status: 'warning' },
    ],
    insight: {
      title: 'Supply Chain Dispatch Memo',
      tone: 'warning',
      headline: 'Port of Los Angeles dwell dropped to 4.2 days while Rotterdam congestion delays 12 TEUs',
      summary: 'Shifting 25% of electronics volume from congested EU lanes to DHL Air bridge keeps retail shelves stocked through Q1.',
      highlights: ['Maersk posted 94.6% OTIF across Singapore–Savannah sailings.', 'Spot ocean rates fell $197/TEU since October contract reset.'],
      actions: ['Pre-book 40 priority TEUs on Maersk Asia–East Coast string.', 'Trigger air-expedite for backordered SKU pallets exceeding 7 days dwell.'],
    },
    geo: {
      title: 'Container Volume by Hub Country',
      scope: 'world',
      format: 'integer',
      regions: [['United States of America', 1840], ['China', 2120], ['Netherlands', 940], ['Germany', 780], ['Japan', 620], ['India', 540], ['United Kingdom', 410]],
    },
    barTitle: 'Avg Dwell Days by Port',
    barSubtitle: 'Lower is faster customs clearance',
    barFormat: 'number',
    barItems: [['Rotterdam', 6.4], ['Hamburg', 5.2], ['Savannah', 4.6], ['Los Angeles', 4.2], ['Singapore', 2.8]],
    trendTitle: 'Monthly Spot vs Contract Rate ($/TEU)',
    trendLabels: ['Spot Rate', 'Contract Rate'],
    trendFormat: 'currency',
    trendPoints: [['Jul', 3280, 2920], ['Aug', 3190, 2920], ['Sep', 3080, 2900], ['Oct', 2990, 2880], ['Nov', 2910, 2860], ['Dec', 2840, 2820]],
    mixTitle: 'Freight Mix by Mode',
    mixFormat: 'integer',
    mixItems: [['Ocean FCL', 2680], ['Ocean LCL', 840], ['Air Freight', 420], ['Rail Intermodal', 310]],
    gauge: { title: 'Contract Allocation Utilized', value: 86.2, target: 85, label: 'TEU Quota' },
    tableTitle: 'Active Carrier Lane Scorecard',
    columns: [
      { key: 'lane', label: 'Lane' },
      { key: 'carrier', label: 'Carrier' },
      { key: 'teus', label: 'TEUs', format: 'integer', align: 'right' },
      { key: 'otif', label: 'OTIF %', format: 'percent', align: 'right' },
      { key: 'dwell', label: 'Dwell (d)', format: 'number', align: 'right' },
      { key: 'status', label: 'Status', badge: true },
    ],
    rows: [
      { lane: 'Shanghai → Los Angeles', carrier: 'Maersk', teus: 640, otif: 93.4, dwell: 4.2, status: 'Healthy' },
      { lane: 'Singapore → Savannah', carrier: 'Maersk', teus: 480, otif: 94.6, dwell: 4.6, status: 'Optimal' },
      { lane: 'Shenzhen → Rotterdam', carrier: 'Flexport Ocean', teus: 520, otif: 84.1, dwell: 6.4, status: 'Watch' },
      { lane: 'Tokyo → Chicago', carrier: 'DHL Air', teus: 140, otif: 98.2, dwell: 1.4, status: 'Optimal' },
      { lane: 'Mumbai → Hamburg', carrier: 'Flexport Ocean', teus: 290, otif: 88.5, dwell: 5.2, status: 'Healthy' },
    ],
    defaultSortKey: 'dwell',
  },
  {
    id: 'edtech_courses',
    match: /\b(edtech|course|courses|learner|student|curriculum|completion rate|cohort-based|academy|lms|quiz)\b/i,
    title: 'Cohort Academy — Learner Outcomes',
    themeId: 'modern_ocean',
    archetype: 'editorial_scorecard',
    tabLabels: ['Learning Impact', 'Course Catalog'],
    tabIcons: ['activity', 'table-2'],
    tabPurposes: ['Learner mastery, completion trends, and enrollment funnel.', 'Course-by-course instructor NPS and graduation rate.'],
    filterField: 'track',
    filterLabel: 'Track',
    filterOptions: ['Engineering', 'Data', 'Design'],
    searchLabel: 'Search Courses',
    kpis: [
      { title: 'Course Completion', value: 74.8, format: 'percent', delta: 6.1, comparison: 'industry avg ~42%', sparkline: [64, 66, 68, 70, 72.5, 74.8], status: 'positive' },
      { title: 'Active Learners', value: 3840, format: 'integer', delta: 19.2, comparison: '+618 this cohort', sparkline: [2980, 3120, 3290, 3440, 3620, 3840], status: 'positive' },
      { title: 'Avg Quiz Mastery', value: 86.4, format: 'percent', delta: 2.8, comparison: 'target ≥ 85%', sparkline: [81, 82.4, 83.8, 84.5, 85.6, 86.4], status: 'positive' },
      { title: 'Instructor NPS', value: 71, format: 'integer', delta: 4, comparison: 'top course: Applied Python', sparkline: [63, 65, 66, 68, 69, 71], status: 'positive' },
    ],
    insight: {
      title: 'Academic Director Notes',
      tone: 'positive',
      headline: 'Live office hours pushed System Design 101 completion from 61% to 78%',
      summary: 'Module 3 async lab remains the main friction point in UX Research Lab; adding peer critiques closes half the drop-off.',
      highlights: ['Applied Python holds an 84% completion rate and 78 instructor NPS.', 'Learners joining Slack study pods score +11% higher on capstones.'],
      actions: ['Embed 15-min walkthrough video before UX Research Module 3.', 'Open 2 extra System Design seats for the spring cohort.'],
    },
    funnelTitle: 'Enrollment to Capstone Funnel',
    funnelItems: [['Syllabus Visits', 18400], ['Applied', 5620], ['Enrolled', 3840], ['Mid-Term Done', 3120], ['Graduated', 2870]],
    barTitle: 'Completion % by Course',
    barSubtitle: 'Past 2 completed cohorts',
    barFormat: 'percent',
    barItems: [['Applied Python', 84], ['System Design 101', 78], ['Data Storytelling', 74], ['SQL Mastery', 71], ['UX Research Lab', 62]],
    trendTitle: 'Weekly Active Learners vs Submissions',
    trendLabels: ['Active Learners', 'Labs Submitted'],
    trendFormat: 'integer',
    trendPoints: [['Wk 1', 3840, 3610], ['Wk 2', 3690, 3380], ['Wk 3', 3410, 2940], ['Wk 4', 3220, 2860], ['Wk 5', 3090, 2810], ['Wk 6', 2980, 2870]],
    mixTitle: 'Learners by Track',
    mixFormat: 'integer',
    mixItems: [['Engineering', 1640], ['Data', 1290], ['Design', 910]],
    gauge: { title: 'Capstone On-Time Rate', value: 78.6, target: 75, label: 'On Time' },
    tableTitle: 'Cohort Performance Roster',
    columns: [
      { key: 'course', label: 'Course' },
      { key: 'track', label: 'Track' },
      { key: 'instructor', label: 'Lead' },
      { key: 'learners', label: 'Learners', format: 'integer', align: 'right' },
      { key: 'completion', label: 'Completion', format: 'percent', align: 'right' },
      { key: 'status', label: 'Health', badge: true },
    ],
    rows: [
      { course: 'Applied Python', track: 'Data', instructor: 'Dr. Nina Gupta', learners: 890, completion: 84.2, status: 'Optimal' },
      { course: 'System Design 101', track: 'Engineering', instructor: 'Marcus Cole', learners: 960, completion: 78.4, status: 'Healthy' },
      { course: 'Data Storytelling', track: 'Data', instructor: 'Claire Bennett', learners: 400, completion: 74.0, status: 'Healthy' },
      { course: 'UX Research Lab', track: 'Design', instructor: 'Kenji Sato', learners: 510, completion: 62.1, status: 'Watch' },
      { course: 'Product Design Systems', track: 'Design', instructor: 'Sofia Rivera', learners: 400, completion: 76.8, status: 'Healthy' },
    ],
    defaultSortKey: 'completion',
  },
  {
    id: 'clean_energy_grid',
    match: /\b(solar|wind farm|renewable|grid|mwh|curtailment|tco2e|clean energy|battery reserve|hydro)\b/i,
    title: 'Clean Energy & Grid Dispatch',
    themeId: 'modern_ocean',
    archetype: 'regional_atlas',
    tabLabels: ['Grid Footprint', 'Plant Dispatch'],
    tabIcons: ['globe', 'table-2'],
    tabPurposes: ['Regional MWh output, avoided carbon, and battery readiness.', 'Facility-level capacity factor and curtailment log.'],
    filterField: 'source',
    filterLabel: 'Source',
    filterOptions: ['Solar', 'Wind', 'Hydro', 'Battery'],
    searchLabel: 'Search Assets',
    kpis: [
      { title: 'Net Generation', value: 148600, format: 'compact', unit: 'MWh', delta: 11.4, comparison: 'vs 133K MWh prior yr', sparkline: [118, 124, 129, 136, 142, 148.6], status: 'positive' },
      { title: 'Curtailment Loss', value: 3.1, format: 'percent', delta: -1.4, goodDirection: 'down', comparison: 'battery shifting active', sparkline: [5.4, 4.9, 4.5, 4.0, 3.5, 3.1], status: 'positive' },
      { title: 'Battery Ready', value: 94.2, format: 'percent', delta: 2.8, comparison: 'Texas reserve peak', sparkline: [88, 89.5, 91, 92.4, 93.3, 94.2], status: 'positive' },
      { title: 'CO2e Avoided', value: 62400, format: 'compact', unit: 't', delta: 12.1, comparison: 'Scope 2 offset eq.', sparkline: [49, 52, 54, 57, 60, 62.4], status: 'positive' },
    ],
    insight: {
      title: 'Grid Dispatch Briefing',
      tone: 'positive',
      headline: 'Mojave Solar West hit 31% capacity factor; Texas Battery Reserve cut curtailment to 3.1%',
      summary: 'Shifting inverter washing to low-irradiance dawn windows preserves 1,420 MWh of peak evening dispatch revenue.',
      highlights: ['Columbia Hydro provided steady 88% baseload availability.', 'Evening arbitrage revenue jumped 18% on peak ERCOT prices.'],
      actions: ['Pre-charge Texas Battery Reserve ahead of 16:00 ramp.', 'Complete Turbine #7 bearing inspection before winter gusts.'],
    },
    geo: {
      title: 'Clean Generation by State (MWh)',
      scope: 'us',
      format: 'compact',
      regions: [['California', 48200], ['Texas', 39400], ['Washington', 32100], ['Oregon', 16400], ['Arizona', 12500]],
    },
    barTitle: 'Output by Asset (MWh)',
    barSubtitle: 'Past 30 days net metered',
    barFormat: 'compact',
    barItems: [['Mojave Solar West', 48200], ['Texas Battery Grid', 39400], ['Columbia Hydro', 32100], ['Gorge Wind East', 16400], ['Sonora Solar II', 12500]],
    trendTitle: 'Solar vs Wind Generation (MWh)',
    trendLabels: ['Solar (MWh)', 'Wind (MWh)'],
    trendFormat: 'compact',
    trendPoints: [['Jul', 54000, 19000], ['Aug', 51000, 21000], ['Sep', 46000, 24000], ['Oct', 39000, 28000], ['Nov', 33000, 31000], ['Dec', 31000, 34000]],
    mixTitle: 'Capacity by Source',
    mixFormat: 'compact',
    mixItems: [['Solar', 60700], ['Battery', 39400], ['Hydro', 32100], ['Wind', 16400]],
    gauge: { title: 'Clean PPA Target Pacing', value: 92.4, target: 90, label: 'Of Annual MWh' },
    tableTitle: 'Generation Facility Log',
    columns: [
      { key: 'facility', label: 'Facility' },
      { key: 'source', label: 'Source' },
      { key: 'state', label: 'State' },
      { key: 'mwh', label: 'Output (MWh)', format: 'integer', align: 'right' },
      { key: 'capacity_pct', label: 'Cap Factor', format: 'percent', align: 'right' },
      { key: 'status', label: 'Grid', badge: true },
    ],
    rows: [
      { facility: 'Mojave Solar West', source: 'Solar', state: 'California', mwh: 48200, capacity_pct: 31.2, status: 'Optimal' },
      { facility: 'Texas Battery Grid', source: 'Battery', state: 'Texas', mwh: 39400, capacity_pct: 94.2, status: 'Optimal' },
      { facility: 'Columbia Hydro', source: 'Hydro', state: 'Washington', mwh: 32100, capacity_pct: 88.4, status: 'Healthy' },
      { facility: 'Gorge Wind East', source: 'Wind', state: 'Oregon', mwh: 16400, capacity_pct: 38.6, status: 'Healthy' },
      { facility: 'Sonora Solar II', source: 'Solar', state: 'Arizona', mwh: 12500, capacity_pct: 26.8, status: 'Watch' },
    ],
    defaultSortKey: 'mwh',
  },
  {
    id: 'media_streaming',
    match: /\b(streaming platform|watch hours|binge|ad-tier|ott|netflix|night shift protocol|harbor crimes|tokyo drift doc)\b/i,
    title: 'StreamPulse — Content & Retention',
    themeId: 'obsidian_dark',
    archetype: 'conversion_lab',
    tabLabels: ['Subscriber Funnel', 'Title Catalog'],
    tabIcons: ['bar-chart-3', 'table-2'],
    tabPurposes: ['Trial conversion, watch engagement, and ad-tier CPM.', 'Original series completion and renewal economics.'],
    filterField: 'genre',
    filterLabel: 'Genre',
    filterOptions: ['Thriller', 'Docuseries', 'Drama', 'Sci-Fi'],
    searchLabel: 'Search Titles',
    kpis: [
      { title: 'Active Subscribers', value: 412000, format: 'compact', delta: 14.8, comparison: '+53K net adds QoQ', sparkline: [320, 342, 359, 376, 394, 412], status: 'positive' },
      { title: 'Watch Hours / User', value: 18.6, format: 'number', unit: 'hrs', delta: 8.2, comparison: 'monthly average', sparkline: [15.4, 16.0, 16.8, 17.3, 18.0, 18.6], status: 'positive' },
      { title: 'Ad-Tier CPM', value: 24.5, format: 'currency', delta: 6.5, comparison: 'upfront demand strong', sparkline: [21, 21.8, 22.4, 23.1, 23.9, 24.5], status: 'positive' },
      { title: '30-Day Churn', value: 3.8, format: 'percent', delta: -0.7, goodDirection: 'down', comparison: 'post-finale dip eased', sparkline: [4.9, 4.6, 4.4, 4.2, 4.0, 3.8], status: 'positive' },
    ],
    insight: {
      title: 'Content & Growth Readout',
      tone: 'positive',
      headline: 'Night Shift Protocol converted 41% of free trials and lifted ad-tier CPM to $24.50',
      summary: 'Viewers who finish Episode 2 of any thriller show 3.4x lower 60-day churn. Greenlighting Season 2 protects Q2 retention.',
      highlights: ['Harbor Crimes held 74% season binge completion.', 'Tokyo Drift Doc attracted highest new-region signups in APAC.'],
      actions: ['Cross-promote Harbor Crimes directly on Night Shift finale end-card.', 'Shift 20% of trailer spend to mid-week TikTok/YouTube Shorts.'],
    },
    funnelTitle: 'Trial to Loyal Subscriber Funnel',
    funnelItems: [['App Installs', 184000], ['Free Trials', 62400], ['Finished Ep 1', 44200], ['Converted Paid', 26800], ['Retained 90d', 21400]],
    barTitle: 'Hours Watched by Original (M)',
    barSubtitle: 'Trailing 30 days',
    barFormat: 'number',
    barItems: [['Night Shift Protocol', 3.8], ['Harbor Crimes', 2.9], ['Tokyo Drift Doc', 2.1], ['Signal Zero', 1.6], ['Kitchen Stories', 1.2]],
    trendTitle: 'Ad-Supported vs Ad-Free Adds (K)',
    trendLabels: ['Ad-Supported', 'Ad-Free'],
    trendFormat: 'number',
    trendPoints: [['Jul', 22, 18], ['Aug', 25, 19], ['Sep', 29, 20], ['Oct', 34, 21], ['Nov', 38, 22], ['Dec', 44, 24]],
    mixTitle: 'Subscribers by Tier',
    mixFormat: 'compact',
    mixItems: [['Ad-Supported', 218000], ['Standard', 132000], ['4K Family', 62000]],
    gauge: { title: 'Season Renewal ROI Target', value: 88.4, target: 85, label: 'Target Met' },
    tableTitle: 'Original Series Performance',
    columns: [
      { key: 'title', label: 'Series' },
      { key: 'genre', label: 'Genre' },
      { key: 'hours_m', label: 'Hours (M)', format: 'number', align: 'right' },
      { key: 'completion', label: 'Completion', format: 'percent', align: 'right' },
      { key: 'cpm', label: 'Avg CPM', format: 'currency', align: 'right' },
      { key: 'status', label: 'Decision', badge: true },
    ],
    rows: [
      { title: 'Night Shift Protocol', genre: 'Thriller', hours_m: 3.8, completion: 79.4, cpm: 27.5, status: 'Optimal' },
      { title: 'Harbor Crimes', genre: 'Drama', hours_m: 2.9, completion: 74.2, cpm: 25.0, status: 'Optimal' },
      { title: 'Tokyo Drift Doc', genre: 'Docuseries', hours_m: 2.1, completion: 68.5, cpm: 22.8, status: 'Healthy' },
      { title: 'Signal Zero', genre: 'Sci-Fi', hours_m: 1.6, completion: 54.0, cpm: 19.4, status: 'Watch' },
    ],
    defaultSortKey: 'hours_m',
  },
  {
    id: 'airline_flight_ops',
    match: /\b(airline|flight ops|gate turnaround|on-time departure|baggage|load factor|sfo–jfk|den–ord|nocc)\b/i,
    title: 'SkyLink Network Operations Control',
    themeId: 'executive_slate',
    archetype: 'command_center',
    tabLabels: ['Hub Dispatch', 'Route Schedule'],
    tabIcons: ['activity', 'table-2'],
    tabPurposes: ['D0 departure reliability, turnaround minutes, and baggage SLA.', 'Route-by-route load factor and hub delay exposure.'],
    filterField: 'hub',
    filterLabel: 'Hub',
    filterOptions: ['SFO', 'DEN', 'ORD', 'JFK'],
    searchLabel: 'Search Routes',
    kpis: [
      { title: 'On-Time Departure (D0)', value: 84.6, format: 'percent', delta: 2.1, comparison: 'target 86.0%', sparkline: [79, 80.5, 81.8, 82.9, 83.8, 84.6], status: 'positive' },
      { title: 'Avg Gate Turnaround', value: 42, format: 'integer', unit: 'min', delta: -4.5, goodDirection: 'down', comparison: 'narrowbody target 38m', sparkline: [49, 47, 46, 45, 43, 42], status: 'positive' },
      { title: 'Cabin Load Factor', value: 87.2, format: 'percent', delta: 1.8, comparison: 'holiday bank demand', sparkline: [83, 84, 84.8, 85.6, 86.4, 87.2], status: 'positive' },
      { title: 'Baggage Claims / 1K', value: 2.9, format: 'number', delta: -0.6, goodDirection: 'down', comparison: 'DOT benchmark 4.0', sparkline: [3.9, 3.6, 3.4, 3.2, 3.0, 2.9], status: 'positive' },
    ],
    insight: {
      title: 'NOCC Evening Bank Advisory',
      tone: 'warning',
      headline: 'SFO–JFK holds 91% D0 while DEN–ORD evening bank drives 44% of cascading delays',
      summary: 'Adding 12 minutes of block buffer on DEN late-afternoon turns absorbs de-icing spikes and protects ORD outbound connections.',
      highlights: ['LAX–LHR international turn averaged 94% on-time with 92% load.', 'RFID bag scanning cut ORD transfer misconnects by 22%.'],
      actions: ['Pre-stage tow crew at DEN Concourse B from 16:00–20:00.', 'Protect spare A321neo at ORD for high-connection evening waves.'],
    },
    barTitle: 'Avg Turnaround by Route (min)',
    barSubtitle: 'Past 14 days scheduled ops',
    barFormat: 'integer',
    barItems: [['DEN–ORD', 54], ['ORD–BOS', 48], ['BOS–MIA', 44], ['SFO–JFK', 41], ['SFO–SEA', 34]],
    trendTitle: 'Daily D0 Reliability vs Target %',
    trendLabels: ['Actual D0 %', 'Target %'],
    trendFormat: 'percent',
    trendPoints: [['Mon', 86, 86], ['Tue', 88, 86], ['Wed', 85, 86], ['Thu', 81, 86], ['Fri', 79, 86], ['Sat', 89, 86]],
    mixTitle: 'Delay Causes',
    mixFormat: 'integer',
    mixItems: [['Late Inbound', 48], ['Weather / De-Ice', 32], ['Ground Handling', 24], ['Tech / Maint', 15]],
    gauge: { title: 'Daily Completion Factor', value: 98.4, target: 98, label: 'Completed' },
    tableTitle: 'Trunk Route Performance',
    columns: [
      { key: 'route', label: 'Route' },
      { key: 'hub', label: 'Hub' },
      { key: 'd0', label: 'D0 %', format: 'percent', align: 'right' },
      { key: 'turn_min', label: 'Turn (m)', format: 'integer', align: 'right' },
      { key: 'load', label: 'Load %', format: 'percent', align: 'right' },
      { key: 'status', label: 'Status', badge: true },
    ],
    rows: [
      { route: 'SFO–JFK', hub: 'SFO', d0: 91.2, turn_min: 41, load: 91.4, status: 'Optimal' },
      { route: 'DEN–ORD', hub: 'DEN', d0: 76.4, turn_min: 54, load: 88.2, status: 'Watch' },
      { route: 'LAX–LHR', hub: 'SFO', d0: 93.8, turn_min: 88, load: 92.6, status: 'Optimal' },
      { route: 'BOS–MIA', hub: 'JFK', d0: 85.0, turn_min: 44, load: 86.1, status: 'Healthy' },
      { route: 'ORD–BOS', hub: 'ORD', d0: 80.2, turn_min: 48, load: 84.5, status: 'Watch' },
    ],
    defaultSortKey: 'd0',
  },
  {
    id: 'cybersecurity_soc',
    match: /\b(cybersecurity|security operations center|soc\b|crowdstrike|okta sso|guardduty|cloudflare waf|cve|phishing|mttd|secops|edr)\b/i,
    title: 'Enterprise SecOps & Threat Defense',
    themeId: 'obsidian_dark',
    archetype: 'command_center',
    tabLabels: ['Threat Telemetry', 'CVE & Controls'],
    tabIcons: ['activity', 'table-2'],
    tabPurposes: ['Live SOC containment time, alert load, and attack vectors.', 'Endpoint patch coverage and control compliance log.'],
    filterField: 'source',
    filterLabel: 'Sensor',
    filterOptions: ['CrowdStrike EDR', 'Okta SSO', 'Cloudflare WAF', 'AWS GuardDuty'],
    searchLabel: 'Search Controls',
    kpis: [
      { title: 'Mean Time to Contain', value: 18, format: 'integer', unit: 'min', delta: -24.0, goodDirection: 'down', comparison: 'SOAR playbooks active', sparkline: [29, 27, 25, 22, 20, 18], status: 'positive' },
      { title: 'Critical Alerts Open', value: 3, format: 'integer', delta: 1, goodDirection: 'down', comparison: '2 under active triage', sparkline: [2, 1, 2, 1, 2, 3], status: 'warning' },
      { title: 'EDR Patch Coverage', value: 97.4, format: 'percent', delta: 1.6, comparison: 'target 98.5%', sparkline: [94, 94.8, 95.6, 96.2, 96.9, 97.4], status: 'positive' },
      { title: 'Phishing Click Rate', value: 2.1, format: 'percent', delta: -1.3, goodDirection: 'down', comparison: 'down from 3.4% Q3', sparkline: [4.2, 3.8, 3.4, 2.9, 2.5, 2.1], status: 'positive' },
    ],
    insight: {
      title: 'CISO Threat Briefing',
      tone: 'warning',
      headline: 'Cloudflare WAF absorbed 14K credential-stuffing probes; 3 critical CVEs pending prod patch',
      summary: 'Enforcing Okta WebAuthn hardware keys eliminated MFA fatigue incidents across engineering admin roles.',
      highlights: ['CrowdStrike EDR covers 1,842 of 1,891 managed laptops.', 'Phishing simulation resilience improved to 97.9% pass rate.'],
      actions: ['Patch OpenSSL critical CVE on staging/prod gateways within 48h.', 'Block autonomous ASNs driving repeated /oauth/token bursts.'],
    },
    barTitle: 'Detections by Sensor',
    barSubtitle: 'Escalated investigations (past 30 days)',
    barFormat: 'integer',
    barItems: [['Cloudflare WAF', 184], ['Okta SSO', 96], ['CrowdStrike EDR', 64], ['AWS GuardDuty', 42]],
    trendTitle: 'Automated Blocks vs Escalated Tickets',
    trendLabels: ['Auto-Blocked', 'Escalated'],
    trendFormat: 'integer',
    trendPoints: [['W1', 420, 48], ['W2', 490, 42], ['W3', 560, 51], ['W4', 510, 39], ['W5', 620, 36], ['W6', 580, 34]],
    mixTitle: 'Alerts by Category',
    mixFormat: 'integer',
    mixItems: [['Credential Stuffing', 164], ['Suspicious IAM', 88], ['Malware / Script', 52], ['DLP Policy', 38]],
    gauge: { title: 'SOC2 Control Readiness', value: 96.2, target: 95, label: 'Verified' },
    tableTitle: 'Security Control & Vulnerability Log',
    columns: [
      { key: 'control', label: 'Control / CVE' },
      { key: 'source', label: 'Sensor' },
      { key: 'assets', label: 'Assets', format: 'integer', align: 'right' },
      { key: 'sla_hrs', label: 'SLA (h)', format: 'integer', align: 'right' },
      { key: 'status', label: 'Status', badge: true },
    ],
    rows: [
      { control: 'Gateway TLS Library CVE', source: 'CrowdStrike EDR', assets: 28, sla_hrs: 48, status: 'Watch' },
      { control: 'Okta Admin WebAuthn', source: 'Okta SSO', assets: 142, sla_hrs: 0, status: 'Optimal' },
      { control: 'Bot Token Rate Limit', source: 'Cloudflare WAF', assets: 12, sla_hrs: 12, status: 'Healthy' },
      { control: 'IAM Unused Access Keys', source: 'AWS GuardDuty', assets: 19, sla_hrs: 72, status: 'Watch' },
    ],
    defaultSortKey: 'sla_hrs',
  },
  {
    id: 'manufacturing_oee',
    match: /\b(manufacturing|oee|cnc|scrap|assembly line|first-pass yield|downtime|plant manager|paint bay)\b/i,
    title: 'Plant 4 — OEE & Production Yield',
    themeId: 'executive_slate',
    archetype: 'command_center',
    tabLabels: ['Shop Floor OEE', 'Line Roster'],
    tabIcons: ['activity', 'table-2'],
    tabPurposes: ['Availability, scrap rate, and shift changeover losses.', 'Line-by-line yield, output, and downtime minutes.'],
    filterField: 'shift',
    filterLabel: 'Shift',
    filterOptions: ['Shift A (Day)', 'Shift B (Swing)', 'Shift C (Night)'],
    searchLabel: 'Search Lines',
    kpis: [
      { title: 'Plant OEE', value: 81.4, format: 'percent', delta: 3.1, comparison: 'target 84.0%', sparkline: [75, 76.8, 78, 79.4, 80.5, 81.4], status: 'positive' },
      { title: 'First-Pass Yield', value: 96.8, format: 'percent', delta: 0.7, comparison: 'Paint Bay improved', sparkline: [95.4, 95.8, 96.0, 96.3, 96.5, 96.8], status: 'positive' },
      { title: 'Scrap Rate', value: 1.9, format: 'percent', delta: -0.5, goodDirection: 'down', comparison: 'target ≤ 1.5%', sparkline: [2.8, 2.6, 2.4, 2.2, 2.0, 1.9], status: 'warning' },
      { title: 'Unplanned Downtime', value: 148, format: 'integer', unit: 'min', delta: -18, goodDirection: 'down', comparison: 'past 7 days total', sparkline: [214, 198, 184, 172, 159, 148], status: 'positive' },
    ],
    insight: {
      title: 'Plant Manager Shift Brief',
      tone: 'warning',
      headline: 'Line A CNC changeover trimmed 19 min/day; Paint Bay 2 drives 48% of scrap loss',
      summary: 'Humidity sensors flagged curing drift on Shift C. Replacing nozzle filters lifts Plant OEE toward the 84% target.',
      highlights: ['Packaging Cell 4 leads the floor at 89.2% OEE.', 'Predictive spindle checks eliminated 2 bearing stops this month.'],
      actions: ['Replace Paint Bay 2 nozzle kit before Monday Shift A.', 'Standardize quick-change fixture SMED checklist on Line B.'],
    },
    barTitle: 'OEE % by Production Line',
    barSubtitle: 'Rolling 7-day average',
    barFormat: 'percent',
    barItems: [['Packaging Cell 4', 89.2], ['Line A CNC', 84.6], ['Line B Assembly', 80.1], ['Paint Bay 2', 71.8]],
    trendTitle: 'Units Produced vs Target',
    trendLabels: ['Produced', 'Target'],
    trendFormat: 'integer',
    trendPoints: [['Mon', 4180, 4200], ['Tue', 4310, 4200], ['Wed', 4260, 4200], ['Thu', 4040, 4200], ['Fri', 4380, 4200], ['Sat', 3920, 4000]],
    mixTitle: 'Downtime Minutes by Cause',
    mixFormat: 'integer',
    mixItems: [['Changeover', 54], ['Tool Wear', 42], ['Material Wait', 31], ['Sensor Fault', 21]],
    gauge: { title: 'OEE Target Attainment', value: 81.4, target: 84, label: 'Target 84%' },
    tableTitle: 'Production Line Scorecard',
    columns: [
      { key: 'line', label: 'Line' },
      { key: 'shift', label: 'Shift' },
      { key: 'oee', label: 'OEE %', format: 'percent', align: 'right' },
      { key: 'scrap', label: 'Scrap %', format: 'percent', align: 'right' },
      { key: 'downtime', label: 'Down (m)', format: 'integer', align: 'right' },
      { key: 'status', label: 'Status', badge: true },
    ],
    rows: [
      { line: 'Packaging Cell 4', shift: 'Shift A (Day)', oee: 89.2, scrap: 0.8, downtime: 12, status: 'Optimal' },
      { line: 'Line A CNC', shift: 'Shift A (Day)', oee: 84.6, scrap: 1.4, downtime: 28, status: 'Healthy' },
      { line: 'Line B Assembly', shift: 'Shift B (Swing)', oee: 80.1, scrap: 1.9, downtime: 41, status: 'Healthy' },
      { line: 'Paint Bay 2', shift: 'Shift C (Night)', oee: 71.8, scrap: 3.6, downtime: 67, status: 'Watch' },
    ],
    defaultSortKey: 'oee',
  },
  {
    id: 'retail_store_ops',
    match: /\b(flagship|sales \/ sq ft|sales per square|soho|bopis|foot traffic|inventory shrink|apparel store)\b/i,
    title: 'North America Retail Flagships',
    themeId: 'minimal_light',
    archetype: 'regional_atlas',
    tabLabels: ['Store Map', 'Store Scorecard'],
    tabIcons: ['globe', 'table-2'],
    tabPurposes: ['Regional sales density, foot traffic, and shrink hotspots.', 'Store-by-store conversion, BOPIS speed, and comp sales.'],
    filterField: 'region',
    filterLabel: 'Region',
    filterOptions: ['Northeast', 'South', 'Midwest', 'West'],
    searchLabel: 'Search Stores',
    kpis: [
      { title: 'Comp Sales Growth', value: 11.6, format: 'percent', delta: 2.8, comparison: 'YoY across 5 flagships', sparkline: [6.8, 7.4, 8.2, 9.5, 10.7, 11.6], status: 'positive' },
      { title: 'Sales / Sq Ft', value: 842, format: 'currency', delta: 7.4, comparison: 'SoHo leads at $1,240', sparkline: [755, 770, 788, 804, 825, 842], status: 'positive' },
      { title: 'Store Conversion', value: 24.8, format: 'percent', delta: 1.9, comparison: 'walk-in to checkout', sparkline: [21.5, 22.1, 22.8, 23.4, 24.1, 24.8], status: 'positive' },
      { title: 'Inventory Shrink', value: 1.4, format: 'percent', delta: -0.3, goodDirection: 'down', comparison: 'RFID cycle counts live', sparkline: [2.0, 1.9, 1.8, 1.6, 1.5, 1.4], status: 'positive' },
    ],
    insight: {
      title: 'VP Retail Operations Memo',
      tone: 'positive',
      headline: 'SoHo Flagship & Austin Domain lead sales/sq ft while BOPIS drives 28% of store revenue',
      summary: 'Allocating 15% more weekend stylist hours to Seattle Pike increases fitting-room conversion where traffic is already strong.',
      highlights: ['BOPIS average pickup readiness hit 18 minutes across all doors.', 'RFID weekly audits cut Chicago Fulton shrink by 45 bps.'],
      actions: ['Expand outerwear replenishment allocation to SoHo & Chicago.', 'Move slow summer SKU rack to 30% end-of-season markdown at Miami.'],
    },
    geo: {
      title: 'Retail Revenue by State ($)',
      scope: 'us',
      format: 'currency',
      regions: [['New York', 2840000], ['Texas', 2140000], ['Washington', 1620000], ['Illinois', 1480000], ['Florida', 1390000]],
    },
    barTitle: 'Sales / Sq Ft by Store',
    barSubtitle: 'Annualized productivity',
    barFormat: 'currency',
    barItems: [['SoHo Flagship', 1240], ['Austin Domain', 960], ['Seattle Pike', 810], ['Miami Wynwood', 640], ['Chicago Fulton', 560]],
    trendTitle: 'In-Store vs BOPIS Sales ($K)',
    trendLabels: ['In-Store ($K)', 'BOPIS ($K)'],
    trendFormat: 'currency',
    trendPoints: [['Jul', 920, 290], ['Aug', 980, 320], ['Sep', 1020, 355], ['Oct', 1110, 390], ['Nov', 1280, 480], ['Dec', 1460, 560]],
    mixTitle: 'Revenue by Category',
    mixFormat: 'currency',
    mixItems: [['Outerwear', 3120000], ['Denim & Pants', 2280000], ['Knitwear', 1940000], ['Accessories', 1240000]],
    gauge: { title: 'Holiday Comp Target', value: 94.8, target: 90, label: 'Of Goal' },
    tableTitle: 'Flagship Store Performance',
    columns: [
      { key: 'store', label: 'Store' },
      { key: 'region', label: 'Region' },
      { key: 'sales_sqft', label: 'Sales/SqFt', format: 'currency', align: 'right' },
      { key: 'conv', label: 'Conv %', format: 'percent', align: 'right' },
      { key: 'shrink', label: 'Shrink %', format: 'percent', align: 'right' },
      { key: 'status', label: 'Tier', badge: true },
    ],
    rows: [
      { store: 'SoHo Flagship', region: 'Northeast', sales_sqft: 1240, conv: 27.4, shrink: 1.1, status: 'Optimal' },
      { store: 'Austin Domain', region: 'South', sales_sqft: 960, conv: 26.8, shrink: 1.2, status: 'Optimal' },
      { store: 'Seattle Pike', region: 'West', sales_sqft: 810, conv: 22.9, shrink: 1.4, status: 'Healthy' },
      { store: 'Miami Wynwood', region: 'South', sales_sqft: 640, conv: 23.4, shrink: 1.7, status: 'Watch' },
      { store: 'Chicago Fulton', region: 'Midwest', sales_sqft: 560, conv: 23.1, shrink: 1.5, status: 'Healthy' },
    ],
    defaultSortKey: 'sales_sqft',
  },
  {
    id: 'personal_wealth',
    match: /\b(personal finance|net worth|vanguard|vti|401\(k\)|treasury bills|savings rate|retirement|household)\b/i,
    title: 'Household Wealth & Allocation Plan',
    themeId: 'warm_editorial',
    archetype: 'financial_ledger',
    tabLabels: ['Net Worth & Mix', 'Accounts Ledger'],
    tabIcons: ['bar-chart-3', 'table-2'],
    tabPurposes: ['Savings velocity, income vs spend, and asset allocation.', 'Account balances, yields, and target weights.'],
    filterField: 'type',
    filterLabel: 'Account Type',
    filterOptions: ['Retirement', 'Brokerage', 'Cash', 'Fixed Income'],
    searchLabel: 'Search Accounts',
    kpis: [
      { title: 'Total Net Worth', value: 486200, format: 'currency', delta: 16.4, comparison: '+$68.5K past 12 mo', sparkline: [418, 431, 444, 459, 472, 486.2], status: 'positive' },
      { title: 'Monthly Savings Rate', value: 31.8, format: 'percent', delta: 3.4, comparison: 'target 32.0%', sparkline: [26, 27.5, 29, 30.1, 31.0, 31.8], status: 'positive' },
      { title: 'Invested Portfolio', value: 412000, format: 'currency', delta: 14.2, comparison: '84.7% of net worth', sparkline: [360, 371, 382, 391, 402, 412], status: 'positive' },
      { title: 'YTD Total Return', value: 13.6, format: 'percent', delta: 1.8, comparison: 'blended low-fee ETFs', sparkline: [4.2, 6.1, 8.4, 10.2, 12.1, 13.6], status: 'positive' },
    ],
    insight: {
      title: 'Quarterly Financial Check-In',
      tone: 'positive',
      headline: 'Savings rate hit 31.8% — just 0.2 pts shy of early-retirement target',
      summary: 'High-Yield Cash sits at 15.3% of assets (above the 12% target). Auto-investing $12K into Vanguard VTI restores target 75/15/10 allocation.',
      highlights: ['Treasury Bills yield 4.65% state-tax-exempt on emergency reserve.', 'Dining & Travel spend ran $420 below Q4 budget.'],
      actions: ['Transfer $12K excess savings to Vanguard VTI in January.', 'Max out 2027 Roth IRA contribution early for compounding.'],
    },
    barTitle: 'Monthly Net Income vs Expenses',
    barSubtitle: 'Take-home cashflow ($)',
    barFormat: 'currency',
    barItems: [['Jul', 11400], ['Aug', 11400], ['Sep', 11600], ['Oct', 11400], ['Nov', 12100], ['Dec', 12800]],
    trendTitle: 'Net Worth vs Invested Assets ($K)',
    trendLabels: ['Net Worth ($K)', 'Invested ($K)'],
    trendFormat: 'currency',
    trendPoints: [['Jul', 432, 366], ['Aug', 441, 374], ['Sep', 452, 384], ['Oct', 463, 392], ['Nov', 475, 403], ['Dec', 486, 412]],
    mixTitle: 'Asset Allocation',
    mixFormat: 'currency',
    mixItems: [['Vanguard VTI (US Eq)', 268000], ['Fidelity 401(k)', 144000], ['Treasury Bills', 44200], ['High-Yield Cash', 30000]],
    gauge: { title: 'Emergency Fund Coverage', value: 92, target: 85, label: '6 Mo Goal' },
    tableTitle: 'Portfolio Accounts & Yield Ledger',
    columns: [
      { key: 'account', label: 'Account' },
      { key: 'type', label: 'Type' },
      { key: 'balance', label: 'Balance', format: 'currency', align: 'right' },
      { key: 'apy', label: 'Yield / YTD', format: 'percent', align: 'right' },
      { key: 'status', label: 'Weight', badge: true },
    ],
    rows: [
      { account: 'Vanguard VTI Taxable', type: 'Brokerage', balance: 268000, apy: 16.4, status: 'Healthy' },
      { account: 'Fidelity 401(k) Index', type: 'Retirement', balance: 144000, apy: 14.2, status: 'Optimal' },
      { account: 'US Treasury Bill Ladder', type: 'Fixed Income', balance: 44200, apy: 4.65, status: 'Optimal' },
      { account: 'High-Yield Savings', type: 'Cash', balance: 30000, apy: 4.25, status: 'Watch' },
    ],
    defaultSortKey: 'balance',
  },
  {
    id: 'fitness_studio',
    match: /\b(fitness|gym|pilates|hiit|cold plunge|spin loft|class fill|member churn|studio owner)\b/i,
    title: 'Foundry Wellness — Studio & Memberships',
    themeId: 'modern_ocean',
    archetype: 'conversion_lab',
    tabLabels: ['Trial Conversion', 'Class Schedule'],
    tabIcons: ['bar-chart-3', 'table-2'],
    tabPurposes: ['Intro pass conversion funnel and class fill capacity.', 'Modality fill rate, waitlist pressure, and coach NPS.'],
    filterField: 'modality',
    filterLabel: 'Modality',
    filterOptions: ['HIIT Foundry', 'Reformer Pilates', 'Spin Loft', 'Cold Plunge'],
    searchLabel: 'Search Classes',
    kpis: [
      { title: 'Active Members', value: 842, format: 'integer', delta: 12.4, comparison: '+93 net since Q3', sparkline: [710, 738, 762, 789, 815, 842], status: 'positive' },
      { title: 'Class Fill Rate', value: 82.6, format: 'percent', delta: 5.1, comparison: '6:30 PM waitlist avg 6', sparkline: [74, 76, 77.8, 79.4, 81.2, 82.6], status: 'positive' },
      { title: 'Trial-to-Member', value: 38.4, format: 'percent', delta: 4.2, comparison: '14-day intro pass', sparkline: [31, 32.8, 34.2, 35.6, 37.1, 38.4], status: 'positive' },
      { title: 'Monthly Churn', value: 4.1, format: 'percent', delta: -0.9, goodDirection: 'down', comparison: 'industry avg 6.5%', sparkline: [5.6, 5.2, 4.9, 4.6, 4.3, 4.1], status: 'positive' },
    ],
    insight: {
      title: 'Owner Growth Playbook',
      tone: 'positive',
      headline: 'Reformer Pilates hits 94% fill with 8-person waitlists; adding 4 evening slots unlocks $9.2K/mo',
      summary: 'Trial members who attend 3+ classes in Week 1 convert at 64% vs 19% for single-visit trials.',
      highlights: ['Coach Maya Lin leads highest repeat bookings (96% fill).', 'Cold Plunge recovery add-on reached 24% member attach.'],
      actions: ['Add Tue/Thu 18:30 Reformer Pilates sessions next month.', 'Send automated Day-4 SMS nudge to intro pass holders with <2 visits.'],
    },
    funnelTitle: '14-Day Trial to Monthly Member Funnel',
    funnelItems: [['Lead Form', 980], ['Trial Booked', 640], ['Attended 2+ Classes', 392], ['Monthly Member', 246]],
    barTitle: 'Avg Fill Rate % by Modality',
    barSubtitle: 'Peak & off-peak combined',
    barFormat: 'percent',
    barItems: [['Reformer Pilates', 94], ['HIIT Foundry', 86], ['Spin Loft', 78], ['Cold Plunge', 69]],
    trendTitle: 'Monthly Members vs Trial Passes',
    trendLabels: ['Members', 'Active Trials'],
    trendFormat: 'integer',
    trendPoints: [['Jul', 725, 118], ['Aug', 748, 124], ['Sep', 772, 138], ['Oct', 798, 146], ['Nov', 821, 152], ['Dec', 842, 164]],
    mixTitle: 'Membership Mix',
    mixFormat: 'integer',
    mixItems: [['Unlimited', 418], ['8-Pack / Mo', 264], ['Recovery Add-On', 160]],
    gauge: { title: 'Q1 Member Goal (900)', value: 93.6, target: 90, label: 'Of 900 Target' },
    tableTitle: 'Class Modality & Coach Ledger',
    columns: [
      { key: 'modality', label: 'Modality' },
      { key: 'coach', label: 'Lead Coach' },
      { key: 'sessions', label: 'Wk Classes', format: 'integer', align: 'right' },
      { key: 'fill', label: 'Fill %', format: 'percent', align: 'right' },
      { key: 'waitlist', label: 'Avg Wait', format: 'integer', align: 'right' },
      { key: 'status', label: 'Capacity', badge: true },
    ],
    rows: [
      { modality: 'Reformer Pilates', coach: 'Maya Lin', sessions: 18, fill: 94.2, waitlist: 8, status: 'Watch' },
      { modality: 'HIIT Foundry', coach: 'Derek Brooks', sessions: 22, fill: 86.4, waitlist: 3, status: 'Optimal' },
      { modality: 'Spin Loft', coach: 'Tessa Moore', sessions: 14, fill: 78.1, waitlist: 1, status: 'Healthy' },
      { modality: 'Cold Plunge', coach: 'Leo Vance', sessions: 28, fill: 69.0, waitlist: 0, status: 'Healthy' },
    ],
    defaultSortKey: 'fill',
  },
  {
    id: 'nonprofit_fundraising',
    match: /\b(nonprofit|fundraising|donor|grant|charity|beneficiar|urban canopy|clean water|trustees)\b/i,
    title: 'Civic Impact Foundation — Donor & Grant Report',
    themeId: 'warm_editorial',
    archetype: 'editorial_scorecard',
    tabLabels: ['Impact & Grants', 'Program Ledger'],
    tabIcons: ['activity', 'table-2'],
    tabPurposes: ['Donor retention, funding pace, and program reach.', 'Campaign ROI and cost per beneficiary.'],
    filterField: 'program',
    filterLabel: 'Program',
    filterOptions: ['Clean Water', 'Youth Coding', 'Urban Canopy', 'Food Pantry'],
    searchLabel: 'Search Programs',
    kpis: [
      { title: 'Annual Funds Raised', value: 4180000, format: 'currency', delta: 15.2, comparison: 'goal $4.60M (90.9%)', sparkline: [3240, 3480, 3690, 3860, 4020, 4180], status: 'positive' },
      { title: 'Donor Retention', value: 68.4, format: 'percent', delta: 5.6, comparison: 'sector avg ~45%', sparkline: [59, 61, 63, 65, 66.8, 68.4], status: 'positive' },
      { title: 'Program Efficiency', value: 84.2, format: 'percent', delta: 1.4, comparison: 'cents/$1 to direct aid', sparkline: [81, 82, 82.6, 83.2, 83.8, 84.2], status: 'positive' },
      { title: 'Beneficiaries Reached', value: 28400, format: 'compact', delta: 22.8, comparison: 'across 14 counties', sparkline: [21, 22.4, 24, 25.6, 27, 28.4], status: 'positive' },
    ],
    insight: {
      title: 'Board Impact Summary',
      tone: 'info',
      headline: '$420K gap remains to close FY26 goal; Clean Water Initiative reached 11,200 residents',
      summary: 'Recurring monthly donors retain at 84% vs 51% for one-time gala gifts. Converting 150 gala attendees closes the remaining grant match.',
      highlights: ['Youth Coding Labs placed 184 graduates into paid internships.', '84.2% of every donated dollar flows directly to program delivery.'],
      actions: ['Launch 2x corporate match appeal to close $420K year-end gap.', 'Feature Clean Water field outcomes in Q1 trustee deck.'],
    },
    barTitle: 'Funding Raised by Program ($K)',
    barSubtitle: 'FY26 restricted + unrestricted',
    barFormat: 'currency',
    barItems: [['Clean Water', 1420], ['Youth Coding', 1140], ['Food Pantry', 920], ['Urban Canopy', 700]],
    trendTitle: 'Donations vs Disbursements ($K)',
    trendLabels: ['Donations ($K)', 'Disbursed ($K)'],
    trendFormat: 'currency',
    trendPoints: [['Q1', 840, 790], ['Q2', 980, 910], ['Q3', 1120, 1040], ['Q4', 1240, 1180]],
    mixTitle: 'Revenue Sources',
    mixFormat: 'currency',
    mixItems: [['Foundation Grants', 1940000], ['Major Donors', 1180000], ['Monthly Giving', 680000], ['Annual Gala', 380000]],
    gauge: { title: 'FY Goal Pacing ($4.6M)', value: 90.9, target: 90, label: 'Of FY Goal' },
    tableTitle: 'Program Cost & Impact Ledger',
    columns: [
      { key: 'program', label: 'Program' },
      { key: 'raised', label: 'Raised', format: 'currency', align: 'right' },
      { key: 'beneficiaries', label: 'Served', format: 'integer', align: 'right' },
      { key: 'efficiency', label: 'Direct Aid %', format: 'percent', align: 'right' },
      { key: 'status', label: 'Funding', badge: true },
    ],
    rows: [
      { program: 'Clean Water', raised: 1420000, beneficiaries: 11200, efficiency: 86.4, status: 'Optimal' },
      { program: 'Youth Coding', raised: 1140000, beneficiaries: 4200, efficiency: 83.2, status: 'Healthy' },
      { program: 'Food Pantry', raised: 920000, beneficiaries: 9600, efficiency: 88.1, status: 'Optimal' },
      { program: 'Urban Canopy', raised: 700000, beneficiaries: 3400, efficiency: 79.4, status: 'Watch' },
    ],
    defaultSortKey: 'raised',
  },
  {
    id: 'construction_capex',
    match: /\b(construction|capex|rfi|general contractor|subcontractor|trir|harborview|transit hub|change order)\b/i,
    title: 'Meridian Build — Capex & Schedule Control',
    themeId: 'executive_slate',
    archetype: 'financial_ledger',
    tabLabels: ['Budget & CPI', 'Project Portfolio'],
    tabIcons: ['bar-chart-3', 'table-2'],
    tabPurposes: ['Committed spend vs budget, schedule variance, and safety.', 'Active jobsite cost performance and RFI backlog.'],
    filterField: 'sector',
    filterLabel: 'Sector',
    filterOptions: ['Healthcare', 'Civic Transit', 'Education', 'Residential'],
    searchLabel: 'Search Jobsites',
    kpis: [
      { title: 'Active Contract Value', value: 148000000, format: 'currency', delta: 9.4, comparison: '4 major jobsites active', sparkline: [122, 128, 134, 139, 144, 148], status: 'positive' },
      { title: 'Cost Performance (CPI)', value: 0.98, format: 'number', delta: -0.02, comparison: '≥ 1.00 is under budget', sparkline: [1.02, 1.01, 1.0, 0.99, 0.98, 0.98], status: 'warning' },
      { title: 'Open Critical RFIs', value: 14, format: 'integer', delta: -5, goodDirection: 'down', comparison: 'down from 19 last week', sparkline: [24, 22, 20, 19, 16, 14], status: 'positive' },
      { title: 'Safety TRIR', value: 0.8, format: 'number', delta: -0.3, goodDirection: 'down', comparison: 'OSHA avg ~2.4', sparkline: [1.3, 1.2, 1.1, 1.0, 0.9, 0.8], status: 'positive' },
    ],
    insight: {
      title: 'Project Executive Review',
      tone: 'warning',
      headline: 'Oakridge School tracks 6% under budget; Harborview MEP steel change order pushed CPI to 0.94',
      summary: 'Clearing the 6 structural RFIs on Downtown Transit Hub prevents crane idle charges ($18K/day).',
      highlights: ['Zero lost-time safety incidents across 412K worker hours.', 'Oakridge School structural phase finished 9 days ahead of baseline.'],
      actions: ['Negotiate lump-sum cap on Harborview MEP ducting change order.', 'Run daily RFI standup with architect until critical count <5.'],
    },
    barTitle: 'Committed vs Budget ($M)',
    barSubtitle: 'Major active commercial projects',
    barFormat: 'currency',
    barItems: [['Harborview Wing', 58], ['Downtown Transit', 46], ['Riverfront Lofts', 28], ['Oakridge School', 16]],
    trendTitle: 'Monthly Draw vs Planned ($M)',
    trendLabels: ['Actual Draw ($M)', 'Planned ($M)'],
    trendFormat: 'currency',
    trendPoints: [['Jul', 14.2, 13.8], ['Aug', 15.6, 15.1], ['Sep', 16.4, 16.0], ['Oct', 17.8, 16.8], ['Nov', 16.9, 17.0], ['Dec', 18.2, 17.4]],
    mixTitle: 'Cost Breakdown',
    mixFormat: 'currency',
    mixItems: [['MEP & Electrical', 49000000], ['Structural Steel', 41000000], ['Concrete & Civil', 34000000], ['Interior Finishes', 24000000]],
    gauge: { title: 'Overall Portfolio % Complete', value: 64.2, target: 62, label: 'Earned Value' },
    tableTitle: 'Active Jobsite Status Ledger',
    columns: [
      { key: 'project', label: 'Project' },
      { key: 'sector', label: 'Sector' },
      { key: 'budget', label: 'Budget', format: 'currency', align: 'right' },
      { key: 'cpi', label: 'CPI', format: 'number', align: 'right' },
      { key: 'rfis', label: 'RFIs', format: 'integer', align: 'right' },
      { key: 'status', label: 'Status', badge: true },
    ],
    rows: [
      { project: 'Harborview Medical Wing', sector: 'Healthcare', budget: 58000000, cpi: 0.94, rfis: 5, status: 'Watch' },
      { project: 'Downtown Transit Hub', sector: 'Civic Transit', budget: 46000000, cpi: 0.99, rfis: 6, status: 'Watch' },
      { project: 'Riverfront Lofts', sector: 'Residential', budget: 28000000, cpi: 1.01, rfis: 2, status: 'Healthy' },
      { project: 'Oakridge School', sector: 'Education', budget: 16000000, cpi: 1.06, rfis: 1, status: 'Optimal' },
    ],
    defaultSortKey: 'budget',
  },
  {
    id: 'pharma_clinical_trials',
    match: /\b(clinical trial|pharma|biotech|onc-|neur-|fda|randomized|protocol deviation|screen fail|enrollment)\b/i,
    title: 'HelixBio — Clinical Trial Operations',
    themeId: 'minimal_light',
    archetype: 'editorial_scorecard',
    tabLabels: ['Trial Enrollment', 'Site Readiness'],
    tabIcons: ['activity', 'table-2'],
    tabPurposes: ['Screening funnel, protocol compliance, and study pace.', 'Global investigator site activation and enrollment speed.'],
    filterField: 'study',
    filterLabel: 'Study',
    filterOptions: ['ONC-204 (Ph II)', 'NEUR-118 (Ph I)', 'CARD-309 (Ph III)'],
    searchLabel: 'Search Sites',
    kpis: [
      { title: 'Enrolled Patients', value: 642, format: 'integer', delta: 14.2, comparison: 'target 720 for lock', sparkline: [480, 512, 548, 581, 614, 642], status: 'positive' },
      { title: 'Screen Fail Rate', value: 28.4, format: 'percent', delta: -3.2, goodDirection: 'down', comparison: 'amended inclusion criteria', sparkline: [35, 33.8, 32.1, 30.8, 29.5, 28.4], status: 'positive' },
      { title: 'Active Sites Ready', value: 44, format: 'integer', delta: 6, comparison: '4 pending EU ethics', sparkline: [32, 34, 36, 39, 41, 44], status: 'positive' },
      { title: 'Protocol Deviations', value: 9, format: 'integer', delta: -2, goodDirection: 'down', comparison: 'major deviations: 0', sparkline: [14, 13, 12, 11, 10, 9], status: 'positive' },
    ],
    insight: {
      title: 'Chief Medical Officer Update',
      tone: 'info',
      headline: 'ONC-204 enrollment reached 94% of target; EU site activation lag threatens CARD-309 lock',
      summary: 'Two US academic centers enrolled 3.1x faster than average. Opening 3 backup sites in Warsaw and Madrid recovers 5 weeks on schedule.',
      highlights: ['Zero unexpected serious adverse events (SAEs) in past 90 days.', 'Inclusion amendment trimmed ONC-204 screen fail rate by 3.2 pts.'],
      actions: ['Escalate ethics approval package for Munich & Milan sites.', 'Share Mayo Clinic pre-screening playbook across EU investigators.'],
    },
    funnelTitle: 'Patient Screening to Randomization Funnel',
    funnelItems: [['Pre-Screened', 1840], ['Consented', 1120], ['Eligible', 896], ['Randomized', 642]],
    barTitle: 'Patients Enrolled by Study',
    barSubtitle: 'Cumulative active cohort',
    barFormat: 'integer',
    barItems: [['CARD-309 (Ph III)', 340], ['ONC-204 (Ph II)', 224], ['NEUR-118 (Ph I)', 78]],
    trendTitle: 'Monthly Randomized vs Plan',
    trendLabels: ['Actual', 'Plan'],
    trendFormat: 'integer',
    trendPoints: [['Jul', 42, 40], ['Aug', 48, 45], ['Sep', 51, 50], ['Oct', 49, 55], ['Nov', 56, 55], ['Dec', 61, 58]],
    mixTitle: 'Enrollment by Region',
    mixFormat: 'integer',
    mixItems: [['North America', 348], ['Europe', 196], ['Asia-Pacific', 98]],
    gauge: { title: 'FDA Database Lock Pace', value: 89.2, target: 90, label: 'Of 720 Target' },
    tableTitle: 'Investigator Site Enrollment Log',
    columns: [
      { key: 'site', label: 'Site' },
      { key: 'study', label: 'Study' },
      { key: 'region', label: 'Region' },
      { key: 'enrolled', label: 'Enrolled', format: 'integer', align: 'right' },
      { key: 'deviations', label: 'Devs', format: 'integer', align: 'right' },
      { key: 'status', label: 'Readiness', badge: true },
    ],
    rows: [
      { site: 'Mayo Clinic Rochester', study: 'ONC-204 (Ph II)', region: 'North America', enrolled: 68, deviations: 1, status: 'Optimal' },
      { site: 'MD Anderson Houston', study: 'CARD-309 (Ph III)', region: 'North America', enrolled: 94, deviations: 2, status: 'Optimal' },
      { site: 'Charité Berlin', study: 'CARD-309 (Ph III)', region: 'Europe', enrolled: 32, deviations: 3, status: 'Watch' },
      { site: 'Tokyo Univ. Hospital', study: 'NEUR-118 (Ph I)', region: 'Asia-Pacific', enrolled: 28, deviations: 0, status: 'Healthy' },
    ],
    defaultSortKey: 'enrolled',
  },
  {
    id: 'gaming_liveops',
    match: /\b(gaming|liveops|arpdau|battle pass|dau|d7 retention|ironfall|guild wars|rpg|player)\b/i,
    title: 'Ironfall — LiveOps & Player Economy',
    themeId: 'obsidian_dark',
    archetype: 'command_center',
    tabLabels: ['Season Telemetry', 'Bundle Economy'],
    tabIcons: ['activity', 'table-2'],
    tabPurposes: ['Retention cohorts, concurrency peaks, and monetization health.', 'In-game store SKUs, attach rates, and currency sinks.'],
    filterField: 'platform',
    filterLabel: 'Platform',
    filterOptions: ['Steam PC', 'PS5', 'Xbox Series', 'Mobile'],
    searchLabel: 'Search Bundles',
    kpis: [
      { title: 'Daily Active Users', value: 284000, format: 'compact', delta: 18.6, comparison: 'Season 4 launch lift', sparkline: [210, 224, 241, 256, 271, 284], status: 'positive' },
      { title: 'D7 Retention', value: 42.4, format: 'percent', delta: 3.1, comparison: 'action RPG benchmark 35%', sparkline: [36.5, 37.8, 39.2, 40.4, 41.5, 42.4], status: 'positive' },
      { title: 'ARPDAU', value: 1.48, format: 'currency', delta: 9.6, comparison: 'cosmetic-only store', sparkline: [1.18, 1.24, 1.30, 1.36, 1.42, 1.48], status: 'positive' },
      { title: 'Battle Pass Attach', value: 26.8, format: 'percent', delta: 4.5, comparison: 'guild missions boosted', sparkline: [19, 20.8, 22.4, 24.1, 25.5, 26.8], status: 'positive' },
    ],
    insight: {
      title: 'LiveOps Producer Brief',
      tone: 'positive',
      headline: 'Guild Wars Arena raised D7 retention +3.1 pts; Battle Pass Tier 12 slows casual progression',
      summary: 'Tuning XP curve on Levels 10–15 keeps Week 2 players engaged without accelerating hard-core currency inflation.',
      highlights: ['Steam PC represents 46% of revenue with $1.74 ARPDAU.', 'Obsidian Knight Pack sold 18,400 units in first 72 hours.'],
      actions: ['Drop Tier 12 XP requirement by 18% in Thursday hotfix.', 'Schedule double-XP Guild Weekend to lift Mobile retention.'],
    },
    barTitle: 'DAU by Platform (K)',
    barSubtitle: 'Peak rolling 7-day average',
    barFormat: 'integer',
    barItems: [['Steam PC', 124], ['PS5', 78], ['Xbox Series', 46], ['Mobile', 36]],
    trendTitle: 'Daily Revenue ($K) vs Active Users (K)',
    trendLabels: ['Revenue ($K)', 'DAU (K)'],
    trendFormat: 'number',
    trendPoints: [['D1', 382, 240], ['D2', 410, 264], ['D3', 448, 281], ['D4', 425, 272], ['D5', 469, 284], ['D6', 492, 296]],
    mixTitle: 'Revenue by Store Category',
    mixFormat: 'currency',
    mixItems: [['Battle Pass', 1640000], ['Armor Cosmetics', 1120000], ['Weapon Skins', 740000], ['Guild Boosts', 380000]],
    gauge: { title: 'Season 4 Revenue Goal', value: 91.6, target: 85, label: 'Of Target' },
    tableTitle: 'In-Game Bundle & Economy Ledger',
    columns: [
      { key: 'bundle', label: 'Bundle / Item' },
      { key: 'platform', label: 'Top Platform' },
      { key: 'units', label: 'Sold', format: 'integer', align: 'right' },
      { key: 'revenue', label: 'Revenue', format: 'currency', align: 'right' },
      { key: 'status', label: 'Signal', badge: true },
    ],
    rows: [
      { bundle: 'Season 4 Battle Pass', platform: 'Steam PC', units: 76100, revenue: 1141500, status: 'Optimal' },
      { bundle: 'Obsidian Knight Pack', platform: 'PS5', units: 18400, revenue: 460000, status: 'Optimal' },
      { bundle: 'CyberKatana Skin', platform: 'Steam PC', units: 24200, revenue: 290400, status: 'Healthy' },
      { bundle: 'Guild Banner Kit', platform: 'Mobile', units: 8900, revenue: 62300, status: 'Watch' },
    ],
    defaultSortKey: 'revenue',
  },
  {
    id: 'legal_clm',
    match: /\b(legal|clm|msa|dpa|nda|redline|general counsel|outside counsel|contract cycle|auto-renewal)\b/i,
    title: 'Legal Ops — Contracts & Spend Control',
    themeId: 'executive_slate',
    archetype: 'financial_ledger',
    tabLabels: ['Counsel & Cycle Time', 'Active Matters'],
    tabIcons: ['bar-chart-3', 'table-2'],
    tabPurposes: ['MSA turnaround, redline friction, and outside counsel spend.', 'Open contracts, renewals, and matter budgets.'],
    filterField: 'type',
    filterLabel: 'Agreement',
    filterOptions: ['Enterprise MSA', 'DPA', 'NDA', 'Vendor SOW'],
    searchLabel: 'Search Matters',
    kpis: [
      { title: 'Median MSA Cycle', value: 7.4, format: 'number', unit: 'days', delta: -1.8, goodDirection: 'down', comparison: 'target ≤ 6.0 bus. days', sparkline: [11.2, 10.4, 9.5, 8.9, 8.1, 7.4], status: 'positive' },
      { title: 'Open Redlines', value: 23, format: 'integer', delta: -4, goodDirection: 'down', comparison: 'Liability cap top clause', sparkline: [32, 30, 28, 26, 25, 23], status: 'positive' },
      { title: 'Outside Counsel Spend', value: 184000, format: 'currency', delta: -8.6, goodDirection: 'down', comparison: 'under $210K Q4 cap', sparkline: [228, 219, 212, 204, 194, 184], status: 'positive' },
      { title: 'Auto-Renewals (90d)', value: 11, format: 'integer', delta: 2, goodDirection: 'down', comparison: '3 exceed $100K ACV', sparkline: [7, 8, 9, 8, 10, 11], status: 'warning' },
    ],
    insight: {
      title: 'General Counsel Ops Summary',
      tone: 'info',
      headline: 'Pre-approved GDPR DPA fallback shaved 2.4 days off EMEA Enterprise deals',
      summary: 'Moving standard NDAs onto self-serve clickwrap freed 18 attorney hours/month to accelerate Q4 Enterprise MSA closings.',
      highlights: ['Cooley LLP IP filing ran 9% under retainer forecast.', 'Limitation-of-liability clause appears in 61% of active redlines.'],
      actions: ['Approve 2x fee-cap fallback language for Fortune 1000 paper.', 'Audit 3 auto-renewing software MSAs >$100K before notice window.'],
    },
    barTitle: 'Cycle Time by Agreement (days)',
    barSubtitle: 'Request to fully executed',
    barFormat: 'number',
    barItems: [['Enterprise MSA', 7.4], ['Vendor SOW', 5.2], ['DPA', 3.8], ['NDA', 0.9]],
    trendTitle: 'Outside Counsel Spend vs Budget ($K)',
    trendLabels: ['Actual ($K)', 'Budget ($K)'],
    trendFormat: 'currency',
    trendPoints: [['Jul', 34, 35], ['Aug', 31, 35], ['Sep', 29, 35], ['Oct', 32, 35], ['Nov', 30, 35], ['Dec', 28, 35]],
    mixTitle: 'Spend by Firm',
    mixFormat: 'currency',
    mixItems: [['Cooley LLP', 84000], ['Latham & Watkins', 52000], ['Orrick Employment', 31000], ['Local EU Counsel', 17000]],
    gauge: { title: 'Contracts Inside SLA', value: 84.5, target: 90, label: 'On Time' },
    tableTitle: 'Active Contract & Renewal Queue',
    columns: [
      { key: 'counterparty', label: 'Counterparty' },
      { key: 'type', label: 'Agreement' },
      { key: 'acv', label: 'Value', format: 'currency', align: 'right' },
      { key: 'days', label: 'Age (d)', format: 'number', align: 'right' },
      { key: 'status', label: 'Stage', badge: true },
    ],
    rows: [
      { counterparty: 'Vanguard Financial', type: 'Enterprise MSA', acv: 420000, days: 9.2, status: 'Watch' },
      { counterparty: 'Northwind Bio', type: 'DPA', acv: 185000, days: 3.1, status: 'Healthy' },
      { counterparty: 'Kestrel Robotics', type: 'Enterprise MSA', acv: 290000, days: 5.4, status: 'Optimal' },
      { counterparty: 'Snowflake Renewal', type: 'Vendor SOW', acv: 480000, days: 6.0, status: 'Watch' },
    ],
    defaultSortKey: 'acv',
  },
  {
    id: 'agriculture_precision',
    match: /\b(agriculture|farm|farming|almond|corn|orchard|soil moisture|irrigation|yield\/acre|agronomy)\b/i,
    title: 'GreenValley Co-op — Agronomy & Yield',
    themeId: 'warm_editorial',
    archetype: 'regional_atlas',
    tabLabels: ['Field Atlas', 'Block Ledger'],
    tabIcons: ['globe', 'table-2'],
    tabPurposes: ['Regional yield, irrigation efficiency, and moisture sensors.', 'Block-level agronomy input costs and harvest forecast.'],
    filterField: 'crop',
    filterLabel: 'Crop',
    filterOptions: ['Almonds', 'Corn', 'Apples', 'Soybeans'],
    searchLabel: 'Search Blocks',
    kpis: [
      { title: 'Projected Yield Index', value: 108.4, format: 'number', delta: 6.2, comparison: 'vs 5-yr baseline = 100', sparkline: [99, 101, 103, 105, 106.8, 108.4], status: 'positive' },
      { title: 'Water Efficiency', value: 91.2, format: 'percent', delta: 4.8, comparison: 'drip scheduling active', sparkline: [84, 85.8, 87.2, 88.9, 90.1, 91.2], status: 'positive' },
      { title: 'Avg Soil Moisture', value: 34.6, format: 'percent', delta: -1.4, goodDirection: 'up', comparison: 'optimal band 32–42%', sparkline: [39, 38, 37.2, 36.1, 35.4, 34.6], status: 'neutral' },
      { title: 'Input Cost / Acre', value: 642, format: 'currency', delta: -5.2, goodDirection: 'down', comparison: 'variable-rate fert.', sparkline: [704, 691, 678, 665, 653, 642], status: 'positive' },
    ],
    insight: {
      title: 'Agronomy Advisor Note',
      tone: 'warning',
      headline: 'Fresno Almond Block moisture dipped to 31.2% ahead of heatwave; Iowa Corn tracks +11% yield',
      summary: 'Shifting Fresno Block 4B to nocturnal drip saves 14% evaporation loss while protecting nut fill during peak heat.',
      highlights: ['Yakima Apple Orchard cut fungicide spray passes by 18% via spore traps.', 'Variable-rate nitrogen saved $38/acre on Iowa Corn North.'],
      actions: ['Trigger +20% nocturnal drip cycle on Fresno Almond Block 4B.', 'Schedule leaf-tissue potassium sample on Yakima Gala rows.'],
    },
    geo: {
      title: 'Managed Acreage Yield Index by State',
      scope: 'us',
      format: 'number',
      regions: [['California', 106], ['Iowa', 114], ['Washington', 109], ['Arkansas', 101], ['Nebraska', 107]],
    },
    barTitle: 'Projected Yield Index by Block',
    barSubtitle: '100 = 5-year historical average',
    barFormat: 'number',
    barItems: [['Iowa Corn North', 114], ['Yakima Apple Orchard', 109], ['Fresno Almond Block', 106], ['Delta Soybeans', 101]],
    trendTitle: 'Moisture % vs ET Demand',
    trendLabels: ['Soil Moisture %', 'Optimal Min %'],
    trendFormat: 'percent',
    trendPoints: [['W1', 39, 32], ['W2', 38, 32], ['W3', 36.8, 32], ['W4', 35.9, 32], ['W5', 34.8, 32], ['W6', 34.6, 32]],
    mixTitle: 'Input Spend Breakdown',
    mixFormat: 'currency',
    mixItems: [['Fertilizer & Nutrients', 284000], ['Water & Pumping', 192000], ['Crop Protection', 148000], ['Seed & Stock', 112000]],
    gauge: { title: 'Water Conservation Goal', value: 91.2, target: 90, label: 'Target Met' },
    tableTitle: 'Field Block Agronomy Log',
    columns: [
      { key: 'block', label: 'Block' },
      { key: 'crop', label: 'Crop' },
      { key: 'acres', label: 'Acres', format: 'integer', align: 'right' },
      { key: 'moisture', label: 'Moisture', format: 'percent', align: 'right' },
      { key: 'yield_idx', label: 'Yield Idx', format: 'number', align: 'right' },
      { key: 'status', label: 'Alert', badge: true },
    ],
    rows: [
      { block: 'Iowa Corn North', crop: 'Corn', acres: 1420, moisture: 38.2, yield_idx: 114.2, status: 'Optimal' },
      { block: 'Yakima Apple Orchard', crop: 'Apples', acres: 640, moisture: 36.4, yield_idx: 109.1, status: 'Optimal' },
      { block: 'Fresno Almond Block', crop: 'Almonds', acres: 920, moisture: 31.2, yield_idx: 106.0, status: 'Watch' },
      { block: 'Delta Soybeans', crop: 'Soybeans', acres: 1180, moisture: 33.8, yield_idx: 101.4, status: 'Healthy' },
    ],
    defaultSortKey: 'acres',
  },
  {
    id: 'insurance_underwriting',
    match: /\b(insurance|underwriting|loss ratio|combined ratio|premium|actuar|claim cycle|homeowners coastal|p&c)\b/i,
    title: 'HarborShield — Underwriting & Claims',
    themeId: 'executive_slate',
    archetype: 'financial_ledger',
    tabLabels: ['Loss & Combined Ratio', 'Line of Business'],
    tabIcons: ['bar-chart-3', 'table-2'],
    tabPurposes: ['Written premium, underwriting margin, and claim velocity.', 'Performance by specialty P&C product line.'],
    filterField: 'line',
    filterLabel: 'Line',
    filterOptions: ['Commercial Auto', 'Cyber Liability', 'Homeowners Coastal', 'Workers Comp'],
    searchLabel: 'Search Lines',
    kpis: [
      { title: 'Combined Ratio', value: 94.8, format: 'percent', delta: -2.4, goodDirection: 'down', comparison: 'profitable < 100%', sparkline: [99.4, 98.2, 97.4, 96.5, 95.6, 94.8], status: 'positive' },
      { title: 'Loss Ratio', value: 61.2, format: 'percent', delta: -1.8, goodDirection: 'down', comparison: 'storm reserve steady', sparkline: [65.1, 64.2, 63.4, 62.6, 61.9, 61.2], status: 'positive' },
      { title: 'Written Premium', value: 42600000, format: 'currency', delta: 12.1, comparison: 'YTD gross written', sparkline: [34, 35.8, 37.6, 39.2, 41.0, 42.6], status: 'positive' },
      { title: 'Avg Claim Cycle', value: 14.2, format: 'number', unit: 'days', delta: -3.1, goodDirection: 'down', comparison: 'photo AI triage live', sparkline: [19.4, 18.2, 17.1, 16.0, 15.1, 14.2], status: 'positive' },
    ],
    insight: {
      title: 'Chief Underwriting Officer Note',
      tone: 'warning',
      headline: 'Combined ratio hit 94.8% (+2.4 pt gain), offset by 104.2% loss drag in Homeowners Coastal',
      summary: 'Tightening wind-deductible tiers and +9% renewal rate filings restore Homeowners Coastal below 97% by Q3.',
      highlights: ['Cyber Liability posted lowest combined ratio at 82.6%.', 'Photo-AI FNOL triage shaved 3.1 days off Commercial Auto claims.'],
      actions: ['Apply +9% rate increase on Tier-1 coastal wind renewals.', 'Expand Cyber Liability broker incentives in Midwest SMB.'],
    },
    barTitle: 'Combined Ratio % by Line',
    barSubtitle: 'Below 100% = underwriting profit',
    barFormat: 'percent',
    barItems: [['Homeowners Coastal', 104.2], ['Commercial Auto', 94.8], ['Workers Comp', 91.2], ['Cyber Liability', 82.6]],
    trendTitle: 'Written Premium vs Incurred Loss ($M)',
    trendLabels: ['Premium ($M)', 'Losses ($M)'],
    trendFormat: 'currency',
    trendPoints: [['Q1', 9.4, 5.9], ['Q2', 10.2, 6.4], ['Q3', 11.1, 6.8], ['Q4', 11.9, 7.0]],
    mixTitle: 'Premium by Product Line',
    mixFormat: 'currency',
    mixItems: [['Commercial Auto', 16200000], ['Workers Comp', 10800000], ['Homeowners Coastal', 8900000], ['Cyber Liability', 6700000]],
    gauge: { title: 'Target Combined Ratio Pace', value: 94.8, target: 96, label: 'Target < 96%' },
    tableTitle: 'Line of Business Actuarial Ledger',
    columns: [
      { key: 'line', label: 'Line of Business' },
      { key: 'premium', label: 'Premium', format: 'currency', align: 'right' },
      { key: 'loss_ratio', label: 'Loss %', format: 'percent', align: 'right' },
      { key: 'combined', label: 'Combined %', format: 'percent', align: 'right' },
      { key: 'status', label: 'Margin', badge: true },
    ],
    rows: [
      { line: 'Cyber Liability', premium: 6700000, loss_ratio: 48.2, combined: 82.6, status: 'Optimal' },
      { line: 'Workers Comp', premium: 10800000, loss_ratio: 58.4, combined: 91.2, status: 'Healthy' },
      { line: 'Commercial Auto', premium: 16200000, loss_ratio: 62.1, combined: 94.8, status: 'Healthy' },
      { line: 'Homeowners Coastal', premium: 8900000, loss_ratio: 74.6, combined: 104.2, status: 'At Risk' },
    ],
    defaultSortKey: 'combined',
  },
  {
    id: 'podcast_creator',
    match: /\b(podcast|creator|downloads|sponsor cpm|founders unfiltered|deep tech weekly|spotify|apple podcasts|newsletter opt-in)\b/i,
    title: 'Signal Network — Podcast & Creator Growth',
    themeId: 'minimal_light',
    archetype: 'conversion_lab',
    tabLabels: ['Audience Funnel', 'Show Roster'],
    tabIcons: ['bar-chart-3', 'table-2'],
    tabPurposes: ['Listener conversion to newsletter, sponsor CPM, and show reach.', 'Episode completion and ad yield by show.'],
    filterField: 'platform',
    filterLabel: 'Platform',
    filterOptions: ['Spotify', 'Apple Podcasts', 'YouTube'],
    searchLabel: 'Search Shows',
    kpis: [
      { title: 'Monthly Downloads', value: 642000, format: 'compact', delta: 21.4, comparison: 'across 3 flagship shows', sparkline: [460, 495, 532, 568, 608, 642], status: 'positive' },
      { title: 'Episode Completion', value: 76.8, format: 'percent', delta: 3.4, comparison: 'avg listen 38 / 49 min', sparkline: [70, 71.5, 73, 74.2, 75.6, 76.8], status: 'positive' },
      { title: 'Avg Sponsor CPM', value: 38.5, format: 'currency', delta: 10.0, comparison: 'B2B founder audience', sparkline: [32, 33.5, 34.8, 36.2, 37.4, 38.5], status: 'positive' },
      { title: 'Newsletter Opt-Ins', value: 14200, format: 'compact', delta: 18.2, comparison: 'past 30 days net new', sparkline: [9.4, 10.2, 11.1, 12.2, 13.3, 14.2], status: 'positive' },
    ],
    insight: {
      title: 'Partnerships & Growth Takeaway',
      tone: 'positive',
      headline: 'Founders Unfiltered drives 52% of sponsor revenue with 81% completion & $44 CPM',
      summary: 'YouTube video chapters lifted mid-roll ad recall; bundling all 3 shows adds 19% ACV per annual sponsor.',
      highlights: ['Deep Tech Weekly grew YouTube subscribers +34% MoM.', 'Pinned show-note links drive 3.8% newsletter opt-in rate.'],
      actions: ['Pitch Q2 3-show bundle to dev-tool & fintech sponsors at $42 CPM.', 'Test 60-second teaser clips on LinkedIn for Design Systems Live.'],
    },
    funnelTitle: 'Impression to Sponsor Lead Funnel',
    funnelItems: [['Feed Impressions', 1940000], ['Episode Plays', 642000], ['Completed 75%+', 493000], ['Link Clicks', 48200], ['Newsletter Opt-In', 14200]],
    barTitle: 'Downloads by Show (K)',
    barSubtitle: 'Trailing 30 days',
    barFormat: 'integer',
    barItems: [['Founders Unfiltered', 312], ['Deep Tech Weekly', 214], ['Design Systems Live', 116]],
    trendTitle: 'Audio vs YouTube Video Views (K)',
    trendLabels: ['Audio (K)', 'YouTube (K)'],
    trendFormat: 'integer',
    trendPoints: [['Jul', 310, 148], ['Aug', 332, 174], ['Sep', 356, 201], ['Oct', 378, 226], ['Nov', 394, 258], ['Dec', 418, 286]],
    mixTitle: 'Sponsor Revenue by Vertical',
    mixFormat: 'currency',
    mixItems: [['DevTools', 94000], ['Fintech / SaaS', 78000], ['AI Platforms', 64000], ['Design Tools', 32000]],
    gauge: { title: 'Q1 Ad Inventory Sold', value: 86.0, target: 85, label: 'Booked' },
    tableTitle: 'Show Performance & Yield Table',
    columns: [
      { key: 'show', label: 'Show' },
      { key: 'platform', label: 'Top Platform' },
      { key: 'downloads', label: 'Downloads', format: 'integer', align: 'right' },
      { key: 'completion', label: 'Completion', format: 'percent', align: 'right' },
      { key: 'cpm', label: 'CPM', format: 'currency', align: 'right' },
      { key: 'status', label: 'Demand', badge: true },
    ],
    rows: [
      { show: 'Founders Unfiltered', platform: 'Spotify', downloads: 312000, completion: 81.2, cpm: 44.0, status: 'Optimal' },
      { show: 'Deep Tech Weekly', platform: 'YouTube', downloads: 214000, completion: 74.8, cpm: 36.5, status: 'Optimal' },
      { show: 'Design Systems Live', platform: 'Apple Podcasts', downloads: 116000, completion: 69.4, cpm: 29.0, status: 'Healthy' },
    ],
    defaultSortKey: 'downloads',
  },
  {
    id: 'smart_city_transit',
    match: /\b(transit|rapid bus|light rail|ferry|ev charger|headway|ridership|municipal|smart city|midtown ev)\b/i,
    title: 'MetroLink — Transit & EV Charging Grid',
    themeId: 'modern_ocean',
    archetype: 'regional_atlas',
    tabLabels: ['Mobility Map', 'Corridor Log'],
    tabIcons: ['globe', 'table-2'],
    tabPurposes: ['Ridership, EV charger uptime, and carbon saved across corridors.', 'Route headway adherence and depot repair alerts.'],
    filterField: 'mode',
    filterLabel: 'Mode',
    filterOptions: ['Rapid Bus', 'Light Rail', 'Harbor Ferry', 'EV Hub'],
    searchLabel: 'Search Routes',
    kpis: [
      { title: 'Daily Ridership', value: 184200, format: 'compact', delta: 9.8, comparison: 'weekday avg across 4 modes', sparkline: [158, 162, 168, 173, 179, 184.2], status: 'positive' },
      { title: 'EV Charger Uptime', value: 94.6, format: 'percent', delta: 3.2, comparison: 'target 96.5% SLA', sparkline: [89, 90.4, 91.8, 92.9, 93.8, 94.6], status: 'warning' },
      { title: 'On-Time Headway', value: 89.4, format: 'percent', delta: 2.1, comparison: 'signal priority added', sparkline: [84, 85.4, 86.6, 87.5, 88.6, 89.4], status: 'positive' },
      { title: 'CO2 Saved (t/mo)', value: 3420, format: 'integer', unit: 't', delta: 12.6, comparison: 'electrified fleet gain', sparkline: [2840, 2960, 3080, 3190, 3310, 3420], status: 'positive' },
    ],
    insight: {
      title: 'Transit Director Briefing',
      tone: 'positive',
      headline: 'Light Rail hit 95% on-time headway; Midtown EV Hub needs 2 DC fast-charger replacements',
      summary: 'Dedicated bus-lane signal priority lifted Downtown Rapid Bus peak speed by 14% and drove +11% commuter ridership.',
      highlights: ['Harbor Ferry achieved 98.1% reliability during commuter peaks.', 'Overnight depot charging cut electricity costs 19%.'],
      actions: ['Dispatch crew to Midtown EV Chargers #07 and #11 within 24h.', 'Add 3 articulated electric buses on Eastside Rapid Bus peak wave.'],
    },
    geo: {
      title: 'EV Hub & Transit Utilization by State',
      scope: 'us',
      format: 'compact',
      regions: [['Washington', 84200], ['Oregon', 46800], ['California', 32100], ['Colorado', 21100]],
    },
    barTitle: 'Daily Riders by Corridor (K)',
    barSubtitle: 'Average weekday boardings',
    barFormat: 'integer',
    barItems: [['Metro Light Rail', 94], ['Downtown Rapid Bus', 62], ['Harbor Ferry', 18], ['Crosstown Shuttle', 10]],
    trendTitle: 'Monthly Ridership (M) vs Emissions Saved (K t)',
    trendLabels: ['Riders (M)', 'CO2 Saved (K t)'],
    trendFormat: 'number',
    trendPoints: [['Jul', 4.8, 2.9], ['Aug', 5.0, 3.0], ['Sep', 5.2, 3.1], ['Oct', 5.3, 3.2], ['Nov', 5.4, 3.3], ['Dec', 5.6, 3.4]],
    mixTitle: 'Share by Mode',
    mixFormat: 'compact',
    mixItems: [['Light Rail', 94000], ['Rapid Bus', 62000], ['Harbor Ferry', 18200], ['Shuttle', 10000]],
    gauge: { title: 'Fleet Electrification Goal', value: 78.4, target: 80, label: 'Zero-Emission' },
    tableTitle: 'Corridor & EV Hub Status',
    columns: [
      { key: 'corridor', label: 'Corridor / Hub' },
      { key: 'mode', label: 'Mode' },
      { key: 'riders', label: 'Daily Use', format: 'integer', align: 'right' },
      { key: 'uptime', label: 'Adherence / Up %', format: 'percent', align: 'right' },
      { key: 'status', label: 'Status', badge: true },
    ],
    rows: [
      { corridor: 'Metro Light Rail', mode: 'Light Rail', riders: 94000, uptime: 95.1, status: 'Optimal' },
      { corridor: 'Downtown Rapid Bus', mode: 'Rapid Bus', riders: 62000, uptime: 88.4, status: 'Healthy' },
      { corridor: 'Harbor Ferry', mode: 'Harbor Ferry', riders: 18200, uptime: 98.1, status: 'Optimal' },
      { corridor: 'Midtown EV Hub', mode: 'EV Hub', riders: 1420, uptime: 86.2, status: 'Watch' },
    ],
    defaultSortKey: 'riders',
  },
];

function compileExtraBlueprint(
  seed: ExtraSeed,
  brief: DashboardBrief,
  profile?: DatasetProfile
): DomainBlueprintResult {
  const prefix = seed.id.slice(0, 4);
  const tab1Id = `tab_${prefix}_main`;
  const tab2Id = `tab_${prefix}_detail`;
  const widgets: Record<string, WidgetSpec> = {};
  const tab1Widgets: DashboardPlan['tabs'][number]['widgets'] = [];
  const tab1Layout: GridItem[] = [];

  const kpiIds = seed.kpis.map((k, idx) => {
    const id = `${prefix}_kpi_${idx + 1}`;
    const kpiTitle = brief.keyMetrics[idx] || k.title;
    widgets[id] = {
      id,
      type: 'kpi_card',
      title: kpiTitle,
      subtitle: k.comparison ? `${kpiTitle} (${k.comparison})` : `${seed.title} headline metric`,
      value: k.value,
      format: k.format,
      unit: k.unit,
      delta: k.delta,
      deltaDirection: k.delta >= 0 ? 'up' : 'down',
      goodDirection: k.goodDirection ?? 'up',
      comparisonLabel: k.comparison,
      sparkline: k.sparkline,
      status: k.status ?? 'positive',
    };
    return id;
  });

  const insightId = `${prefix}_insight`;
  widgets[insightId] = {
    id: insightId,
    type: 'insight_card',
    title: seed.insight.title,
    subtitle: seed.insight.headline,
    tone: seed.insight.tone,
    headline: seed.insight.headline,
    summary: brief.outcome?.trim()
      ? `Focused on "${brief.outcome.trim()}": ${seed.insight.summary}`
      : seed.insight.summary,
    highlights: seed.insight.highlights,
    recommendedActions: seed.insight.actions,
  };

  const barId = `${prefix}_bar`;
  widgets[barId] = {
    id: barId,
    type: 'horizontal_bar',
    title: seed.barTitle,
    subtitle: seed.barSubtitle,
    xKey: 'label',
    series: [{ key: 'value', label: seed.barTitle }],
    format: seed.barFormat,
    inlineData: seed.barItems.map(([label, value]) => ({ label, value })),
  };

  const trendId = `${prefix}_trend`;
  widgets[trendId] = {
    id: trendId,
    type: 'area',
    title: seed.trendTitle,
    subtitle: `${seed.trendLabels[0]} vs ${seed.trendLabels[1]} across ${seed.trendPoints.length} periods`,
    xKey: 'period',
    series: [
      { key: 'a', label: seed.trendLabels[0], type: 'area' },
      { key: 'b', label: seed.trendLabels[1], type: 'line' },
    ],
    smooth: true,
    showLegend: true,
    format: seed.trendFormat,
    inlineData: seed.trendPoints.map(([period, a, b]) => ({ period, a, b })),
  };

  const mixId = `${prefix}_mix`;
  widgets[mixId] = {
    id: mixId,
    type: 'donut',
    title: seed.mixTitle,
    subtitle: `Share across ${seed.mixItems.slice(0, 3).map(([n]) => n).join(', ')}${seed.mixItems.length > 3 ? ` +${seed.mixItems.length - 3} more` : ''}`,
    nameKey: 'name',
    valueKey: 'value',
    format: seed.mixFormat,
    showLegend: true,
    inlineData: seed.mixItems.map(([name, value]) => ({ name, value })),
  };

  const gaugeId = `${prefix}_gauge`;
  widgets[gaugeId] = {
    id: gaugeId,
    type: 'gauge',
    title: seed.gauge.title,
    subtitle: `${seed.gauge.label} — pacing against ${seed.gauge.target}% target`,
    value: seed.gauge.value,
    min: 0,
    max: 100,
    target: seed.gauge.target,
    label: seed.gauge.label,
    format: 'percent',
  };

  const pushTab1 = (id: string, x: number, y: number, w: number, h: number) => {
    const spec = widgets[id];
    tab1Widgets.push({
      id,
      title: spec.title,
      type: spec.type,
      sizeHint: w >= 7 ? 'lg' : w <= 4 ? 'sm' : 'md',
      rationale: spec.subtitle?.trim() || `${spec.title} for ${seed.title}`,
    });
    tab1Layout.push({ i: id, x, y, w, h });
  };

  // Distinct hero geometries per archetype
  if (seed.archetype === 'regional_atlas' && seed.geo) {
    const geoId = `${prefix}_geo`;
    widgets[geoId] = {
      id: geoId,
      type: 'geo_map',
      title: seed.geo.title,
      subtitle: `${seed.geo.scope === 'us' ? 'State-level' : 'Regional'} distribution across ${seed.geo.regions.length} tracked markets`,
      mapScope: seed.geo.scope,
      mode: 'choropleth',
      format: seed.geo.format,
      regions: seed.geo.regions.map(([name, value]) => ({ name, value })),
    };
    pushTab1(geoId, 0, 0, 8, 6);
    pushTab1(barId, 8, 0, 4, 6);
    kpiIds.forEach((id, i) => pushTab1(id, i * 3, 6, 3, 3));
    pushTab1(insightId, 0, 9, 12, 4);
  } else if (seed.archetype === 'conversion_lab' && seed.funnelItems) {
    const funnelId = `${prefix}_funnel`;
    widgets[funnelId] = {
      id: funnelId,
      type: 'funnel',
      title: seed.funnelTitle || 'Conversion Funnel',
      subtitle: `${seed.funnelItems.length}-stage progression from ${seed.funnelItems[0][0]} to ${seed.funnelItems[seed.funnelItems.length - 1][0]}`,
      nameKey: 'stage',
      valueKey: 'count',
      format: 'compact',
      inlineData: seed.funnelItems.map(([stage, count]) => ({ stage, count })),
    };
    pushTab1(funnelId, 0, 0, 5, 6);
    pushTab1(trendId, 5, 0, 7, 6);
    kpiIds.forEach((id, i) => pushTab1(id, i * 3, 6, 3, 3));
    pushTab1(insightId, 0, 9, 7, 4);
    pushTab1(barId, 7, 9, 5, 4);
  } else if (seed.archetype === 'financial_ledger') {
    pushTab1(kpiIds[0], 0, 0, 3, 3);
    pushTab1(kpiIds[1], 3, 0, 3, 3);
    pushTab1(kpiIds[2], 0, 3, 3, 3);
    pushTab1(kpiIds[3], 3, 3, 3, 3);
    pushTab1(trendId, 6, 0, 6, 6);
    pushTab1(mixId, 0, 6, 4, 5);
    pushTab1(gaugeId, 4, 6, 4, 5);
    pushTab1(insightId, 8, 6, 4, 5);
  } else if (seed.archetype === 'editorial_scorecard') {
    pushTab1(insightId, 0, 0, 7, 5);
    pushTab1(gaugeId, 7, 0, 5, 5);
    kpiIds.forEach((id, i) => pushTab1(id, i * 3, 5, 3, 3));
    pushTab1(barId, 0, 8, 5, 5);
    pushTab1(trendId, 5, 8, 7, 5);
  } else {
    // command_center & executive_briefing
    kpiIds.forEach((id, i) => pushTab1(id, i * 3, 0, 3, 3));
    pushTab1(trendId, 0, 3, 8, 5);
    pushTab1(mixId, 8, 3, 4, 5);
    pushTab1(insightId, 0, 8, 6, 4);
    pushTab1(barId, 6, 8, 6, 4);
  }

  const tableId = `${prefix}_table`;
  widgets[tableId] = {
    id: tableId,
    type: 'data_table',
    title: seed.tableTitle,
    subtitle: `Sortable ledger covering ${seed.columns.slice(0, 4).map((c) => c.label).join(', ')} (${seed.rows.length} rows)`,
    datasetKey: 'records',
    columns: seed.columns.map((c) => ({ ...c, sortable: true })),
    pageSize: 8,
    searchable: true,
    defaultSortKey: seed.defaultSortKey,
    defaultSortDir: 'desc',
  };

  const tab2Widgets: DashboardPlan['tabs'][number]['widgets'] = [
    { id: mixId, title: widgets[mixId].title, type: 'donut', sizeHint: 'md', rationale: widgets[mixId].subtitle || seed.mixTitle },
    { id: gaugeId, title: widgets[gaugeId].title, type: 'gauge', sizeHint: 'md', rationale: widgets[gaugeId].subtitle || seed.gauge.title },
    { id: tableId, title: seed.tableTitle, type: 'data_table', sizeHint: 'full', rationale: widgets[tableId].subtitle || seed.tableTitle },
  ];
  const tab2Layout: GridItem[] = [
    { i: mixId, x: 0, y: 0, w: 6, h: 5 },
    { i: gaugeId, x: 6, y: 0, w: 6, h: 5 },
    { i: tableId, x: 0, y: 5, w: 12, h: 6 },
  ];

  // Avoid duplicate widget IDs across tabs if already placed on Tab 1
  const placedOnTab1 = new Set(tab1Layout.map((l) => l.i));
  const finalTab2Widgets = tab2Widgets.filter((w) => !placedOnTab1.has(w.id));
  const finalTab2Layout = tab2Layout.filter((l) => !placedOnTab1.has(l.i));
  if (finalTab2Widgets.length === 1) {
    finalTab2Layout[0] = { i: tableId, x: 0, y: 0, w: 12, h: 7 };
  }

  const themeId = brief.preferredTheme === 'auto' ? seed.themeId : brief.preferredTheme;
  return {
    title: seed.title,
    themeId,
    themeRationale:
      brief.preferredTheme === 'auto'
        ? `${THEMES[seed.themeId].name} matches ${seed.title}'s tone and reading density.`
        : `Using your selected ${THEMES[brief.preferredTheme].name} theme.`,
    archetype: seed.archetype,
    archetypeRationale: LAYOUT_ARCHETYPES[seed.archetype].tagline,
    filters: [
      { id: `flt_${prefix}_cat`, label: seed.filterLabel, type: 'select', field: seed.filterField, options: seed.filterOptions },
      { id: `flt_${prefix}_search`, label: seed.searchLabel, type: 'search', field: '__search__' },
    ],
    tabs: [
      { id: tab1Id, label: seed.tabLabels[0], icon: seed.tabIcons[0], purpose: seed.tabPurposes[0], widgets: tab1Widgets },
      { id: tab2Id, label: seed.tabLabels[1], icon: seed.tabIcons[1], purpose: seed.tabPurposes[1], widgets: finalTab2Widgets },
    ],
    widgets,
    layouts: {
      [tab1Id]: tab1Layout,
      [tab2Id]: finalTab2Layout,
    },
    datasets: {
      records: profile?.sampleRows.slice(0, 200) || seed.rows,
    },
  };
}

export function matchExtraDemoBlueprint(
  brief: DashboardBrief,
  profile?: DatasetProfile
): DomainBlueprintResult | null {
  const text = `${brief.context} ${brief.intent} ${brief.outcome ?? ''} ${brief.purpose}`.toLowerCase();
  const hit = EXTRA_SEEDS.find((s) => s.match.test(text));
  if (!hit) return null;
  return compileExtraBlueprint(hit, brief, profile);
}

export const EXTRA_DEMO_COUNT = EXTRA_SEEDS.length;
