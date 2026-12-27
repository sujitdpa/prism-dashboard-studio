import crypto from 'node:crypto';
import {
  ARCHETYPE_LIST,
  getTremorBlockMeta,
  LAYOUT_ARCHETYPES,
  organizeDashboardTab,
  resolveTremorBlockId,
  THEME_LIST,
  THEMES,
  WIDGET_REGISTRY,
  type DashboardBrief,
  type DashboardPlan,
  type DashboardSpec,
  type DashboardTab,
  type DatasetProfile,
  type GlobalFilter,
  type GridItem,
  type LayoutArchetype,
  type RefineResponse,
  type ThemeId,
  type WidgetSpec,
  type WidgetType,
} from '../../../shared/src/index.js';
import { sanitizeDashboardSpec } from './validator.js';
import { matchExtraDemoBlueprint } from './extraDemoBlueprints.js';
import { attachIndustryGraphic } from './industryGraphics.js';
import {
  collapsePlanToSingleView,
  materializeSupplementalTab,
} from './tenViewsExpander.js';

type DomainKey =
  | 'healthcare'
  | 'hr'
  | 'realestate'
  | 'finance'
  | 'hospitality'
  | 'ecommerce'
  | 'ops'
  | 'saas';

function detectDomain(brief: DashboardBrief): DomainKey {
  const text = `${brief.context} ${brief.intent} ${brief.outcome ?? ''} ${brief.purpose}`.toLowerCase();
  if (/\b(clinic|hospital|patient|healthcare|health|medical|doctor|nurse|ward|triage|hcahps|readmission|appointment)\b/.test(text))
    return 'healthcare';
  if (/\b(saas|arr|mrr|nrr|net revenue retention|logo churn|annual recurring revenue)\b/.test(text))
    return 'saas';
  if (/\b(hr|recruiting|recruit|talent|headcount|attrition|employee|candidate|interview|people ops|payroll|requisition)\b/.test(text))
    return 'hr';
  if (/\b(restaurant|cafe|coffee|hotel|hospitality|menu|kitchen|dining|food cost|brunch|chef|table turn|bistro)\b/.test(text))
    return 'hospitality';
  if (/\b(real estate|property|lease|tenant|rent|noi|cap rate|multifamily|apartment|housing|mortgage)\b/.test(text))
    return 'realestate';
  if (/\b(sre|infra|infrastructure|incident|sla|latency|uptime|warehouse|fleet|telemetry|devops|error budget|slo)\b/.test(text))
    return 'ops';
  if (/\b(finance|financial|treasury|cashflow|cash flow|p&l|expense|burn|ebitda|accounting|cfo|runway|ledger)\b/.test(text))
    return 'finance';
  if (/\b(e-commerce|ecommerce|shop|store|retail|orders|aov|cart|sku|shopify|roas|merchandising|d2c)\b/.test(text))
    return 'ecommerce';
  return 'saas';
}

function pickTheme(brief: DashboardBrief, domain: DomainKey): { themeId: ThemeId; rationale: string } {
  if (brief.preferredTheme !== 'auto') {
    return {
      themeId: brief.preferredTheme,
      rationale: `Using your selected ${THEMES[brief.preferredTheme].name} theme.`,
    };
  }
  const map: Record<DomainKey, { themeId: ThemeId; rationale: string }> = {
    ops: {
      themeId: 'obsidian_dark',
      rationale: 'Obsidian Dark sharpens contrast for incident severity, error budgets, and telemetry.',
    },
    finance: {
      themeId: 'executive_slate',
      rationale: 'Executive Slate lends boardroom rigor to cashflow variance and P&L reviews.',
    },
    realestate: {
      themeId: 'executive_slate',
      rationale: 'Executive Slate frames market maps and yield metrics with architectural clarity.',
    },
    ecommerce: {
      themeId: 'modern_ocean',
      rationale: 'Modern Ocean pairs airy legibility with energetic teal accents for growth & ROAS.',
    },
    healthcare: {
      themeId: 'warm_editorial',
      rationale: 'Warm Editorial keeps clinical quality stories calm and readable for care leaders.',
    },
    hospitality: {
      themeId: 'warm_editorial',
      rationale: 'Warm Editorial reflects hospitality craft with terracotta and sage tonal balance.',
    },
    hr: {
      themeId: 'minimal_light',
      rationale: 'Minimal Light keeps hiring pipelines and headcount metrics crisp and approachable.',
    },
    saas: {
      themeId: 'minimal_light',
      rationale: 'Minimal Light centers focus on ARR momentum, NRR, and account expansion.',
    },
  };
  return map[domain];
}

function pickArchetype(brief: DashboardBrief, domain: DomainKey): { archetype: LayoutArchetype; rationale: string } {
  const outcome = `${brief.outcome ?? ''} ${brief.intent}`.toLowerCase();
  if (/\b(region|state|country|city|market expansion|footprint|map|territory)\b/.test(outcome)) {
    return {
      archetype: 'regional_atlas',
      rationale: 'Opens with a hero geo map flanked by top markets so geographic decisions lead.',
    };
  }
  if (/\b(convert|conversion|funnel|drop-off|pipeline|hire|booking|roas|optimize)\b/.test(outcome)) {
    return {
      archetype: 'conversion_lab',
      rationale: 'Leads with a hero conversion funnel beside efficiency scatter so bottlenecks pop immediately.',
    };
  }
  if (brief.purpose === 'Financial Review') {
    return {
      archetype: 'financial_ledger',
      rationale: 'Pairs a 2×2 KPI cluster with a cashflow vs budget chart for instant variance checks.',
    };
  }
  if (brief.purpose === 'Operational Tracking') {
    return {
      archetype: 'command_center',
      rationale: 'Structures dense live metrics beside heatmaps and anomaly callouts for rapid triage.',
    };
  }
  const byDomain: Record<DomainKey, LayoutArchetype> = {
    healthcare: 'editorial_scorecard',
    hr: 'conversion_lab',
    realestate: 'regional_atlas',
    finance: 'financial_ledger',
    hospitality: 'conversion_lab',
    ecommerce: 'conversion_lab',
    ops: 'command_center',
    saas: 'executive_briefing',
  };
  const chosen = byDomain[domain];
  return {
    archetype: chosen,
    rationale: LAYOUT_ARCHETYPES[chosen].tagline,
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

interface DomainBlueprint {
  title: string;
  filters: GlobalFilter[];
  tabs: DashboardPlan['tabs'];
  widgets: Record<string, WidgetSpec>;
  layouts: Record<string, GridItem[]>;
  datasets: Record<string, Record<string, unknown>[]>;
}

function buildDomainBlueprint(
  brief: DashboardBrief,
  domain: DomainKey,
  profile?: DatasetProfile
): DomainBlueprint {
  const outcomeNote = brief.outcome?.trim() || brief.intent;
  const kpiOverride = brief.keyMetrics.length >= 3 ? brief.keyMetrics : null;

  if (domain === 'healthcare') {
    return {
      title: 'St. Jude Regional Clinic — Care & Flow',
      filters: [
        { id: 'flt_dept', label: 'Department', type: 'select', field: 'department', options: ['Cardiology', 'Pediatrics', 'Orthopedics', 'ER Triage'] },
        { id: 'flt_shift', label: 'Shift', type: 'select', field: 'shift', options: ['Morning', 'Afternoon', 'Night'] },
        { id: 'flt_search', label: 'Find Provider or Dept', type: 'search', field: '__search__' },
      ],
      tabs: [
        {
          id: 'tab_quality',
          label: 'Clinical Quality',
          icon: 'activity',
          purpose: 'Patient satisfaction, safety scorecard, and care-team priorities.',
          widgets: [
            { id: 'hc_radar', title: 'Hospital Quality Scorecard', type: 'radar', sizeHint: 'md', rationale: 'Balances patient experience, safety, and throughput vs CMS benchmark.' },
            { id: 'hc_insight', title: 'Care Director Briefing', type: 'insight_card', sizeHint: 'lg', rationale: 'Highlights immediate staffing and triage decisions.' },
            { id: 'hc_kpi_1', title: kpiOverride?.[0] || 'Patient Satisfaction (HCAHPS)', type: 'kpi_card', sizeHint: 'sm', rationale: 'Core patient outcome score.' },
            { id: 'hc_kpi_2', title: kpiOverride?.[1] || 'Median ER Wait Time', type: 'kpi_card', sizeHint: 'sm', rationale: 'Key operational bottleneck metric.' },
            { id: 'hc_kpi_3', title: kpiOverride?.[2] || '30-Day Readmission Rate', type: 'kpi_card', sizeHint: 'sm', rationale: 'Primary discharge quality measure.' },
            { id: 'hc_dept_bar', title: 'Patient Volume by Department', type: 'horizontal_bar', sizeHint: 'md', rationale: 'Shows clinic demand distribution.' },
            { id: 'hc_trend', title: 'Weekly Admissions vs Discharges', type: 'area', sizeHint: 'lg', rationale: 'Tracks bed pressure across weeks.' },
          ],
        },
        {
          id: 'tab_flow',
          label: 'Patient Flow',
          icon: 'bar-chart-3',
          purpose: 'Arrival surges by hour and diagnostic funnel from check-in to discharge.',
          widgets: [
            { id: 'hc_heatmap', title: 'ER Arrival Surge Heatmap', type: 'heatmap', sizeHint: 'lg', rationale: 'Pinpoints shift windows needing float nurses.' },
            { id: 'hc_funnel', title: 'Outpatient Referral Pipeline', type: 'funnel', sizeHint: 'md', rationale: 'Measures drop-off between referral and completed visit.' },
            { id: 'hc_gauge', title: 'Bed Capacity Utilization', type: 'gauge', sizeHint: 'md', rationale: 'Tracks safe operating threshold (85% target).' },
          ],
        },
        {
          id: 'tab_roster',
          label: 'Department Roster',
          icon: 'table-2',
          purpose: 'Live unit performance by attending physician and department.',
          widgets: [
            { id: 'hc_table', title: 'Clinic Unit & Attending Log', type: 'data_table', sizeHint: 'full', rationale: 'Inspect wait time, readmissions, and NPS per unit.' },
          ],
        },
      ],
      widgets: {
        hc_radar: {
          id: 'hc_radar',
          type: 'radar',
          title: 'Hospital Quality Scorecard',
          subtitle: 'Current quarter vs CMS top-decile target',
          indicators: [
            { name: 'Patient NPS', max: 100 },
            { name: 'On-Time Starts', max: 100 },
            { name: 'Safety Index', max: 100 },
            { name: 'Care Coord.', max: 100 },
            { name: 'Follow-Up', max: 100 },
            { name: 'Staffing', max: 100 },
          ],
          series: [
            { name: 'Current', values: [88, 76, 94, 83, 81, 79] },
            { name: 'CMS Target', values: [85, 85, 92, 82, 85, 84] },
          ],
        },
        hc_insight: {
          id: 'hc_insight',
          type: 'insight_card',
          title: 'Care Director Briefing',
          subtitle: 'Outcome focus: reduce wait times & readmissions',
          tone: 'warning',
          headline: 'Orthopedics & Cardiology hit 94+ HCAHPS, while Monday afternoon ER wait rose to 41 min',
          summary: `Directly addressing "${outcomeNote.slice(0, 110)}": reassigning 2 float RNs from low-utilization Tuesday mornings to Mon/Wed 12:00–16:00 clears the triage backlog.`,
          highlights: [
            'Dr. Maya Patel (Cardiology) reduced 30-day readmissions to 6.8% via 48-hour nurse callbacks.',
            'Orthopedics referral completion reached 81%, up 9 pts after SMS reminders.',
            'ER Triage peaks between 12:00–18:00 on Mondays and Fridays (89% bay saturation).',
          ],
          recommendedActions: [
            'Shift 2 float RNs to Mon/Wed afternoon ER fast-track bay.',
            'Replicate Cardiology 48-hr telehealth callback in Pulmonology.',
          ],
        },
        hc_kpi_1: { id: 'hc_kpi_1', type: 'kpi_card', title: kpiOverride?.[0] || 'Patient Satisfaction (HCAHPS)', value: 89.4, format: 'percent', delta: 3.1, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'vs 86.3% prior quarter', sparkline: [84, 85, 86, 85.8, 87, 88.2, 88.9, 89.4], status: 'positive' },
        hc_kpi_2: { id: 'hc_kpi_2', type: 'kpi_card', title: kpiOverride?.[1] || 'Median ER Wait Time', value: 29, format: 'integer', unit: 'min', delta: 6.4, deltaDirection: 'up', goodDirection: 'down', comparisonLabel: 'target ≤ 24 min', sparkline: [23, 25, 24, 27, 26, 28, 31, 29], status: 'warning' },
        hc_kpi_3: { id: 'hc_kpi_3', type: 'kpi_card', title: kpiOverride?.[2] || '30-Day Readmission Rate', value: 8.2, format: 'percent', delta: -1.4, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'CMS benchmark 9.5%', sparkline: [10.4, 9.9, 9.5, 9.2, 8.9, 8.7, 8.4, 8.2], status: 'positive' },
        hc_dept_bar: {
          id: 'hc_dept_bar',
          type: 'horizontal_bar',
          title: 'Patient Volume by Department',
          subtitle: 'Completed visits (past 30 days)',
          xKey: 'department',
          series: [{ key: 'visits', label: 'Visits' }],
          format: 'integer',
          inlineData: [
            { department: 'ER Triage', visits: 1840 },
            { department: 'Cardiology', visits: 1290 },
            { department: 'Pediatrics', visits: 1180 },
            { department: 'Orthopedics', visits: 940 },
            { department: 'Dermatology', visits: 680 },
          ],
        },
        hc_trend: {
          id: 'hc_trend',
          type: 'area',
          title: 'Weekly Admissions vs Discharges',
          subtitle: 'Past 8 weeks across inpatient wings',
          xKey: 'week',
          series: [
            { key: 'admissions', label: 'Admissions', type: 'area' },
            { key: 'discharges', label: 'Discharges', type: 'line' },
          ],
          smooth: true,
          showLegend: true,
          format: 'integer',
          inlineData: [
            { week: 'W1', admissions: 214, discharges: 208 },
            { week: 'W2', admissions: 226, discharges: 219 },
            { week: 'W3', admissions: 238, discharges: 224 },
            { week: 'W4', admissions: 249, discharges: 236 },
            { week: 'W5', admissions: 242, discharges: 245 },
            { week: 'W6', admissions: 261, discharges: 252 },
            { week: 'W7', admissions: 255, discharges: 259 },
            { week: 'W8', admissions: 248, discharges: 247 },
          ],
        },
        hc_heatmap: {
          id: 'hc_heatmap',
          type: 'heatmap',
          title: 'ER Arrival Surge Heatmap',
          subtitle: 'Average walk-in arrivals by day & shift window',
          xLabels: ['06:00', '10:00', '14:00', '18:00', '22:00'],
          yLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          min: 5,
          max: 55,
          matrix: [
            [0, 0, 24], [1, 0, 42], [2, 0, 54], [3, 0, 38], [4, 0, 19],
            [0, 1, 18], [1, 1, 31], [2, 1, 39], [3, 1, 29], [4, 1, 15],
            [0, 2, 21], [1, 2, 36], [2, 2, 49], [3, 2, 34], [4, 2, 17],
            [0, 3, 19], [1, 3, 33], [2, 3, 41], [3, 3, 32], [4, 3, 16],
            [0, 4, 23], [1, 4, 40], [2, 4, 52], [3, 4, 44], [4, 4, 28],
            [0, 5, 16], [1, 5, 29], [2, 5, 37], [3, 5, 35], [4, 5, 22],
            [0, 6, 12], [1, 6, 22], [2, 6, 28], [3, 6, 24], [4, 6, 14],
          ],
        },
        hc_funnel: {
          id: 'hc_funnel',
          type: 'funnel',
          title: 'Outpatient Referral Pipeline',
          subtitle: 'PCP referral through completed follow-up',
          nameKey: 'stage',
          valueKey: 'patients',
          format: 'integer',
          inlineData: [
            { stage: 'Referral Placed', patients: 1420 },
            { stage: 'Insurance Cleared', patients: 1210 },
            { stage: 'Appointment Booked', patients: 985 },
            { stage: 'Visit Completed', patients: 842 },
            { stage: 'Care Plan Closed', patients: 710 },
          ],
        },
        hc_gauge: { id: 'hc_gauge', type: 'gauge', title: 'Bed Capacity Utilization', subtitle: 'Safe target threshold ≤ 85%', value: 78.4, min: 0, max: 100, target: 85, label: 'Occupied Beds', format: 'percent' },
        hc_table: {
          id: 'hc_table',
          type: 'data_table',
          title: 'Clinic Unit & Attending Log',
          subtitle: 'Real-time operational snapshot by attending physician',
          datasetKey: 'records',
          columns: [
            { key: 'attending', label: 'Attending', sortable: true },
            { key: 'department', label: 'Department', sortable: true },
            { key: 'shift', label: 'Shift', sortable: true },
            { key: 'visits', label: 'Visits', format: 'integer', align: 'right', sortable: true },
            { key: 'wait_min', label: 'Wait (min)', format: 'integer', align: 'right', sortable: true },
            { key: 'hcahps', label: 'HCAHPS', format: 'percent', align: 'right', sortable: true },
            { key: 'status', label: 'Load', badge: true, sortable: true },
          ],
          pageSize: 8,
          searchable: true,
          defaultSortKey: 'wait_min',
          defaultSortDir: 'desc',
        },
      },
      layouts: {
        tab_quality: [
          { i: 'hc_radar', x: 0, y: 0, w: 5, h: 5 },
          { i: 'hc_insight', x: 5, y: 0, w: 7, h: 5 },
          { i: 'hc_kpi_1', x: 0, y: 5, w: 4, h: 3 },
          { i: 'hc_kpi_2', x: 4, y: 5, w: 4, h: 3 },
          { i: 'hc_kpi_3', x: 8, y: 5, w: 4, h: 3 },
          { i: 'hc_dept_bar', x: 0, y: 8, w: 5, h: 5 },
          { i: 'hc_trend', x: 5, y: 8, w: 7, h: 5 },
        ],
        tab_flow: [
          { i: 'hc_heatmap', x: 0, y: 0, w: 7, h: 5 },
          { i: 'hc_funnel', x: 7, y: 0, w: 5, h: 5 },
          { i: 'hc_gauge', x: 0, y: 5, w: 5, h: 4 },
        ],
        tab_roster: [{ i: 'hc_table', x: 0, y: 0, w: 12, h: 7 }],
      },
      datasets: {
        records: profile?.sampleRows.slice(0, 200) || [
          { attending: 'Dr. Maya Patel', department: 'Cardiology', shift: 'Morning', visits: 342, wait_min: 18, hcahps: 94.2, status: 'Optimal' },
          { attending: 'Dr. Lucas Chen', department: 'ER Triage', shift: 'Afternoon', visits: 495, wait_min: 41, hcahps: 81.6, status: 'Watch' },
          { attending: 'Dr. Priya Nair', department: 'Pediatrics', shift: 'Morning', visits: 386, wait_min: 22, hcahps: 92.8, status: 'Optimal' },
          { attending: 'Dr. David Brooks', department: 'Orthopedics', shift: 'Afternoon', visits: 294, wait_min: 25, hcahps: 91.4, status: 'Healthy' },
          { attending: 'Dr. Hannah Morales', department: 'ER Triage', shift: 'Night', visits: 318, wait_min: 34, hcahps: 84.1, status: 'Watch' },
          { attending: 'Dr. Omar Hassan', department: 'Cardiology', shift: 'Afternoon', visits: 271, wait_min: 20, hcahps: 93.0, status: 'Optimal' },
          { attending: 'Dr. Claire Wu', department: 'Pediatrics', shift: 'Afternoon', visits: 304, wait_min: 26, hcahps: 90.5, status: 'Healthy' },
          { attending: 'Dr. Sam Kowalski', department: 'Orthopedics', shift: 'Morning', visits: 262, wait_min: 21, hcahps: 92.1, status: 'Optimal' },
        ],
      },
    };
  }

  if (domain === 'hr') {
    return {
      title: 'People Ops & Talent Funnel',
      filters: [
        { id: 'flt_team', label: 'Team', type: 'select', field: 'team', options: ['Platform Eng', 'Enterprise Sales', 'Product Design', 'Customer Success'] },
        { id: 'flt_priority', label: 'Priority', type: 'select', field: 'priority', options: ['Critical', 'High', 'Standard'] },
        { id: 'flt_search', label: 'Search Reqs', type: 'search', field: '__search__' },
      ],
      tabs: [
        {
          id: 'tab_pipeline',
          label: 'Hiring Funnel',
          icon: 'bar-chart-3',
          purpose: 'Candidate drop-off, offer acceptance velocity, and recruiting decisions.',
          widgets: [
            { id: 'hr_funnel', title: 'Engineering & GTM Hiring Funnel', type: 'funnel', sizeHint: 'md', rationale: 'Hero funnel reveals Technical Screen drop-off.' },
            { id: 'hr_scatter', title: 'Sourcing Cost vs Offer Accept %', type: 'scatter', sizeHint: 'lg', rationale: 'Pinpoints best ROI recruiting channels.' },
            { id: 'hr_kpi_1', title: kpiOverride?.[0] || 'Median Time-to-Fill', type: 'kpi_card', sizeHint: 'sm', rationale: 'Core recruiting speed KPI.' },
            { id: 'hr_kpi_2', title: kpiOverride?.[1] || 'Offer Acceptance Rate', type: 'kpi_card', sizeHint: 'sm', rationale: 'Closing competitiveness.' },
            { id: 'hr_kpi_3', title: kpiOverride?.[2] || 'Open Critical Reqs', type: 'kpi_card', sizeHint: 'sm', rationale: 'Immediate hiring gap.' },
            { id: 'hr_kpi_4', title: kpiOverride?.[3] || 'Annualized Attrition', type: 'kpi_card', sizeHint: 'sm', rationale: 'Retention health.' },
            { id: 'hr_insight', title: 'Recruiting Lead Action Memo', type: 'insight_card', sizeHint: 'full', rationale: 'Actionable steps to unblock Q1 hires.' },
          ],
        },
        {
          id: 'tab_reqs',
          label: 'Open Requisitions',
          icon: 'table-2',
          purpose: 'Live req tracker with recruiter owner, stage count, and SLA risk.',
          widgets: [
            { id: 'hr_team_bar', title: 'Hires Needed vs Filled by Team', type: 'bar', sizeHint: 'full', rationale: 'Compares plan headcount by department.' },
            { id: 'hr_table', title: 'Active Requisitions Ledger', type: 'data_table', sizeHint: 'full', rationale: 'Inspect every open role, owner, and days open.' },
          ],
        },
      ],
      widgets: {
        hr_funnel: {
          id: 'hr_funnel',
          type: 'funnel',
          title: 'Engineering & GTM Hiring Funnel',
          subtitle: 'Trailing 90 days across all open roles',
          nameKey: 'stage',
          valueKey: 'candidates',
          format: 'integer',
          inlineData: [
            { stage: 'Sourced / Applied', candidates: 2480 },
            { stage: 'Recruiter Screen', candidates: 615 },
            { stage: 'Technical / Role Loop', candidates: 204 },
            { stage: 'Executive Final', candidates: 68 },
            { stage: 'Offer Accepted', candidates: 34 },
          ],
        },
        hr_scatter: {
          id: 'hr_scatter',
          type: 'scatter',
          title: 'Sourcing Cost vs Offer Accept %',
          subtitle: 'Bubble size = total hires YTD',
          xKey: 'cost',
          yKey: 'accept',
          sizeKey: 'hires',
          groupKey: 'channel',
          labelKey: 'label',
          xLabel: 'Cost per Hire ($K)',
          yLabel: 'Offer Accept (%)',
          inlineData: [
            { cost: 4.2, accept: 88, hires: 14, group: 'Referrals', label: 'Employee Referral' },
            { cost: 9.8, accept: 76, hires: 12, group: 'Inbound', label: 'Careers Page' },
            { cost: 14.5, accept: 69, hires: 18, group: 'Outbound', label: 'LinkedIn Outbound' },
            { cost: 26.0, accept: 72, hires: 9, group: 'Agency', label: 'Search Agency' },
            { cost: 11.2, accept: 82, hires: 7, group: 'Community', label: 'Tech Meetups' },
          ],
        },
        hr_kpi_1: { id: 'hr_kpi_1', type: 'kpi_card', title: kpiOverride?.[0] || 'Median Time-to-Fill', value: 38, format: 'integer', unit: 'days', delta: -6.5, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'target ≤ 35 days', sparkline: [49, 46, 44, 42, 41, 39, 38], status: 'positive' },
        hr_kpi_2: { id: 'hr_kpi_2', type: 'kpi_card', title: kpiOverride?.[1] || 'Offer Acceptance Rate', value: 79.4, format: 'percent', delta: 4.8, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'vs 74.6% last quarter', sparkline: [71, 73, 74, 76, 77, 78, 79.4], status: 'positive' },
        hr_kpi_3: { id: 'hr_kpi_3', type: 'kpi_card', title: kpiOverride?.[2] || 'Open Critical Reqs', value: 7, format: 'integer', delta: 2.0, deltaDirection: 'up', goodDirection: 'down', comparisonLabel: '4 in Platform Eng', sparkline: [4, 5, 4, 6, 5, 6, 7], status: 'warning' },
        hr_kpi_4: { id: 'hr_kpi_4', type: 'kpi_card', title: kpiOverride?.[3] || 'Annualized Attrition', value: 8.6, format: 'percent', delta: -1.1, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'healthy < 12%', sparkline: [10.8, 10.2, 9.7, 9.4, 9.0, 8.8, 8.6], status: 'positive' },
        hr_insight: {
          id: 'hr_insight',
          type: 'insight_card',
          title: 'Recruiting Lead Action Memo',
          tone: 'positive',
          headline: 'Employee referrals close at 88% accept rate for 6x lower cost than agencies',
          summary: `To achieve "${outcomeNote.slice(0, 100)}", double down on internal referral bonuses for Staff Backend and Principal Designer roles while pruning slow loop stages.`,
          highlights: [
            'Platform Eng loses 67% of candidates between Recruiter Screen and Technical Loop.',
            'Elena Martinez filled 5 Enterprise AE roles in 31 days median (fastest on team).',
          ],
          recommendedActions: [
            'Temporarily raise Staff Backend referral bonus from $3K to $5K for Q1.',
            'Cut take-home project step for senior applicants with public GitHub portfolios.',
          ],
        },
        hr_team_bar: {
          id: 'hr_team_bar',
          type: 'bar',
          title: 'Hires Needed vs Filled by Team',
          subtitle: 'Annual headcount plan progress',
          xKey: 'team',
          series: [
            { key: 'filled', label: 'Filled' },
            { key: 'open', label: 'Open' },
          ],
          showLegend: true,
          format: 'integer',
          inlineData: [
            { team: 'Platform Eng', filled: 14, open: 6 },
            { team: 'Enterprise Sales', filled: 11, open: 4 },
            { team: 'Customer Success', filled: 8, open: 2 },
            { team: 'Product Design', filled: 4, open: 2 },
            { team: 'Finance & Legal', filled: 3, open: 1 },
          ],
        },
        hr_table: {
          id: 'hr_table',
          type: 'data_table',
          title: 'Active Requisitions Ledger',
          datasetKey: 'records',
          columns: [
            { key: 'role', label: 'Role', sortable: true },
            { key: 'team', label: 'Team', sortable: true },
            { key: 'recruiter', label: 'Recruiter', sortable: true },
            { key: 'candidates', label: 'In Pipe', format: 'integer', align: 'right', sortable: true },
            { key: 'days_open', label: 'Days Open', format: 'integer', align: 'right', sortable: true },
            { key: 'priority', label: 'Priority', badge: true, sortable: true },
          ],
          pageSize: 8,
          searchable: true,
          defaultSortKey: 'days_open',
          defaultSortDir: 'desc',
        },
      },
      layouts: {
        tab_pipeline: [
          { i: 'hr_funnel', x: 0, y: 0, w: 5, h: 6 },
          { i: 'hr_scatter', x: 5, y: 0, w: 7, h: 6 },
          { i: 'hr_kpi_1', x: 0, y: 6, w: 3, h: 3 },
          { i: 'hr_kpi_2', x: 3, y: 6, w: 3, h: 3 },
          { i: 'hr_kpi_3', x: 6, y: 6, w: 3, h: 3 },
          { i: 'hr_kpi_4', x: 9, y: 6, w: 3, h: 3 },
          { i: 'hr_insight', x: 0, y: 9, w: 12, h: 4 },
        ],
        tab_reqs: [
          { i: 'hr_team_bar', x: 0, y: 0, w: 12, h: 5 },
          { i: 'hr_table', x: 0, y: 5, w: 12, h: 6 },
        ],
      },
      datasets: {
        records: profile?.sampleRows.slice(0, 200) || [
          { role: 'Staff Backend Engineer', team: 'Platform Eng', recruiter: 'Jordan Park', candidates: 24, days_open: 54, priority: 'Critical' },
          { role: 'Enterprise AE — West', team: 'Enterprise Sales', recruiter: 'Elena Martinez', candidates: 19, days_open: 31, priority: 'High' },
          { role: 'Senior Product Designer', team: 'Product Design', recruiter: 'Nadia Okafor', candidates: 16, days_open: 43, priority: 'Critical' },
          { role: 'ML Systems Engineer', team: 'Platform Eng', recruiter: 'Jordan Park', candidates: 11, days_open: 62, priority: 'Critical' },
          { role: 'Solutions Architect', team: 'Customer Success', recruiter: 'Samira Ali', candidates: 14, days_open: 27, priority: 'Standard' },
          { role: 'EMEA Enterprise AE', team: 'Enterprise Sales', recruiter: 'Elena Martinez', candidates: 12, days_open: 29, priority: 'High' },
        ],
      },
    };
  }

  if (domain === 'realestate') {
    return {
      title: 'Summit Properties — Yield & Markets',
      filters: [
        { id: 'flt_asset', label: 'Asset Class', type: 'select', field: 'asset_class', options: ['Multifamily', 'Mixed-Use', 'Townhomes'] },
        { id: 'flt_search', label: 'Search Properties', type: 'search', field: '__search__' },
      ],
      tabs: [
        {
          id: 'tab_atlas',
          label: 'Market Map',
          icon: 'globe',
          purpose: 'US portfolio concentration, rent growth leaders, and yield summary.',
          widgets: [
            { id: 're_map', title: 'Portfolio NOI by State', type: 'geo_map', sizeHint: 'lg', rationale: 'Hero US choropleth highlights strongest yield states.' },
            { id: 're_top_bar', title: 'Top Markets by Cap Rate %', type: 'horizontal_bar', sizeHint: 'md', rationale: 'Ranks acquisition target cities.' },
            { id: 're_kpi_1', title: kpiOverride?.[0] || 'Annual Portfolio NOI', type: 'kpi_card', sizeHint: 'sm', rationale: 'Net operating income headline.' },
            { id: 're_kpi_2', title: kpiOverride?.[1] || 'Weighted Occupancy', type: 'kpi_card', sizeHint: 'sm', rationale: 'Physical lease health.' },
            { id: 're_kpi_3', title: kpiOverride?.[2] || 'Blended Cap Rate', type: 'kpi_card', sizeHint: 'sm', rationale: 'Yield on asset value.' },
            { id: 're_insight', title: 'Investment Committee Note', type: 'insight_card', sizeHint: 'full', rationale: 'Rebalancing & renewal callouts.' },
          ],
        },
        {
          id: 'tab_leases',
          label: 'Lease Roll & Ledger',
          icon: 'table-2',
          purpose: 'Property-level occupancy, rent PSF, and upcoming renewal exposure.',
          widgets: [
            { id: 're_trend', title: 'Monthly Rent Collections vs Budget', type: 'area', sizeHint: 'lg', rationale: 'Tracks delinquency and rent lifts.' },
            { id: 're_gauge', title: 'Q1 Renewal Retention Goal', type: 'gauge', sizeHint: 'md', rationale: 'Progress toward 82% lease renewal.' },
            { id: 're_table', title: 'Property Performance Ledger', type: 'data_table', sizeHint: 'full', rationale: 'Full building-by-building breakdown.' },
          ],
        },
      ],
      widgets: {
        re_map: {
          id: 're_map',
          type: 'geo_map',
          title: 'Portfolio NOI by State',
          subtitle: 'Annualized Net Operating Income ($)',
          mapScope: 'us',
          mode: 'choropleth',
          format: 'currency',
          regions: [
            { name: 'Texas', value: 4820000 },
            { name: 'Washington', value: 3640000 },
            { name: 'Colorado', value: 2910000 },
            { name: 'North Carolina', value: 2480000 },
            { name: 'Arizona', value: 1920000 },
            { name: 'Georgia', value: 1640000 },
            { name: 'Florida', value: 1410000 },
          ],
        },
        re_top_bar: {
          id: 're_top_bar',
          type: 'horizontal_bar',
          title: 'Top Markets by Cap Rate %',
          subtitle: 'Stabilized trailing 12 months',
          xKey: 'market',
          series: [{ key: 'cap', label: 'Cap Rate' }],
          format: 'percent',
          inlineData: [
            { market: 'Raleigh — North Hills', cap: 6.4 },
            { market: 'Austin — Mueller', cap: 6.1 },
            { market: 'Phoenix — Tempe', cap: 5.9 },
            { market: 'Denver — RiNo', cap: 5.6 },
            { market: 'Seattle — Ballard', cap: 5.1 },
          ],
        },
        re_kpi_1: { id: 're_kpi_1', type: 'kpi_card', title: kpiOverride?.[0] || 'Annual Portfolio NOI', value: 18820000, format: 'currency', delta: 7.4, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'vs $17.52M prior year', sparkline: [16.9, 17.2, 17.5, 17.9, 18.2, 18.5, 18.8], status: 'positive' },
        re_kpi_2: { id: 're_kpi_2', type: 'kpi_card', title: kpiOverride?.[1] || 'Weighted Occupancy', value: 94.8, format: 'percent', delta: 1.2, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: '1,280 / 1,350 units leased', sparkline: [92.8, 93.1, 93.6, 94.0, 94.3, 94.5, 94.8], status: 'positive' },
        re_kpi_3: { id: 're_kpi_3', type: 'kpi_card', title: kpiOverride?.[2] || 'Blended Cap Rate', value: 5.8, format: 'percent', delta: 0.3, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: '+45 bps vs Sunbelt comp', sparkline: [5.3, 5.4, 5.5, 5.6, 5.7, 5.75, 5.8], status: 'positive' },
        re_insight: {
          id: 're_insight',
          type: 'insight_card',
          title: 'Investment Committee Note',
          tone: 'positive',
          headline: 'Raleigh & Austin lead yield at 6.1–6.4% cap; Seattle Ballard renewal dip warrants incentives',
          summary: `Supporting "${outcomeNote.slice(0, 100)}": allocate Q1 capex upgrades toward high-demand townhomes in Raleigh and offer 1-month concessions selectively on Seattle 2BR renewals.`,
          highlights: [
            'Mueller Commons (Austin) hit 97.2% occupancy with $2.68/sq ft effective rent.',
            'RiNo Lofts (Denver) has 38 leases expiring inside 60 days — proactive outreach started.',
          ],
          recommendedActions: [
            'Underwrite 200-unit expansion adjacent to Raleigh North Hills.',
            'Freeze rent hikes above 3% on Seattle Ballard 2BR units through March.',
          ],
        },
        re_trend: {
          id: 're_trend',
          type: 'area',
          title: 'Monthly Rent Collections vs Budget',
          subtitle: 'Portfolio gross collections ($K)',
          xKey: 'month',
          series: [
            { key: 'collected', label: 'Collected ($K)', type: 'area' },
            { key: 'budget', label: 'Budget ($K)', type: 'line' },
          ],
          smooth: true,
          showLegend: true,
          format: 'currency',
          inlineData: [
            { month: 'Jul', collected: 2140, budget: 2100 },
            { month: 'Aug', collected: 2180, budget: 2130 },
            { month: 'Sep', collected: 2210, budget: 2160 },
            { month: 'Oct', collected: 2255, budget: 2200 },
            { month: 'Nov', collected: 2290, budget: 2240 },
            { month: 'Dec', collected: 2345, budget: 2280 },
          ],
        },
        re_gauge: { id: 're_gauge', type: 'gauge', title: 'Q1 Renewal Retention Goal', subtitle: 'Target 82% signed renewals', value: 79.2, min: 0, max: 100, target: 82, label: 'Renewed', format: 'percent' },
        re_table: {
          id: 're_table',
          type: 'data_table',
          title: 'Property Performance Ledger',
          datasetKey: 'records',
          columns: [
            { key: 'property', label: 'Property', sortable: true },
            { key: 'market', label: 'Market', sortable: true },
            { key: 'asset_class', label: 'Class', sortable: true },
            { key: 'occupancy', label: 'Occupancy', format: 'percent', align: 'right', sortable: true },
            { key: 'noi', label: 'Annual NOI', format: 'currency', align: 'right', sortable: true },
            { key: 'cap_rate', label: 'Cap Rate', format: 'percent', align: 'right', sortable: true },
            { key: 'status', label: 'Status', badge: true, sortable: true },
          ],
          pageSize: 8,
          searchable: true,
          defaultSortKey: 'noi',
          defaultSortDir: 'desc',
        },
      },
      layouts: {
        tab_atlas: [
          { i: 're_map', x: 0, y: 0, w: 8, h: 6 },
          { i: 're_top_bar', x: 8, y: 0, w: 4, h: 6 },
          { i: 're_kpi_1', x: 0, y: 6, w: 4, h: 3 },
          { i: 're_kpi_2', x: 4, y: 6, w: 4, h: 3 },
          { i: 're_kpi_3', x: 8, y: 6, w: 4, h: 3 },
          { i: 're_insight', x: 0, y: 9, w: 12, h: 4 },
        ],
        tab_leases: [
          { i: 're_trend', x: 0, y: 0, w: 8, h: 5 },
          { i: 're_gauge', x: 8, y: 0, w: 4, h: 5 },
          { i: 're_table', x: 0, y: 5, w: 12, h: 6 },
        ],
      },
      datasets: {
        records: profile?.sampleRows.slice(0, 200) || [
          { property: 'Mueller Commons', market: 'Austin, TX', asset_class: 'Multifamily', occupancy: 97.2, noi: 4820000, cap_rate: 6.1, status: 'Optimal' },
          { property: 'Ballard Courtyard', market: 'Seattle, WA', asset_class: 'Mixed-Use', occupancy: 91.4, noi: 3640000, cap_rate: 5.1, status: 'Watch' },
          { property: 'RiNo Lofts', market: 'Denver, CO', asset_class: 'Multifamily', occupancy: 94.1, noi: 2910000, cap_rate: 5.6, status: 'Healthy' },
          { property: 'North Hills Flats', market: 'Raleigh, NC', asset_class: 'Townhomes', occupancy: 96.5, noi: 2480000, cap_rate: 6.4, status: 'Optimal' },
          { property: 'Tempe Terrace', market: 'Phoenix, AZ', asset_class: 'Multifamily', occupancy: 94.8, noi: 1920000, cap_rate: 5.9, status: 'Healthy' },
        ],
      },
    };
  }

  if (domain === 'hospitality') {
    return {
      title: 'Bistro Harbor — Service & Menu Margin',
      filters: [
        { id: 'flt_cat', label: 'Menu Section', type: 'select', field: 'category', options: ['Mains', 'Starters', 'Beverages', 'Desserts'] },
        { id: 'flt_search', label: 'Search Dishes', type: 'search', field: '__search__' },
      ],
      tabs: [
        {
          id: 'tab_menu',
          label: 'Menu Engineering',
          icon: 'bar-chart-3',
          purpose: 'Dish profitability vs order popularity, table turn, and labor/food margin.',
          widgets: [
            { id: 'hp_scatter', title: 'Dish Popularity vs Gross Margin %', type: 'scatter', sizeHint: 'lg', rationale: 'Spots Stars, Plowhorses, and low-margin dogs.' },
            { id: 'hp_funnel', title: 'Reservation to Seated Diner Funnel', type: 'funnel', sizeHint: 'md', rationale: 'Tracks no-shows and walk-in conversion.' },
            { id: 'hp_kpi_1', title: kpiOverride?.[0] || 'Weekly Covers', type: 'kpi_card', sizeHint: 'sm', rationale: 'Total guests served.' },
            { id: 'hp_kpi_2', title: kpiOverride?.[1] || 'Avg Check Size', type: 'kpi_card', sizeHint: 'sm', rationale: 'Spend per guest.' },
            { id: 'hp_kpi_3', title: kpiOverride?.[2] || 'Food Cost %', type: 'kpi_card', sizeHint: 'sm', rationale: 'Target ≤ 29%.' },
            { id: 'hp_kpi_4', title: kpiOverride?.[3] || 'Avg Table Turn', type: 'kpi_card', sizeHint: 'sm', rationale: 'Peak seating velocity.' },
            { id: 'hp_insight', title: 'Chef & GM Weekly Notes', type: 'insight_card', sizeHint: 'full', rationale: 'Concrete menu pricing & staffing actions.' },
          ],
        },
        {
          id: 'tab_shifts',
          label: 'Service Peaks & Items',
          icon: 'table-2',
          purpose: 'Hourly dining traffic heatmap and dish-level margin table.',
          widgets: [
            { id: 'hp_heatmap', title: 'Dining Room Traffic Heatmap', type: 'heatmap', sizeHint: 'full', rationale: 'Reveals Fri/Sat dinner surges vs slow Tue lunches.' },
            { id: 'hp_table', title: 'Menu Item Margin Ledger', type: 'data_table', sizeHint: 'full', rationale: 'Price, food cost, and margin per dish.' },
          ],
        },
      ],
      widgets: {
        hp_scatter: {
          id: 'hp_scatter',
          type: 'scatter',
          title: 'Dish Popularity vs Gross Margin %',
          subtitle: 'Bubble size = weekly revenue ($)',
          xKey: 'orders',
          yKey: 'margin',
          sizeKey: 'rev',
          groupKey: 'category',
          labelKey: 'dish',
          xLabel: 'Weekly Orders',
          yLabel: 'Gross Margin (%)',
          inlineData: [
            { orders: 215, margin: 76, rev: 49, category: 'Mains', dish: 'Sourdough Margherita' },
            { orders: 168, margin: 68, rev: 56, category: 'Mains', dish: 'Miso Salmon Bowl' },
            { orders: 194, margin: 81, rev: 34, category: 'Starters', dish: 'Truffle Fries' },
            { orders: 142, margin: 84, rev: 28, category: 'Beverages', dish: 'Espresso Tonic' },
            { orders: 76, margin: 54, rev: 32, category: 'Mains', dish: 'Prime Ribeye' },
            { orders: 118, margin: 79, rev: 24, category: 'Desserts', dish: 'Yuzu Cheesecake' },
          ],
        },
        hp_funnel: {
          id: 'hp_funnel',
          type: 'funnel',
          title: 'Reservation to Seated Diner Funnel',
          subtitle: 'Past 30 days (Resy + Walk-ins)',
          nameKey: 'stage',
          valueKey: 'guests',
          format: 'integer',
          inlineData: [
            { stage: 'Booking Inquiries', guests: 3920 },
            { stage: 'Confirmed Tables', guests: 3240 },
            { stage: 'Day-Of Confirmed', guests: 2980 },
            { stage: 'Seated Guests', guests: 2790 },
          ],
        },
        hp_kpi_1: { id: 'hp_kpi_1', type: 'kpi_card', title: kpiOverride?.[0] || 'Weekly Covers', value: 1486, format: 'integer', delta: 9.8, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'vs 1,353 prior week', sparkline: [1290, 1340, 1380, 1410, 1445, 1486], status: 'positive' },
        hp_kpi_2: { id: 'hp_kpi_2', type: 'kpi_card', title: kpiOverride?.[1] || 'Avg Check Size', value: 44.8, format: 'currency', delta: 5.2, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'bar attach +14%', sparkline: [41, 41.8, 42.6, 43.2, 44.0, 44.8], status: 'positive' },
        hp_kpi_3: { id: 'hp_kpi_3', type: 'kpi_card', title: kpiOverride?.[2] || 'Food Cost %', value: 28.4, format: 'percent', delta: -1.3, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'target ≤ 29.0%', sparkline: [30.8, 30.2, 29.6, 29.1, 28.7, 28.4], status: 'positive' },
        hp_kpi_4: { id: 'hp_kpi_4', type: 'kpi_card', title: kpiOverride?.[3] || 'Avg Table Turn', value: 64, format: 'integer', unit: 'min', delta: -4.2, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'weekend peak 72 min', sparkline: [71, 69, 68, 67, 65, 64], status: 'positive' },
        hp_insight: {
          id: 'hp_insight',
          type: 'insight_card',
          title: 'Chef & GM Weekly Notes',
          tone: 'positive',
          headline: 'Truffle Fries (81% margin) & Espresso Tonic (84% margin) lift check size by $6.40 per table',
          summary: `For "${outcomeNote.slice(0, 100)}": re-price Prime Ribeye up $4 or substitute hanger steak specials on Tue–Thu to defend margin.`,
          highlights: [
            'Miso Salmon Bowl drives highest weekly dollar revenue among mains.',
            'Resy SMS reminders cut Friday no-shows from 11.2% down to 5.9%.',
          ],
          recommendedActions: [
            'Train servers to offer Espresso Tonic pairing with Yuzu Cheesecake.',
            'Promote prix-fixe lunch combo on slower Tuesday/Wednesday 12:00 slots.',
          ],
        },
        hp_heatmap: {
          id: 'hp_heatmap',
          type: 'heatmap',
          title: 'Dining Room Traffic Heatmap',
          subtitle: 'Percent of seats occupied by day & service slot',
          xLabels: ['11:30', '13:00', '17:30', '19:30', '21:00'],
          yLabels: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          min: 15,
          max: 100,
          matrix: [
            [0, 0, 38], [1, 0, 52], [2, 0, 61], [3, 0, 74], [4, 0, 42],
            [0, 1, 41], [1, 1, 56], [2, 1, 68], [3, 1, 80], [4, 1, 49],
            [0, 2, 48], [1, 2, 64], [2, 2, 79], [3, 2, 91], [4, 2, 62],
            [0, 3, 55], [1, 3, 72], [2, 3, 92], [3, 3, 100], [4, 3, 84],
            [0, 4, 78], [1, 4, 88], [2, 4, 96], [3, 4, 100], [4, 4, 86],
            [0, 5, 84], [1, 5, 91], [2, 5, 68], [3, 5, 58], [4, 5, 31],
          ],
        },
        hp_table: {
          id: 'hp_table',
          type: 'data_table',
          title: 'Menu Item Margin Ledger',
          datasetKey: 'records',
          columns: [
            { key: 'dish', label: 'Dish', sortable: true },
            { key: 'category', label: 'Section', sortable: true },
            { key: 'price', label: 'Menu Price', format: 'currency', align: 'right', sortable: true },
            { key: 'food_cost', label: 'Food Cost', format: 'currency', align: 'right', sortable: true },
            { key: 'margin', label: 'Margin %', format: 'percent', align: 'right', sortable: true },
            { key: 'orders', label: 'Weekly Sold', format: 'integer', align: 'right', sortable: true },
            { key: 'tier', label: 'Tier', badge: true, sortable: true },
          ],
          pageSize: 8,
          searchable: true,
          defaultSortKey: 'margin',
          defaultSortDir: 'desc',
        },
      },
      layouts: {
        tab_menu: [
          { i: 'hp_funnel', x: 0, y: 0, w: 5, h: 6 },
          { i: 'hp_scatter', x: 5, y: 0, w: 7, h: 6 },
          { i: 'hp_kpi_1', x: 0, y: 6, w: 3, h: 3 },
          { i: 'hp_kpi_2', x: 3, y: 6, w: 3, h: 3 },
          { i: 'hp_kpi_3', x: 6, y: 6, w: 3, h: 3 },
          { i: 'hp_kpi_4', x: 9, y: 6, w: 3, h: 3 },
          { i: 'hp_insight', x: 0, y: 9, w: 12, h: 4 },
        ],
        tab_shifts: [
          { i: 'hp_heatmap', x: 0, y: 0, w: 12, h: 5 },
          { i: 'hp_table', x: 0, y: 5, w: 12, h: 6 },
        ],
      },
      datasets: {
        records: profile?.sampleRows.slice(0, 200) || [
          { dish: 'Sourdough Margherita', category: 'Mains', price: 22, food_cost: 5.2, margin: 76.4, orders: 215, tier: 'Optimal' },
          { dish: 'Miso Salmon Bowl', category: 'Mains', price: 29, food_cost: 9.3, margin: 67.9, orders: 168, tier: 'Healthy' },
          { dish: 'Truffle Fries', category: 'Starters', price: 14, food_cost: 2.6, margin: 81.4, orders: 194, tier: 'Optimal' },
          { dish: 'Espresso Tonic', category: 'Beverages', price: 9, food_cost: 1.4, margin: 84.4, orders: 142, tier: 'Optimal' },
          { dish: 'Prime Ribeye', category: 'Mains', price: 48, food_cost: 22.1, margin: 54.0, orders: 76, tier: 'Watch' },
          { dish: 'Yuzu Cheesecake', category: 'Desserts', price: 13, food_cost: 2.7, margin: 79.2, orders: 118, tier: 'Optimal' },
        ],
      },
    };
  }

  if (domain === 'finance') {
    return {
      title: 'Treasury, Cashflow & Variance',
      filters: [
        { id: 'flt_cost_center', label: 'Department', type: 'select', field: 'department', options: ['Engineering', 'Sales & GTM', 'Cloud Infra', 'G&A'] },
        { id: 'flt_search', label: 'Search Vendors', type: 'search', field: '__search__' },
      ],
      tabs: [
        {
          id: 'tab_cash',
          label: 'Cashflow & Budget',
          icon: 'bar-chart-3',
          purpose: '2×2 executive cash KPIs paired directly against budget variance.',
          widgets: [
            { id: 'fn_kpi_1', title: kpiOverride?.[0] || 'Cash Balance', type: 'kpi_card', sizeHint: 'sm', rationale: 'Current liquid treasury balance.' },
            { id: 'fn_kpi_2', title: kpiOverride?.[1] || 'Monthly Net Burn', type: 'kpi_card', sizeHint: 'sm', rationale: 'Net operating cash outflow.' },
            { id: 'fn_kpi_3', title: kpiOverride?.[2] || 'Cash Runway', type: 'kpi_card', sizeHint: 'sm', rationale: 'Months of runway at current burn.' },
            { id: 'fn_kpi_4', title: kpiOverride?.[3] || 'Gross Margin', type: 'kpi_card', sizeHint: 'sm', rationale: 'Revenue minus COGS.' },
            { id: 'fn_variance', title: 'Monthly Revenue vs OpEx ($K)', type: 'bar', sizeHint: 'lg', rationale: 'Side-by-side cash inflow and outflow.' },
            { id: 'fn_mix', title: 'Operating Expense Mix', type: 'donut', sizeHint: 'md', rationale: 'Largest spend buckets.' },
            { id: 'fn_gauge', title: 'Annual Budget Consumed', type: 'gauge', sizeHint: 'md', rationale: 'Pacing vs board-approved OpEx.' },
            { id: 'fn_insight', title: 'CFO Variance Commentary', type: 'insight_card', sizeHint: 'md', rationale: 'Key variances and cash actions.' },
          ],
        },
        {
          id: 'tab_vendors',
          label: 'Vendor Ledger',
          icon: 'table-2',
          purpose: 'Top vendor commitments, variance vs plan, and renewal terms.',
          widgets: [
            { id: 'fn_table', title: 'Major Vendor Spend Ledger', type: 'data_table', sizeHint: 'full', rationale: 'Line-item accountability by owner and variance.' },
          ],
        },
      ],
      widgets: {
        fn_kpi_1: { id: 'fn_kpi_1', type: 'kpi_card', title: kpiOverride?.[0] || 'Cash Balance', value: 14250000, format: 'currency', delta: -2.4, deltaDirection: 'down', goodDirection: 'up', comparisonLabel: 'held in Mercury Treasury (4.8% APY)', sparkline: [15.4, 15.1, 14.9, 14.7, 14.5, 14.25], status: 'neutral' },
        fn_kpi_2: { id: 'fn_kpi_2', type: 'kpi_card', title: kpiOverride?.[1] || 'Monthly Net Burn', value: 385000, format: 'currency', delta: -14.2, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'down from $449K in Q3', sparkline: [495, 470, 449, 428, 404, 385], status: 'positive' },
        fn_kpi_3: { id: 'fn_kpi_3', type: 'kpi_card', title: kpiOverride?.[2] || 'Cash Runway', value: 37, format: 'integer', unit: 'mo', delta: 5.0, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'no raise required before 2029', sparkline: [29, 30, 32, 33, 35, 37], status: 'positive' },
        fn_kpi_4: { id: 'fn_kpi_4', type: 'kpi_card', title: kpiOverride?.[3] || 'Gross Margin', value: 78.6, format: 'percent', delta: 1.9, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'cloud optimization impact', sparkline: [75.8, 76.2, 76.9, 77.5, 78.0, 78.6], status: 'positive' },
        fn_variance: {
          id: 'fn_variance',
          type: 'bar',
          title: 'Monthly Revenue vs OpEx ($K)',
          subtitle: 'Actual cash collections vs total operating spend',
          xKey: 'month',
          series: [
            { key: 'revenue', label: 'Collections ($K)' },
            { key: 'opex', label: 'OpEx ($K)' },
          ],
          showLegend: true,
          format: 'currency',
          inlineData: [
            { month: 'Jul', revenue: 610, opex: 1085 },
            { month: 'Aug', revenue: 645, opex: 1090 },
            { month: 'Sep', revenue: 690, opex: 1115 },
            { month: 'Oct', revenue: 735, opex: 1140 },
            { month: 'Nov', revenue: 780, opex: 1170 },
            { month: 'Dec', revenue: 840, opex: 1225 },
          ],
        },
        fn_mix: {
          id: 'fn_mix',
          type: 'donut',
          title: 'Operating Expense Mix',
          subtitle: 'Trailing 30 days',
          nameKey: 'bucket',
          valueKey: 'spend',
          centerLabel: 'OpEx',
          format: 'currency',
          inlineData: [
            { bucket: 'Payroll & Benefits', spend: 740000 },
            { bucket: 'Cloud Infra (AWS/GCP)', spend: 192000 },
            { bucket: 'Paid Acquisition', spend: 158000 },
            { bucket: 'Software & Tools', spend: 84000 },
            { bucket: 'Legal & Audit', spend: 51000 },
          ],
        },
        fn_gauge: { id: 'fn_gauge', type: 'gauge', title: 'Annual Budget Consumed', subtitle: 'YTD vs board-approved $14.0M plan', value: 91.4, min: 0, max: 100, target: 95, label: 'Of FY Plan', format: 'percent' },
        fn_insight: {
          id: 'fn_insight',
          type: 'insight_card',
          title: 'CFO Variance Commentary',
          tone: 'positive',
          headline: 'Net burn fell 14.2% QoQ while gross margin hit 78.6%',
          summary: `Driving "${outcomeNote.slice(0, 90)}": AWS Savings Plans trimmed compute cost by $28K/mo; watch Snowflake usage which ran 14% over Q4 budget.`,
          highlights: [
            'Payroll & Benefits accounts for 60.4% of monthly OpEx (within plan).',
            'Snowflake Data Cloud exceeded forecast by $11,200 in November.',
          ],
          recommendedActions: [
            'Right-size unused Snowflake staging warehouses before Jan renewal.',
            'Lock 1-year commit on Datadog logs to save ~18%.',
          ],
        },
        fn_table: {
          id: 'fn_table',
          type: 'data_table',
          title: 'Major Vendor Spend Ledger',
          datasetKey: 'records',
          columns: [
            { key: 'vendor', label: 'Vendor', sortable: true },
            { key: 'department', label: 'Department', sortable: true },
            { key: 'monthly', label: 'Monthly', format: 'currency', align: 'right', sortable: true },
            { key: 'budget', label: 'Budget', format: 'currency', align: 'right', sortable: true },
            { key: 'variance_pct', label: 'Variance', format: 'percent', align: 'right', sortable: true },
            { key: 'status', label: 'Status', badge: true, sortable: true },
          ],
          pageSize: 8,
          searchable: true,
          defaultSortKey: 'monthly',
          defaultSortDir: 'desc',
        },
      },
      layouts: {
        tab_cash: [
          { i: 'fn_kpi_1', x: 0, y: 0, w: 3, h: 3 },
          { i: 'fn_kpi_2', x: 3, y: 0, w: 3, h: 3 },
          { i: 'fn_kpi_3', x: 0, y: 3, w: 3, h: 3 },
          { i: 'fn_kpi_4', x: 3, y: 3, w: 3, h: 3 },
          { i: 'fn_variance', x: 6, y: 0, w: 6, h: 6 },
          { i: 'fn_mix', x: 0, y: 6, w: 4, h: 5 },
          { i: 'fn_gauge', x: 4, y: 6, w: 4, h: 5 },
          { i: 'fn_insight', x: 8, y: 6, w: 4, h: 5 },
        ],
        tab_vendors: [{ i: 'fn_table', x: 0, y: 0, w: 12, h: 7 }],
      },
      datasets: {
        records: profile?.sampleRows.slice(0, 200) || [
          { vendor: 'Amazon Web Services', department: 'Cloud Infra', monthly: 118000, budget: 126000, variance_pct: -6.3, status: 'Optimal' },
          { vendor: 'Rippling Payroll', department: 'G&A', monthly: 740000, budget: 745000, variance_pct: -0.7, status: 'Healthy' },
          { vendor: 'Snowflake Data Cloud', department: 'Cloud Infra', monthly: 39200, budget: 28000, variance_pct: 40.0, status: 'Watch' },
          { vendor: 'Google Ads', department: 'Sales & GTM', monthly: 94000, budget: 90000, variance_pct: 4.4, status: 'Healthy' },
          { vendor: 'Datadog Observability', department: 'Engineering', monthly: 34800, budget: 32000, variance_pct: 8.8, status: 'Watch' },
          { vendor: 'Cooley LLP Legal', department: 'G&A', monthly: 28500, budget: 30000, variance_pct: -5.0, status: 'Optimal' },
        ],
      },
    };
  }

  if (domain === 'ops') {
    return {
      title: 'Platform SRE & Error Budget Telemetry',
      filters: [
        { id: 'flt_region', label: 'Cluster', type: 'select', field: 'cluster', options: ['us-east-1', 'us-west-2', 'eu-central-1', 'ap-southeast-1'] },
        { id: 'flt_search', label: 'Search Services', type: 'search', field: '__search__' },
      ],
      tabs: [
        {
          id: 'tab_telemetry',
          label: 'Live Telemetry',
          icon: 'activity',
          purpose: 'Dense command center tracking SLO compliance, latency, and incident peaks.',
          widgets: [
            { id: 'op_kpi_1', title: kpiOverride?.[0] || 'Platform Uptime SLO', type: 'kpi_card', sizeHint: 'sm', rationale: '30-day rolling availability.' },
            { id: 'op_kpi_2', title: kpiOverride?.[1] || 'P95 API Latency', type: 'kpi_card', sizeHint: 'sm', rationale: 'Edge gateway response time.' },
            { id: 'op_kpi_3', title: kpiOverride?.[2] || 'MTTR', type: 'kpi_card', sizeHint: 'sm', rationale: 'Mean time to recovery.' },
            { id: 'op_kpi_4', title: kpiOverride?.[3] || 'Open SEV-1/2 Alerts', type: 'kpi_card', sizeHint: 'sm', rationale: 'Active pager load.' },
            { id: 'op_trend', title: 'Throughput (req/s) vs P95 Latency', type: 'area', sizeHint: 'lg', rationale: 'Correlates load spikes with tail latency.' },
            { id: 'op_heatmap', title: 'Error Rate Burst Heatmap', type: 'heatmap', sizeHint: 'md', rationale: 'UTC incident concentration.' },
            { id: 'op_insight', title: 'On-Call Incident Triage', type: 'insight_card', sizeHint: 'md', rationale: 'Immediate remediation checklist.' },
            { id: 'op_bar', title: 'P95 Latency by Microservice', type: 'horizontal_bar', sizeHint: 'md', rationale: 'Slowest production services.' },
          ],
        },
        {
          id: 'tab_services',
          label: 'Service Catalog',
          icon: 'table-2',
          purpose: 'SLO health per microservice, error budget remaining, and owner.',
          widgets: [
            { id: 'op_radar', title: 'Reliability Readiness Radar', type: 'radar', sizeHint: 'md', rationale: 'Scores alerting, failover, and runbook maturity.' },
            { id: 'op_gauge', title: 'Error Budget Remaining', type: 'gauge', sizeHint: 'md', rationale: 'Monthly 99.95% SLO budget.' },
            { id: 'op_table', title: 'Production Service SLO Matrix', type: 'data_table', sizeHint: 'full', rationale: 'Owner, uptime, latency, and pager count.' },
          ],
        },
      ],
      widgets: {
        op_kpi_1: { id: 'op_kpi_1', type: 'kpi_card', title: kpiOverride?.[0] || 'Platform Uptime SLO', value: 99.96, format: 'percent', delta: 0.04, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'target 99.95% rolling 30d', sparkline: [99.91, 99.92, 99.94, 99.95, 99.96], status: 'positive' },
        op_kpi_2: { id: 'op_kpi_2', type: 'kpi_card', title: kpiOverride?.[1] || 'P95 API Latency', value: 68, format: 'integer', unit: 'ms', delta: -14.2, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'vs 79 ms prior week', sparkline: [84, 81, 79, 74, 71, 68], status: 'positive' },
        op_kpi_3: { id: 'op_kpi_3', type: 'kpi_card', title: kpiOverride?.[2] || 'MTTR', value: 11.4, format: 'number', unit: 'min', delta: -21.0, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'automated rollback enabled', sparkline: [16, 15, 14, 13, 12, 11.4], status: 'positive' },
        op_kpi_4: { id: 'op_kpi_4', type: 'kpi_card', title: kpiOverride?.[3] || 'Open SEV-1/2 Alerts', value: 2, format: 'integer', delta: 1.0, deltaDirection: 'up', goodDirection: 'down', comparisonLabel: 'stripe-webhook-worker lag', sparkline: [1, 0, 1, 2, 1, 2], status: 'warning' },
        op_trend: {
          id: 'op_trend',
          type: 'area',
          title: 'Throughput (req/s) vs Capacity Cap',
          subtitle: 'Peak hourly RPS across global edge',
          xKey: 'hour',
          series: [
            { key: 'rps', label: 'Requests / sec', type: 'area' },
            { key: 'cap', label: 'Autoscale Target', type: 'line' },
          ],
          smooth: true,
          showLegend: true,
          format: 'integer',
          inlineData: [
            { hour: '00:00', rps: 1420, cap: 2400 },
            { hour: '04:00', rps: 1210, cap: 2400 },
            { hour: '08:00', rps: 2180, cap: 2800 },
            { hour: '12:00', rps: 3120, cap: 3400 },
            { hour: '16:00', rps: 2940, cap: 3400 },
            { hour: '20:00', rps: 1980, cap: 2800 },
          ],
        },
        op_heatmap: {
          id: 'op_heatmap',
          type: 'heatmap',
          title: '5xx Error Burst Heatmap',
          subtitle: 'Count of error spikes by UTC window',
          xLabels: ['00h', '06h', '12h', '18h'],
          yLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
          min: 0,
          max: 12,
          matrix: [
            [0, 0, 1], [1, 0, 3], [2, 0, 9], [3, 0, 4],
            [0, 1, 0], [1, 1, 2], [2, 1, 5], [3, 1, 2],
            [0, 2, 1], [1, 2, 4], [2, 2, 11], [3, 2, 6],
            [0, 3, 2], [1, 3, 3], [2, 3, 7], [3, 3, 3],
            [0, 4, 0], [1, 4, 2], [2, 4, 8], [3, 4, 5],
          ],
        },
        op_insight: {
          id: 'op_insight',
          type: 'insight_card',
          title: 'On-Call Incident Triage',
          tone: 'warning',
          headline: 'stripe-webhook-worker queue lag spiked 3x during Wed 12:00 UTC billing batch',
          summary: `Aligned with "${outcomeNote.slice(0, 95)}": scaling consumer concurrency from 8 → 20 pods restores <2s drain time and protects error budget.`,
          highlights: [
            'edge-gateway and auth-token-svc maintained 99.99% uptime with zero SEV-1 alerts.',
            'pg-primary-us-east CPU hit 78% during analytics vacuum job.',
          ],
          recommendedActions: [
            'Bump stripe-webhook-worker HPA maxReplicas to 24.',
            'Move nightly pg_stat maintenance off peak billing hours.',
          ],
        },
        op_bar: {
          id: 'op_bar',
          type: 'horizontal_bar',
          title: 'P95 Latency by Microservice',
          subtitle: 'Milliseconds (lower is faster)',
          xKey: 'service',
          series: [{ key: 'p95', label: 'P95 ms' }],
          format: 'integer',
          inlineData: [
            { service: 'stripe-webhook-worker', p95: 194 },
            { service: 'search-indexer-eu', p95: 142 },
            { service: 'billing-ledger-api', p95: 88 },
            { service: 'auth-token-svc', p95: 36 },
            { service: 'edge-gateway', p95: 19 },
          ],
        },
        op_radar: {
          id: 'op_radar',
          type: 'radar',
          title: 'Reliability Readiness Radar',
          indicators: [
            { name: 'Alerting', max: 100 },
            { name: 'Runbooks', max: 100 },
            { name: 'Failover', max: 100 },
            { name: 'Chaos Test', max: 100 },
            { name: 'Tracing', max: 100 },
          ],
          series: [
            { name: 'Core APIs', values: [92, 85, 88, 68, 94] },
            { name: 'Workers', values: [78, 72, 65, 52, 81] },
          ],
        },
        op_gauge: { id: 'op_gauge', type: 'gauge', title: 'Error Budget Remaining', subtitle: '30-day rolling SLO allowance', value: 74.2, min: 0, max: 100, target: 50, label: 'Remaining', format: 'percent' },
        op_table: {
          id: 'op_table',
          type: 'data_table',
          title: 'Production Service SLO Matrix',
          datasetKey: 'records',
          columns: [
            { key: 'service', label: 'Service', sortable: true },
            { key: 'cluster', label: 'Cluster', sortable: true },
            { key: 'owner', label: 'Team', sortable: true },
            { key: 'uptime', label: 'Uptime', format: 'percent', align: 'right', sortable: true },
            { key: 'p95_ms', label: 'P95 (ms)', format: 'integer', align: 'right', sortable: true },
            { key: 'alerts', label: 'Alerts', format: 'integer', align: 'right', sortable: true },
            { key: 'status', label: 'Health', badge: true, sortable: true },
          ],
          pageSize: 8,
          searchable: true,
          defaultSortKey: 'p95_ms',
          defaultSortDir: 'desc',
        },
      },
      layouts: {
        tab_telemetry: [
          { i: 'op_kpi_1', x: 0, y: 0, w: 3, h: 3 },
          { i: 'op_kpi_2', x: 3, y: 0, w: 3, h: 3 },
          { i: 'op_kpi_3', x: 6, y: 0, w: 3, h: 3 },
          { i: 'op_kpi_4', x: 9, y: 0, w: 3, h: 3 },
          { i: 'op_trend', x: 0, y: 3, w: 8, h: 5 },
          { i: 'op_heatmap', x: 8, y: 3, w: 4, h: 5 },
          { i: 'op_insight', x: 0, y: 8, w: 6, h: 5 },
          { i: 'op_bar', x: 6, y: 8, w: 6, h: 5 },
        ],
        tab_services: [
          { i: 'op_radar', x: 0, y: 0, w: 6, h: 5 },
          { i: 'op_gauge', x: 6, y: 0, w: 6, h: 5 },
          { i: 'op_table', x: 0, y: 5, w: 12, h: 6 },
        ],
      },
      datasets: {
        records: profile?.sampleRows.slice(0, 200) || [
          { service: 'edge-gateway', cluster: 'us-east-1', owner: 'Edge Team', uptime: 99.99, p95_ms: 19, alerts: 0, status: 'Optimal' },
          { service: 'auth-token-svc', cluster: 'us-west-2', owner: 'Identity', uptime: 99.98, p95_ms: 36, alerts: 0, status: 'Optimal' },
          { service: 'stripe-webhook-worker', cluster: 'us-east-1', owner: 'Billing', uptime: 99.84, p95_ms: 194, alerts: 2, status: 'Watch' },
          { service: 'search-indexer-eu', cluster: 'eu-central-1', owner: 'Discovery', uptime: 99.91, p95_ms: 142, alerts: 1, status: 'Healthy' },
          { service: 'pg-primary-us-east', cluster: 'us-east-1', owner: 'Data Infra', uptime: 99.96, p95_ms: 52, alerts: 0, status: 'Healthy' },
        ],
      },
    };
  }

  if (domain === 'ecommerce') {
    return {
      title: 'Apex Workspace — D2C Growth & Merchandising',
      filters: [
        { id: 'flt_channel', label: 'Channel', type: 'select', field: 'channel', options: ['Klaviyo Email', 'Google Shopping', 'TikTok Shop', 'Organic SEO'] },
        { id: 'flt_search', label: 'Search SKUs', type: 'search', field: '__search__' },
      ],
      tabs: [
        {
          id: 'tab_conversion',
          label: 'Funnel & ROAS',
          icon: 'bar-chart-3',
          purpose: 'Checkout drop-off paired with channel ROAS efficiency.',
          widgets: [
            { id: 'ec_funnel', title: 'Storefront Checkout Funnel', type: 'funnel', sizeHint: 'md', rationale: 'Pinpoints cart abandonment leverage.' },
            { id: 'ec_scatter', title: 'Ad Spend vs Blended ROAS', type: 'scatter', sizeHint: 'lg', rationale: 'Surfaces highest-return paid channels.' },
            { id: 'ec_kpi_1', title: kpiOverride?.[0] || 'Monthly GMV', type: 'kpi_card', sizeHint: 'sm', rationale: 'Gross merchandise value.' },
            { id: 'ec_kpi_2', title: kpiOverride?.[1] || 'Conversion Rate', type: 'kpi_card', sizeHint: 'sm', rationale: 'Session to order %.' },
            { id: 'ec_kpi_3', title: kpiOverride?.[2] || 'Average Order Value', type: 'kpi_card', sizeHint: 'sm', rationale: 'Basket size.' },
            { id: 'ec_kpi_4', title: kpiOverride?.[3] || 'Repeat Buyer Share', type: 'kpi_card', sizeHint: 'sm', rationale: 'Retention health.' },
            { id: 'ec_insight', title: 'Growth Experiment Readout', type: 'insight_card', sizeHint: 'full', rationale: 'Next channel reallocation moves.' },
          ],
        },
        {
          id: 'tab_skus',
          label: 'SKU Catalog',
          icon: 'table-2',
          purpose: 'Top workspace hardware SKUs by margin, sell-through, and channel.',
          widgets: [
            { id: 'ec_sku_bar', title: 'Top SKUs by Revenue ($K)', type: 'horizontal_bar', sizeHint: 'full', rationale: 'Hero hardware products driving volume.' },
            { id: 'ec_table', title: 'SKU & Channel Order Ledger', type: 'data_table', sizeHint: 'full', rationale: 'Inventory velocity and margin per SKU.' },
          ],
        },
      ],
      widgets: {
        ec_funnel: {
          id: 'ec_funnel',
          type: 'funnel',
          title: 'Storefront Checkout Funnel',
          subtitle: 'Trailing 30 days across mobile & desktop',
          nameKey: 'stage',
          valueKey: 'sessions',
          format: 'compact',
          inlineData: [
            { stage: 'Product Visits', sessions: 142000 },
            { stage: 'Add to Cart', sessions: 26800 },
            { stage: 'Checkout Start', sessions: 11900 },
            { stage: 'Order Completed', sessions: 6240 },
          ],
        },
        ec_scatter: {
          id: 'ec_scatter',
          type: 'scatter',
          title: 'Ad Spend vs Blended ROAS',
          subtitle: 'Bubble size = attributed orders',
          xKey: 'spend',
          yKey: 'roas',
          sizeKey: 'orders',
          groupKey: 'channel',
          labelKey: 'campaign',
          xLabel: 'Spend ($K)',
          yLabel: 'ROAS (x)',
          inlineData: [
            { spend: 12, roas: 6.8, orders: 44, channel: 'Klaviyo Email', campaign: 'Post-Purchase Flow' },
            { spend: 48, roas: 4.1, orders: 62, channel: 'Google Shopping', campaign: 'ErgoDesk Non-Brand' },
            { spend: 34, roas: 3.4, orders: 48, channel: 'TikTok Shop', campaign: 'Desk Setup Creators' },
            { spend: 21, roas: 4.9, orders: 36, channel: 'Google Shopping', campaign: 'StudioMic Brand' },
            { spend: 16, roas: 5.4, orders: 28, channel: 'Organic SEO', campaign: 'Ergonomic Guides' },
          ],
        },
        ec_kpi_1: { id: 'ec_kpi_1', type: 'kpi_card', title: kpiOverride?.[0] || 'Monthly GMV', value: 984000, format: 'currency', delta: 22.4, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'vs $804K prior month', sparkline: [680, 710, 760, 804, 892, 984], status: 'positive' },
        ec_kpi_2: { id: 'ec_kpi_2', type: 'kpi_card', title: kpiOverride?.[1] || 'Conversion Rate', value: 4.4, format: 'percent', delta: 0.6, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'mobile CVR jumped to 3.9%', sparkline: [3.6, 3.7, 3.9, 4.1, 4.2, 4.4], status: 'positive' },
        ec_kpi_3: { id: 'ec_kpi_3', type: 'kpi_card', title: kpiOverride?.[2] || 'Average Order Value', value: 158, format: 'currency', delta: 8.5, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'bundle attach at 31%', sparkline: [139, 142, 146, 149, 154, 158], status: 'positive' },
        ec_kpi_4: { id: 'ec_kpi_4', type: 'kpi_card', title: kpiOverride?.[3] || 'Repeat Buyer Share', value: 36.8, format: 'percent', delta: -1.2, deltaDirection: 'down', goodDirection: 'up', comparisonLabel: 'target 40.0%', sparkline: [39.1, 38.6, 38.0, 37.6, 37.1, 36.8], status: 'warning' },
        ec_insight: {
          id: 'ec_insight',
          type: 'insight_card',
          title: 'Growth Experiment Readout',
          tone: 'positive',
          headline: 'Klaviyo post-purchase flows returned 6.8x ROAS while bundling lifted AOV to $158',
          summary: `For "${outcomeNote.slice(0, 100)}": reallocate 15% of broad TikTok Shop budget into StudioMic + AeroLamp creator bundles.`,
          highlights: [
            'ErgoDesk Walnut Pro drove $284K in gross revenue at 44% net margin.',
            'Apple Pay express checkout cut mobile cart drop-off by 11%.',
          ],
          recommendedActions: [
            'Launch 60-day accessory replenishment email to repeat buyers.',
            'Expand Google Shopping exact-match budget on StudioMic X2.',
          ],
        },
        ec_sku_bar: {
          id: 'ec_sku_bar',
          type: 'horizontal_bar',
          title: 'Top SKUs by Revenue ($K)',
          xKey: 'sku',
          series: [{ key: 'rev', label: 'Revenue ($K)' }],
          format: 'currency',
          inlineData: [
            { sku: 'ErgoDesk Walnut Pro', rev: 284 },
            { sku: 'StudioMic X2', rev: 212 },
            { sku: 'AeroLamp Mini', rev: 168 },
            { sku: 'MagDock Hub 4K', rev: 146 },
            { sku: 'CableTray Matte Black', rev: 94 },
          ],
        },
        ec_table: {
          id: 'ec_table',
          type: 'data_table',
          title: 'SKU & Channel Order Ledger',
          datasetKey: 'records',
          columns: [
            { key: 'sku', label: 'SKU', sortable: true },
            { key: 'channel', label: 'Channel', sortable: true },
            { key: 'orders', label: 'Orders', format: 'integer', align: 'right', sortable: true },
            { key: 'revenue', label: 'Revenue', format: 'currency', align: 'right', sortable: true },
            { key: 'margin', label: 'Margin %', format: 'percent', align: 'right', sortable: true },
            { key: 'status', label: 'Stock', badge: true, sortable: true },
          ],
          pageSize: 8,
          searchable: true,
          defaultSortKey: 'revenue',
          defaultSortDir: 'desc',
        },
      },
      layouts: {
        tab_conversion: [
          { i: 'ec_funnel', x: 0, y: 0, w: 5, h: 6 },
          { i: 'ec_scatter', x: 5, y: 0, w: 7, h: 6 },
          { i: 'ec_kpi_1', x: 0, y: 6, w: 3, h: 3 },
          { i: 'ec_kpi_2', x: 3, y: 6, w: 3, h: 3 },
          { i: 'ec_kpi_3', x: 6, y: 6, w: 3, h: 3 },
          { i: 'ec_kpi_4', x: 9, y: 6, w: 3, h: 3 },
          { i: 'ec_insight', x: 0, y: 9, w: 12, h: 4 },
        ],
        tab_skus: [
          { i: 'ec_sku_bar', x: 0, y: 0, w: 12, h: 5 },
          { i: 'ec_table', x: 0, y: 5, w: 12, h: 6 },
        ],
      },
      datasets: {
        records: profile?.sampleRows.slice(0, 200) || [
          { sku: 'ErgoDesk Walnut Pro', channel: 'Google Shopping', orders: 412, revenue: 284000, margin: 44.2, status: 'Optimal' },
          { sku: 'StudioMic X2', channel: 'TikTok Shop', orders: 1092, revenue: 212000, margin: 51.8, status: 'Healthy' },
          { sku: 'AeroLamp Mini', channel: 'Klaviyo Email', orders: 1410, revenue: 168000, margin: 58.4, status: 'Optimal' },
          { sku: 'MagDock Hub 4K', channel: 'Organic SEO', orders: 760, revenue: 146000, margin: 48.1, status: 'Healthy' },
          { sku: 'CableTray Matte Black', channel: 'Klaviyo Email', orders: 1580, revenue: 94000, margin: 64.5, status: 'Watch' },
        ],
      },
    };
  }

  // Default: SaaS Executive Briefing (hero narrative + 3 stacked KPIs!)
  return {
    title: 'Northstar B2B — Revenue & Board Brief',
    filters: [
      { id: 'flt_segment', label: 'Segment', type: 'select', field: 'segment', options: ['Enterprise', 'Mid-Market', 'SMB'] },
      { id: 'flt_search', label: 'Search Accounts', type: 'search', field: '__search__' },
    ],
    tabs: [
      {
        id: 'tab_board',
        label: 'Board Summary',
        icon: 'layout-dashboard',
        purpose: 'Executive narrative paired with core revenue KPIs and target pacing.',
        widgets: [
          { id: 'sa_insight', title: 'CEO Board Narrative', type: 'insight_card', sizeHint: 'lg', rationale: 'Leads with concrete decision narrative.' },
          { id: 'sa_kpi_1', title: kpiOverride?.[0] || 'Annual Recurring Revenue', type: 'kpi_card', sizeHint: 'sm', rationale: 'Headline subscription scale.' },
          { id: 'sa_kpi_2', title: kpiOverride?.[1] || 'Net Revenue Retention', type: 'kpi_card', sizeHint: 'sm', rationale: 'Expansion vs churn health.' },
          { id: 'sa_kpi_3', title: kpiOverride?.[2] || 'Logo Churn Rate', type: 'kpi_card', sizeHint: 'sm', rationale: 'Customer retention discipline.' },
          { id: 'sa_trend', title: 'MRR Trajectory & AI Add-On Attach', type: 'area', sizeHint: 'lg', rationale: 'Growth momentum by revenue type.' },
          { id: 'sa_gauge', title: 'FY ARR Target Attainment', type: 'gauge', sizeHint: 'md', rationale: 'Pacing toward $5.0M goal.' },
        ],
      },
      {
        id: 'tab_expansion',
        label: 'Accounts & Mix',
        icon: 'table-2',
        purpose: 'Named customer health, segment revenue share, and expansion renewals.',
        widgets: [
          { id: 'sa_donut', title: 'ARR by Customer Segment', type: 'donut', sizeHint: 'md', rationale: 'Enterprise concentration.' },
          { id: 'sa_bar', title: 'Top Expansion Accounts ($K MRR)', type: 'horizontal_bar', sizeHint: 'lg', rationale: 'Named expansion leaders.' },
          { id: 'sa_table', title: 'Key Account Health Ledger', type: 'data_table', sizeHint: 'full', rationale: 'Spot renewal risk and expansion champions.' },
        ],
      },
    ],
    widgets: {
      sa_insight: {
        id: 'sa_insight',
        type: 'insight_card',
        title: 'CEO Board Narrative',
        subtitle: 'Q4 board pack synthesis',
        tone: 'positive',
        headline: 'ARR crossed $4.54M (+28.4% YoY) as AI Copilot attach lifted NRR to 118.4%',
        summary: `Centered on "${outcomeNote.slice(0, 110)}": Enterprise renewals carry 98% retention, while Fjord Analytics ($16.2K MRR) needs executive intervention before February renewal.`,
        highlights: [
          'Lumen FinTech expanded seats + AI add-on (+29.5% QoQ to $44.1K MRR).',
          'AI Copilot add-on contributed $640K net new ARR across 412 teams.',
          'Gross margin remains 81.2% with 13.4 months CAC payback.',
        ],
        recommendedActions: [
          'Schedule QBR with Fjord Analytics VP Ops to address adoption dip (health 61).',
          'Fund 2 EMEA Enterprise AEs targeting Germany & Nordic manufacturing.',
        ],
      },
      sa_kpi_1: { id: 'sa_kpi_1', type: 'kpi_card', title: kpiOverride?.[0] || 'Annual Recurring Revenue', value: 4536000, format: 'currency', delta: 28.4, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'vs $3.53M prior year', sparkline: [2980, 3210, 3530, 3840, 4190, 4536], status: 'positive' },
      sa_kpi_2: { id: 'sa_kpi_2', type: 'kpi_card', title: kpiOverride?.[1] || 'Net Revenue Retention', value: 118.4, format: 'percent', delta: 4.2, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: 'top-quartile B2B SaaS', sparkline: [112, 113.5, 115, 116.2, 117.4, 118.4], status: 'positive' },
      sa_kpi_3: { id: 'sa_kpi_3', type: 'kpi_card', title: kpiOverride?.[2] || 'Logo Churn Rate', value: 2.1, format: 'percent', delta: -0.6, deltaDirection: 'down', goodDirection: 'down', comparisonLabel: 'vs 2.7% last quarter', sparkline: [3.1, 2.9, 2.7, 2.5, 2.3, 2.1], status: 'positive' },
      sa_trend: {
        id: 'sa_trend',
        type: 'area',
        title: 'MRR Trajectory & AI Add-On Attach',
        subtitle: 'Monthly recurring revenue ($K)',
        xKey: 'month',
        series: [
          { key: 'base', label: 'Core MRR ($K)', type: 'area' },
          { key: 'ai', label: 'AI Add-On ($K)', type: 'area' },
        ],
        stacked: true,
        smooth: true,
        showLegend: true,
        format: 'currency',
        inlineData: [
          { month: 'Jul', base: 294, ai: 24 },
          { month: 'Aug', base: 306, ai: 31 },
          { month: 'Sep', base: 318, ai: 38 },
          { month: 'Oct', base: 331, ai: 45 },
          { month: 'Nov', base: 342, ai: 51 },
          { month: 'Dec', base: 356, ai: 58 },
        ],
      },
      sa_gauge: { id: 'sa_gauge', type: 'gauge', title: 'FY ARR Target Attainment', subtitle: 'Pacing vs $5.0M board plan', value: 90.7, min: 0, max: 100, target: 88, label: 'Of FY Plan', format: 'percent' },
      sa_donut: {
        id: 'sa_donut',
        type: 'donut',
        title: 'ARR by Customer Segment',
        nameKey: 'segment',
        valueKey: 'arr',
        centerLabel: 'Total ARR',
        format: 'currency',
        inlineData: [
          { segment: 'Enterprise', arr: 2340000 },
          { segment: 'Mid-Market', arr: 1410000 },
          { segment: 'SMB', arr: 786000 },
        ],
      },
      sa_bar: {
        id: 'sa_bar',
        type: 'horizontal_bar',
        title: 'Top Expansion Accounts ($K MRR)',
        xKey: 'account',
        series: [{ key: 'mrr', label: 'MRR ($K)' }],
        format: 'currency',
        inlineData: [
          { account: 'Lumen FinTech', mrr: 44.1 },
          { account: 'Northstar Logistics', mrr: 42.5 },
          { account: 'Helios Cloud Systems', mrr: 38.2 },
          { account: 'Meridian BioLabs', mrr: 31.8 },
          { account: 'Kestrel Robotics', mrr: 19.4 },
        ],
      },
      sa_table: {
        id: 'sa_table',
        type: 'data_table',
        title: 'Key Account Health Ledger',
        datasetKey: 'records',
        columns: [
          { key: 'account', label: 'Account', sortable: true },
          { key: 'segment', label: 'Segment', sortable: true },
          { key: 'region', label: 'Market', sortable: true },
          { key: 'mrr', label: 'MRR', format: 'currency', align: 'right', sortable: true },
          { key: 'growth', label: 'QoQ %', format: 'percent', align: 'right', sortable: true },
          { key: 'health', label: 'Health', format: 'integer', align: 'right', sortable: true },
          { key: 'status', label: 'Status', badge: true, sortable: true },
        ],
        pageSize: 8,
        searchable: true,
        defaultSortKey: 'mrr',
        defaultSortDir: 'desc',
      },
    },
    layouts: {
      tab_board: [
        { i: 'sa_insight', x: 0, y: 0, w: 7, h: 6 },
        { i: 'sa_kpi_1', x: 7, y: 0, w: 5, h: 2 },
        { i: 'sa_kpi_2', x: 7, y: 2, w: 5, h: 2 },
        { i: 'sa_kpi_3', x: 7, y: 4, w: 5, h: 2 },
        { i: 'sa_trend', x: 0, y: 6, w: 8, h: 5 },
        { i: 'sa_gauge', x: 8, y: 6, w: 4, h: 5 },
      ],
      tab_expansion: [
        { i: 'sa_donut', x: 0, y: 0, w: 5, h: 5 },
        { i: 'sa_bar', x: 5, y: 0, w: 7, h: 5 },
        { i: 'sa_table', x: 0, y: 5, w: 12, h: 6 },
      ],
    },
    datasets: {
      records: profile?.sampleRows.slice(0, 200) || [
        { account: 'Lumen FinTech', segment: 'Enterprise', region: 'Singapore', mrr: 44100, growth: 29.5, health: 96, status: 'Optimal' },
        { account: 'Northstar Logistics', segment: 'Enterprise', region: 'United States', mrr: 42500, growth: 18.4, health: 94, status: 'Optimal' },
        { account: 'Helios Cloud Systems', segment: 'Enterprise', region: 'United Kingdom', mrr: 38200, growth: 14.2, health: 91, status: 'Healthy' },
        { account: 'Meridian BioLabs', segment: 'Mid-Market', region: 'Canada', mrr: 31800, growth: 9.6, health: 83, status: 'Healthy' },
        { account: 'Kestrel Robotics', segment: 'Mid-Market', region: 'Germany', mrr: 19400, growth: 24.8, health: 89, status: 'Optimal' },
        { account: 'Fjord Analytics', segment: 'Mid-Market', region: 'Sweden', mrr: 16200, growth: -2.4, health: 61, status: 'At Risk' },
      ],
    },
  };
}

export function generateDemoPlan(brief: DashboardBrief, profile?: DatasetProfile): DashboardPlan {
  const buildDashboardSubtitle = (fallbackPurpose?: string): string => {
    const outcome = brief.outcome?.trim();
    const intent = brief.intent?.trim();
    const lead = outcome || intent || fallbackPurpose || `${brief.purpose} for ${brief.audience}`;
    const meta = `${brief.purpose} · For ${brief.audience}`;
    return lead.includes(brief.audience) ? `${brief.purpose} · ${lead}` : `${meta} · ${lead}`;
  };

  const extra = matchExtraDemoBlueprint(brief, profile);
  if (extra) {
    const title = profile
      ? `${profile.filename.replace(/\.(csv|json|tsv)$/i, '').replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} Studio`
      : extra.title;
    return collapsePlanToSingleView({
      title,
      subtitle: buildDashboardSubtitle(extra.tabs[0]?.purpose),
      recommendedTheme: brief.preferredTheme !== 'auto' ? brief.preferredTheme : extra.themeId,
      themeRationale:
        brief.preferredTheme !== 'auto'
          ? `Using your selected ${THEMES[brief.preferredTheme].name} theme.`
          : extra.themeRationale,
      layoutArchetype: extra.archetype,
      archetypeRationale: extra.archetypeRationale,
      density: brief.density,
      filters: profile ? buildFiltersFromProfile(profile) : extra.filters,
      tabs: extra.tabs,
    });
  }

  const domain = detectDomain(brief);
  const { themeId, rationale: themeRationale } = pickTheme(brief, domain);
  const { archetype, rationale: archetypeRationale } = pickArchetype(brief, domain);
  const blueprint = buildDomainBlueprint(brief, domain, profile);

  const title = profile
    ? `${profile.filename.replace(/\.(csv|json|tsv)$/i, '').replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} Studio`
    : blueprint.title;

  return collapsePlanToSingleView({
    title,
    subtitle: buildDashboardSubtitle(blueprint.tabs[0]?.purpose),
    recommendedTheme: themeId,
    themeRationale,
    layoutArchetype: archetype,
    archetypeRationale,
    density: brief.density,
    filters: profile ? buildFiltersFromProfile(profile) : blueprint.filters,
    tabs: blueprint.tabs,
  });
}

export function generateDemoDashboard(
  brief: DashboardBrief,
  plan: DashboardPlan,
  profile?: DatasetProfile
): DashboardSpec {
  const extra = matchExtraDemoBlueprint(brief, profile);
  const domain = detectDomain(brief);
  const blueprint = extra ?? buildDomainBlueprint(brief, domain, profile);
  const now = new Date().toISOString();

  // Index preset layout dimensions from every blueprint tab so merged single-page layouts keep crisp sizes
  const layoutByWidgetId = new Map<string, GridItem>();
  for (const items of Object.values(blueprint.layouts)) {
    for (const item of items) {
      if (!layoutByWidgetId.has(item.i)) layoutByWidgetId.set(item.i, item);
    }
  }

  const tabs: DashboardTab[] = plan.tabs.map((planTab) => {
    // Materialize supplemental tabs straight from the 260 researched domain presets
    if (planTab.id.startsWith('tab_x_') || planTab.widgets.some((w) => w.id.startsWith('vx_'))) {
      return materializeSupplementalTab(planTab, plan.title, brief.context);
    }

    const widgets: WidgetSpec[] = planTab.widgets.map((pw) => {
      const id = pw.id;
      const subtitle = pw.rationale?.trim() || undefined;
      const existing = blueprint.widgets[pw.id];
      if (pw.type === 'tremor_block') {
        const resolvedId = resolveTremorBlockId(pw.blockId, pw.title) ?? 'kpi_goal_card';
        const meta = getTremorBlockMeta(resolvedId);
        const dataExtras: Record<string, unknown> = {};
        if (existing) {
          if ('format' in existing && existing.format) dataExtras.format = existing.format;
          if ('unit' in existing && existing.unit) dataExtras.unit = existing.unit;
          if ('datasetKey' in existing && existing.datasetKey) dataExtras.datasetKey = existing.datasetKey;
          if ('value' in existing && existing.value !== undefined) dataExtras.value = existing.value;
          if ('target' in existing && existing.target !== undefined) dataExtras.target = existing.target;
          if ('delta' in existing && existing.delta !== undefined) dataExtras.delta = existing.delta;
          if ('deltaLabel' in existing && existing.deltaLabel) dataExtras.deltaLabel = existing.deltaLabel;
          if ('comparisonLabel' in existing && existing.comparisonLabel) dataExtras.comparisonLabel = existing.comparisonLabel;
          if ('sparkline' in existing && existing.sparkline) dataExtras.sparkline = existing.sparkline;
          if ('xKey' in existing && existing.xKey) dataExtras.xKey = existing.xKey;
          if ('nameKey' in existing && existing.nameKey) dataExtras.nameKey = existing.nameKey;
          if ('valueKey' in existing && existing.valueKey) dataExtras.valueKey = existing.valueKey;
          if ('series' in existing && existing.series) dataExtras.series = existing.series;
          if ('columns' in existing && existing.columns) dataExtras.columns = existing.columns;
          if ('segments' in existing && existing.segments) dataExtras.segments = existing.segments;
          if ('inlineData' in existing && existing.inlineData) dataExtras.inlineData = existing.inlineData;
        } else if (profile?.sampleRows?.length) {
          dataExtras.datasetKey = 'records';
        }
        return {
          id,
          type: 'tremor_block',
          title: pw.title || meta?.name || 'Tremor Block',
          subtitle: subtitle || existing?.subtitle || meta?.bestFor || meta?.description,
          blockId: resolvedId,
          category: meta?.category,
          ...dataExtras,
        } as WidgetSpec;
      }
      if (existing) {
        return {
          ...structuredClone(existing),
          title: pw.title,
          type: pw.type,
          subtitle: subtitle || existing.subtitle,
        } as WidgetSpec;
      }
      // Fallback for custom widgets added during Plan Review
      if (pw.type === 'kpi_card') {
        return { id, type: 'kpi_card', title: pw.title, subtitle, value: 84.2, format: 'percent', delta: 4.5, deltaDirection: 'up', goodDirection: 'up', comparisonLabel: subtitle || 'vs prior period', sparkline: [72, 75, 78, 80, 82, 84.2], status: 'positive' };
      }
      if (pw.type === 'insight_card') {
        return { id, type: 'insight_card', title: pw.title, subtitle, tone: 'info', headline: `${pw.title} highlights key upside`, summary: subtitle || `Tailored to "${brief.intent.slice(0, 120)}".`, highlights: ['Top performers outpace benchmark by 18%.'], recommendedActions: ['Review top segment drivers weekly.'] };
      }
      if (pw.type === 'gauge') {
        return { id, type: 'gauge', title: pw.title, subtitle, value: 81.5, min: 0, max: 100, target: 85, label: 'Target', format: 'percent' };
      }
      if (pw.type === 'geo_map') {
        return { id, type: 'geo_map', title: pw.title, subtitle, mapScope: 'world', mode: 'choropleth', format: 'currency', regions: [{ name: 'United States of America', value: 1840000 }, { name: 'United Kingdom', value: 490000 }, { name: 'Germany', value: 380000 }, { name: 'Canada', value: 295000 }] };
      }
      if (pw.type === 'funnel') {
        return { id, type: 'funnel', title: pw.title, subtitle, nameKey: 'stage', valueKey: 'count', format: 'integer', inlineData: [{ stage: 'Interest', count: 1800 }, { stage: 'Qualified', count: 820 }, { stage: 'Active', count: 410 }, { stage: 'Converted', count: 195 }] };
      }
      if (pw.type === 'donut' || pw.type === 'pie') {
        return { id, type: pw.type, title: pw.title, subtitle, nameKey: 'label', valueKey: 'value', format: 'compact', inlineData: [{ label: 'Primary', value: 520 }, { label: 'Secondary', value: 310 }, { label: 'Other', value: 170 }] };
      }
      if (pw.type === 'data_table') {
        return { id, type: 'data_table', title: pw.title, subtitle, datasetKey: 'records', columns: Object.keys((blueprint.datasets.records || [{}])[0] || {}).slice(0, 6).map((k) => ({ key: k, label: k, sortable: true })), pageSize: 8, searchable: true };
      }
      return { id, type: pw.type === 'horizontal_bar' || pw.type === 'line' || pw.type === 'area' ? pw.type : 'bar', title: pw.title, subtitle, xKey: 'name', series: [{ key: 'value', label: pw.suggestedMetric || 'Value' }], format: 'compact', inlineData: [{ name: 'North America', value: 420 }, { name: 'Europe', value: 295 }, { name: 'APAC', value: 210 }] };
    });

    const presetHints = widgets
      .map((w) => layoutByWidgetId.get(w.id))
      .filter((item): item is GridItem => Boolean(item));
    const organized = organizeDashboardTab(widgets, presetHints);

    return {
      id: planTab.id,
      label: planTab.label,
      icon: planTab.icon,
      description: planTab.purpose,
      widgets: organized.widgets,
      layout: organized.layout,
    };
  });

  const withGraphic = attachIndustryGraphic(
    sanitizeDashboardSpec({
      schemaVersion: '1.0',
      id: `dash_${crypto.randomBytes(5).toString('hex')}`,
      createdAt: now,
      updatedAt: now,
      title: plan.title,
      subtitle: plan.subtitle,
      themeId: plan.recommendedTheme,
      layoutArchetype: plan.layoutArchetype,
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
      datasets: blueprint.datasets,
      globalFilters: plan.filters,
      tabs,
      generatedBy: 'demo',
      model: 'demo-fallback',
    })
  );

  return {
    ...withGraphic,
    tabs: withGraphic.tabs.map((tab) => {
      const organized = organizeDashboardTab(tab.widgets, tab.layout);
      return {
        ...tab,
        widgets: organized.widgets,
        layout: organized.layout,
      };
    }),
  };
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

  for (const arch of ARCHETYPE_LIST) {
    if (lower.includes(arch.label.toLowerCase()) || lower.includes(arch.id.replace('_', ' '))) {
      next.layoutArchetype = arch.id;
      changes.push(`Set layout archetype to ${arch.label}`);
      break;
    }
  }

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

  const tab = next.tabs.find((t) => t.id === activeTabId) || next.tabs[0];
  if (/\b(add|insert|include|create|show)\b/.test(lower) && tab) {
    const id = `w_ai_${crypto.randomBytes(3).toString('hex')}`;
    const maxY = tab.layout.reduce((acc, item) => Math.max(acc, item.y + item.h), 0);
    let added: WidgetSpec | null = null;
    if (/gauge|goal|target/.test(lower)) {
      added = { id, type: 'gauge', title: 'Target Attainment', value: 82.5, min: 0, max: 100, target: 85, label: 'Of Goal', format: 'percent' };
    } else if (/funnel/.test(lower)) {
      added = { id, type: 'funnel', title: 'Conversion Pipeline', nameKey: 'stage', valueKey: 'count', format: 'integer', inlineData: [{ stage: 'Discovery', count: 2400 }, { stage: 'Engaged', count: 1120 }, { stage: 'Qualified', count: 480 }, { stage: 'Converted', count: 195 }] };
    } else if (/us map|united states/.test(lower)) {
      added = { id, type: 'geo_map', title: 'US Regional Footprint', mapScope: 'us', mode: 'choropleth', format: 'currency', regions: [{ name: 'California', value: 642000 }, { name: 'Texas', value: 488000 }, { name: 'New York', value: 412000 }, { name: 'Washington', value: 294000 }] };
    } else if (/map|geo|world|country/.test(lower)) {
      added = { id, type: 'geo_map', title: 'Global Footprint', mapScope: 'world', mode: 'choropleth', format: 'currency', regions: [{ name: 'United States of America', value: 2180000 }, { name: 'United Kingdom', value: 540000 }, { name: 'Germany', value: 410000 }, { name: 'Singapore', value: 290000 }] };
    } else if (/insight|summary|anomal/.test(lower)) {
      added = { id, type: 'insight_card', title: 'AI Anomaly Highlights', tone: 'info', headline: 'Top segment outperformed quarterly baseline by 18.4%', summary: `Added in response to: "${instruction.slice(0, 100)}".`, highlights: ['Peak activity concentrates on Tuesday–Thursday mid-day.'], recommendedActions: ['Shift focus toward highest-margin segment.'] };
    }
    if (added) {
      const meta = WIDGET_REGISTRY[added.type];
      tab.widgets.push(added);
      tab.layout.push({ i: id, x: 0, y: maxY, w: Math.min(12, meta.defaultW + 1), h: meta.defaultH, minW: meta.minW, minH: meta.minH });
      changes.push(`Added ${meta.label} ("${added.title}") to ${tab.label}`);
    }
  }

  const renameMatch = instruction.match(/(?:rename|title)\s+(?:to|as)\s+["']?([^"'\n]+)["']?/i);
  if (renameMatch?.[1]) {
    next.title = renameMatch[1].trim();
    changes.push(`Renamed dashboard to "${next.title}"`);
  }

  if (changes.length === 0 && tab) {
    const insight = tab.widgets.find((w) => w.type === 'insight_card');
    if (insight && insight.type === 'insight_card') {
      insight.highlights = [...insight.highlights.slice(0, 2), `Updated focus: "${instruction.slice(0, 90)}"`];
      changes.push(`Updated insight commentary on "${tab.label}"`);
    } else {
      changes.push('Applied note (set GEMINI_API_KEY for full free-form AI edits)');
    }
  }

  return {
    dashboard: sanitizeDashboardSpec(next),
    summary: `Done — ${changes.join('; ')}.`,
    changes,
    suggestions: [
      'Switch to Obsidian Dark and make it compact',
      'Add a target attainment gauge to this tab',
      'Add a US regional geo map',
    ],
    source: 'demo',
    model: 'demo-fallback',
  };
}
