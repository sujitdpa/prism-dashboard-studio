import type { TremorBlockTemplate } from './tremorJsx.js';

/**
 * Remaining official Tremor Blocks & Tremor Raw dashboard UI patterns
 * (Data Bars, Spark Charts, Combo/Stacked/Line/Bar/Donut Charts, Tooltips,
 * Filterbar, Badges, File Upload, Empty States, Banners, Onboarding Feed,
 * Grid Lists, Billing & Usage, Table Pagination & Actions, Account Access,
 * Page Shells, Pricing Tiers, and Confirmation Dialogs).
 */
export const EXTRA_TREMOR_BLOCKS: TremorBlockTemplate[] = [
  // ── KPIs ─────────────────────────────────────────────────────────────
  {
    id: 'kpi_delta_bar_card',
    name: 'KPI DeltaBar Variance Card',
    category: 'KPIs',
    description: 'Tremor diverging DeltaBar centered at zero to show positive/negative variance vs plan.',
    addableWidget: {
      w: 4,
      h: 3,
      widget: {
        type: 'kpi_card',
        title: 'Operating Expense Variance',
        value: 842000,
        format: 'currency',
        delta: -6.4,
        deltaLabel: '-6.4% vs budget',
        deltaDirection: 'down',
        goodDirection: 'down',
        comparisonLabel: '$57K favorable variance this month',
        status: 'positive',
      },
    },
    code: `export function KpiDeltaBarCard() {
  const variance = 28; // -100 to +100 (% of bar half-width)
  const isPositive = variance >= 0;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Net Margin vs Plan</p>
      <div className="mt-1 flex items-baseline justify-between">
        <span className="text-3xl font-semibold tabular-nums tracking-tight text-slate-900 dark:text-slate-50">24.8%</span>
        <span className="text-xs font-semibold tabular-nums text-emerald-600">+2.8 pts</span>
      </div>
      <div className="relative mt-4 flex h-2.5 w-full items-center overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className={\`absolute inset-y-0 \${isPositive ? 'bg-emerald-500 rounded-r-full' : 'bg-rose-500 rounded-l-full'}\`}
          style={{ left: isPositive ? '50%' : \`\${50 - Math.abs(variance) / 2}%\`, width: \`\${Math.abs(variance) / 2}%\` }}
        />
        <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-slate-400" />
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-slate-500">
        <span>Under plan</span>
        <span>Target (0)</span>
        <span>Ahead</span>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'kpi_marker_bar_card',
    name: 'KPI MarkerBar Target Range',
    category: 'KPIs',
    description: 'Tremor MarkerBar highlighting acceptable threshold band with a live needle marker.',
    addableWidget: {
      w: 4,
      h: 3,
      widget: {
        type: 'gauge',
        title: 'Net Promoter Score Band',
        subtitle: 'Target band: 55 – 75',
        value: 68,
        min: 0,
        max: 100,
        target: 65,
        label: 'NPS',
      },
    },
    code: `export function KpiMarkerBarCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">NPS Score</p>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20">In target</span>
      </div>
      <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">68</p>
      <div className="relative mt-4 h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
        <div className="absolute inset-y-0 left-[55%] w-[20%] rounded-full bg-indigo-500/30" />
        <div className="absolute top-1/2 left-[68%] h-4 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600 ring-2 ring-white dark:ring-slate-950" />
      </div>
      <p className="mt-2 text-xs text-slate-500">Target range: 55–75 · +6 vs Q3</p>
    </div>
  );
}`,
  },

  // ── Charts ───────────────────────────────────────────────────────────
  {
    id: 'spark_chart_grid',
    name: 'SparkArea, SparkLine & SparkBar Trio',
    category: 'Charts',
    description: 'Compact Tremor micro-visualizations built for dense ticker rows and scorecards.',
    addableWidget: {
      w: 6,
      h: 3,
      widget: {
        type: 'kpi_card',
        title: 'Daily Active Workspaces',
        value: 14820,
        format: 'integer',
        delta: 11.6,
        deltaDirection: 'up',
        goodDirection: 'up',
        comparisonLabel: '14-day rolling spark trend',
        sparkline: [11800, 12100, 12650, 12900, 13400, 13950, 14210, 14820],
        status: 'positive',
      },
    },
    code: `const points = [28, 34, 31, 42, 39, 48, 54];

export function SparkChartTrio() {
  const max = Math.max(...points);
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {['Area', 'Line', 'Bar'].map((kind) => (
        <div key={kind} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-xs font-medium text-slate-500">Spark{kind}</p>
          <p className="mt-1 text-lg font-semibold tabular-nums">54.2K</p>
          {kind === 'Bar' ? (
            <div className="mt-3 flex h-10 items-end gap-1">
              {points.map((v, i) => (
                <div key={i} className="flex-1 rounded-t-xs bg-indigo-500" style={{ height: \`\${(v / max) * 100}%\` }} />
              ))}
            </div>
          ) : (
            <svg viewBox="0 0 120 36" className="mt-3 h-10 w-full" preserveAspectRatio="none">
              {kind === 'Area' && <path d="M0,26 L20,20 L40,22 L60,14 L80,16 L100,8 L120,4 L120,36 L0,36 Z" className="fill-indigo-500/15" />}
              <path d="M0,26 L20,20 L40,22 L60,14 L80,16 L100,8 L120,4" fill="none" stroke="currentColor" strokeWidth="2" className="text-indigo-600" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'combo_bar_line_card',
    name: 'Combo Chart (Bars + Trend Line)',
    category: 'Charts',
    description: 'Tremor dual-series ComboChart combining revenue bars with a margin % line overlay.',
    addableWidget: {
      w: 8,
      h: 5,
      widget: {
        type: 'bar',
        title: 'Revenue & Gross Margin Combo',
        subtitle: 'Monthly revenue bars with margin trend line',
        format: 'currency',
        xKey: 'month',
        series: [
          { key: 'revenue', label: 'Revenue', type: 'bar' },
          { key: 'target', label: 'Plan', type: 'line' },
        ],
        showLegend: true,
        inlineData: [
          { month: 'Jul', revenue: 310000, target: 295000 },
          { month: 'Aug', revenue: 342000, target: 320000 },
          { month: 'Sep', revenue: 368000, target: 350000 },
          { month: 'Oct', revenue: 394000, target: 380000 },
          { month: 'Nov', revenue: 428000, target: 405000 },
          { month: 'Dec', revenue: 462000, target: 430000 },
        ],
      },
    },
    code: `const data = [
  { month: 'Jul', rev: 310, margin: 64 },
  { month: 'Aug', rev: 342, margin: 67 },
  { month: 'Sep', rev: 368, margin: 66 },
  { month: 'Oct', rev: 394, margin: 71 },
  { month: 'Nov', rev: 428, margin: 73 },
  { month: 'Dec', rev: 462, margin: 76 },
];

export function ComboBarLineCard() {
  const max = Math.max(...data.map((d) => d.rev));
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Revenue & Margin</h3>
          <p className="text-xs text-slate-500">Dual-axis combo visualization</p>
        </div>
        <span className="text-xs font-medium text-emerald-600 tabular-nums">76% margin</span>
      </div>
      <div className="mt-5 flex h-32 items-end gap-3">
        {data.map((d) => (
          <div key={d.month} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
            <div className="w-full rounded-t-md bg-indigo-500/85" style={{ height: \`\${(d.rev / max) * 100}%\` }} />
            <span className="text-[11px] text-slate-500">{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    id: 'stacked_area_card',
    name: 'Stacked Area Composition',
    category: 'Charts',
    description: 'Tremor stacked AreaChart illustrating revenue mix evolution over time.',
    addableWidget: {
      w: 8,
      h: 5,
      widget: {
        type: 'area',
        title: 'Revenue Mix Over Time (Stacked)',
        subtitle: 'Subscriptions, usage add-ons, and services',
        format: 'currency',
        xKey: 'month',
        stacked: true,
        smooth: true,
        showLegend: true,
        series: [
          { key: 'subscriptions', label: 'Subscriptions' },
          { key: 'usage', label: 'Usage Add-ons' },
          { key: 'services', label: 'Services' },
        ],
        inlineData: [
          { month: 'Jul', subscriptions: 210000, usage: 64000, services: 28000 },
          { month: 'Aug', subscriptions: 224000, usage: 78000, services: 31000 },
          { month: 'Sep', subscriptions: 242000, usage: 89000, services: 34000 },
          { month: 'Oct', subscriptions: 258000, usage: 102000, services: 36000 },
          { month: 'Nov', subscriptions: 276000, usage: 118000, services: 41000 },
          { month: 'Dec', subscriptions: 294000, usage: 134000, services: 45000 },
        ],
      },
    },
    code: `export function StackedAreaCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">Revenue Mix (Stacked)</h3>
      <p className="text-xs text-slate-500">Subscriptions vs usage add-ons vs services</p>
      <svg viewBox="0 0 320 110" className="mt-4 h-28 w-full" preserveAspectRatio="none">
        <path d="M0,45 L64,38 L128,30 L192,22 L256,14 L320,6 L320,110 L0,110 Z" className="fill-sky-500/20" />
        <path d="M0,65 L64,58 L128,50 L192,42 L256,34 L320,24 L320,110 L0,110 Z" className="fill-indigo-500/25" />
        <path d="M0,82 L64,77 L128,72 L192,66 L256,59 L320,52 L320,110 L0,110 Z" className="fill-emerald-500/30" />
      </svg>
    </div>
  );
}`,
  },
  {
    id: 'grouped_bar_chart',
    name: 'Grouped Comparison Bar Chart',
    category: 'Charts',
    description: 'Side-by-side Tremor BarChart comparing this year vs prior year by quarter.',
    addableWidget: {
      w: 6,
      h: 5,
      widget: {
        type: 'bar',
        title: 'Bookings: 2026 vs 2025',
        subtitle: 'Quarterly closed-won comparison',
        format: 'currency',
        xKey: 'quarter',
        showLegend: true,
        series: [
          { key: 'y2026', label: '2026' },
          { key: 'y2025', label: '2025' },
        ],
        inlineData: [
          { quarter: 'Q1', y2026: 920000, y2025: 740000 },
          { quarter: 'Q2', y2026: 1180000, y2025: 890000 },
          { quarter: 'Q3', y2026: 1340000, y2025: 1020000 },
          { quarter: 'Q4', y2026: 1620000, y2025: 1240000 },
        ],
      },
    },
    code: `const quarters = [
  { label: 'Q1', curr: 58, prev: 46 },
  { label: 'Q2', curr: 74, prev: 55 },
  { label: 'Q3', curr: 84, prev: 64 },
  { label: 'Q4', curr: 100, prev: 76 },
];

export function GroupedBarCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold">Bookings YoY Comparison</h3>
      <div className="mt-4 flex h-32 items-end gap-4">
        {quarters.map((q) => (
          <div key={q.label} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
            <div className="flex items-end gap-1 w-full justify-center h-full">
              <div className="w-3 rounded-t-sm bg-slate-300 dark:bg-slate-700" style={{ height: \`\${q.prev}%\` }} />
              <div className="w-3 rounded-t-sm bg-indigo-600 dark:bg-indigo-400" style={{ height: \`\${q.curr}%\` }} />
            </div>
            <span className="text-[11px] text-slate-500">{q.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}`,
  },
  {
    id: 'multi_line_chart',
    name: 'Multi-Series Line Chart',
    category: 'Charts',
    description: 'Clean Tremor LineChart tracking actual performance against benchmark and target.',
    addableWidget: {
      w: 6,
      h: 5,
      widget: {
        type: 'line',
        title: 'API Latency: Actual vs SLO Target',
        subtitle: 'p95 response time (ms)',
        format: 'duration',
        xKey: 'day',
        smooth: true,
        showLegend: true,
        series: [
          { key: 'p95', label: 'p95 Latency' },
          { key: 'slo', label: 'SLO Limit' },
        ],
        inlineData: [
          { day: 'Mon', p95: 142, slo: 200 },
          { day: 'Tue', p95: 158, slo: 200 },
          { day: 'Wed', p95: 136, slo: 200 },
          { day: 'Thu', p95: 171, slo: 200 },
          { day: 'Fri', p95: 148, slo: 200 },
          { day: 'Sat', p95: 121, slo: 200 },
        ],
      },
    },
    code: `export function MultiLineCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">p95 Latency vs SLO</h3>
        <span className="text-xs text-emerald-600 font-medium tabular-nums">148ms avg</span>
      </div>
      <svg viewBox="0 0 320 90" className="mt-4 h-24 w-full">
        <line x1="0" y1="22" x2="320" y2="22" stroke="currentColor" strokeDasharray="4 4" className="text-amber-500" />
        <path d="M0,56 L64,46 L128,60 L192,38 L256,52 L320,66" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-indigo-600" />
      </svg>
    </div>
  );
}`,
  },
  {
    id: 'donut_chart_legend',
    name: 'Donut Chart with Ranked Legend',
    category: 'Charts',
    description: 'Signature Tremor DonutChart paired with aligned color legend and tabular shares.',
    addableWidget: {
      w: 5,
      h: 5,
      widget: {
        type: 'donut',
        title: 'Traffic Acquisition Share',
        subtitle: 'Past 30 days sessions',
        nameKey: 'channel',
        valueKey: 'sessions',
        centerLabel: 'Sessions',
        format: 'compact',
        showLegend: true,
        inlineData: [
          { channel: 'Organic Search', sessions: 142000 },
          { channel: 'Direct', sessions: 88000 },
          { channel: 'Referral', sessions: 46000 },
          { channel: 'Social', sessions: 24000 },
        ],
      },
    },
    code: `const items = [
  { label: 'Organic Search', pct: 47, color: 'text-indigo-500' },
  { label: 'Direct', pct: 29, color: 'text-emerald-500' },
  { label: 'Referral', pct: 16, color: 'text-amber-500' },
  { label: 'Social', pct: 8, color: 'text-slate-400' },
];

export function DonutLegendCard() {
  return (
    <div className="flex items-center gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="relative h-24 w-24 shrink-0 rounded-full border-[10px] border-indigo-500 flex items-center justify-center">
        <span className="text-xs font-bold tabular-nums">300K</span>
      </div>
      <ul className="flex-1 space-y-1.5 text-xs">
        {items.map((item) => (
          <li key={item.label} className="flex justify-between gap-2">
            <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
            <span className="font-semibold tabular-nums">{item.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
  },

  // ── Monitoring ───────────────────────────────────────────────────────
  {
    id: 'incident_sla_card',
    name: 'Multi-Service Incident Monitor',
    category: 'Monitoring',
    description: 'Compact Tremor status monitoring block stacking uptime trackers per core service.',
    addableWidget: {
      w: 6,
      h: 4,
      widget: {
        type: 'status_matrix',
        title: 'Core Infrastructure SLA Wall',
        subtitle: 'Live health across regional clusters',
        groupLabel: 'Clusters',
        columns: 3,
        units: [
          { id: 'c1', label: 'Payments API', subLabel: 'us-east-1', metric: '99.99%', status: 'online' },
          { id: 'c2', label: 'Auth Gateway', subLabel: 'global', metric: '99.98%', status: 'online' },
          { id: 'c3', label: 'Search Index', subLabel: 'eu-west-1', metric: '182ms p95', status: 'busy' },
          { id: 'c4', label: 'Billing Jobs', subLabel: 'worker', metric: '99.92%', status: 'online' },
          { id: 'c5', label: 'Webhooks', subLabel: 'queue', metric: '2 retries', status: 'degraded' },
          { id: 'c6', label: 'CDN Edge', subLabel: '32 PoPs', metric: '100%', status: 'online' },
        ],
      },
    },
    code: `const services = [
  { name: 'Payments API', uptime: '99.99%', status: 'Operational' },
  { name: 'Auth Gateway', uptime: '99.98%', status: 'Operational' },
  { name: 'Webhooks Queue', uptime: '99.71%', status: 'Degraded' },
];

export function IncidentSlaCard() {
  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
      {services.map((s) => (
        <div key={s.name} className="flex items-center justify-between px-4 py-3 text-xs">
          <span className="font-medium text-slate-900 dark:text-slate-100">{s.name}</span>
          <div className="flex items-center gap-3">
            <span className="tabular-nums text-slate-500">{s.uptime}</span>
            <span className={\`rounded-full px-2 py-0.5 font-medium \${s.status === 'Degraded' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}\`}>
              {s.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'progress_bar_quota',
    name: 'Resource Utilization ProgressBar Stack',
    category: 'Monitoring',
    description: 'Stacked Tremor ProgressBar meters tracking CPU, memory, and storage capacity.',
    addableWidget: {
      w: 5,
      h: 4,
      widget: {
        type: 'allocation_grid',
        title: 'Cluster Compute Utilization',
        subtitle: 'Production pool capacity allocation',
        headline: 'Memory at 82% — scale node group before Friday peak.',
        format: 'percent',
        segments: [
          { label: 'CPU Reserved', value: 64, percent: 64 },
          { label: 'Memory Active', value: 22, percent: 22 },
          { label: 'Free Headroom', value: 14, percent: 14 },
        ],
      },
    },
    code: `const meters = [
  { label: 'CPU Usage', value: 64, tone: 'bg-indigo-600' },
  { label: 'Memory Pool', value: 82, tone: 'bg-amber-500' },
  { label: 'NVMe Storage', value: 41, tone: 'bg-emerald-500' },
];

export function QuotaProgressStack() {
  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold">Cluster Capacity</h3>
      {meters.map((m) => (
        <div key={m.label} className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-300">{m.label}</span>
            <span className="font-semibold tabular-nums">{m.value}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
            <div className={\`h-full rounded-full \${m.tone}\`} style={{ width: \`\${m.value}%\` }} />
          </div>
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'chart_tooltip_showcase',
    name: 'Custom Chart Tooltip Card',
    category: 'Monitoring',
    description: 'Elevated Tremor floating tooltip pattern with color swatches, deltas, and tabular alignment.',
    code: `export function CustomChartTooltip() {
  return (
    <div className="w-60 rounded-lg border border-slate-200 bg-white text-xs shadow-lg dark:border-slate-800 dark:bg-slate-950">
      <div className="border-b border-slate-100 px-3 py-2 font-semibold text-slate-900 dark:border-slate-800 dark:text-slate-100">
        Dec 18, 2026
      </div>
      <div className="space-y-1.5 p-3">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-slate-500"><span className="h-2 w-2 rounded-full bg-indigo-500" />MRR</span>
          <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">$428,400</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-500" />Expansion</span>
          <span className="font-semibold tabular-nums text-emerald-600">+$62,100</span>
        </div>
      </div>
    </div>
  );
}`,
  },

  // ── Breakdown ────────────────────────────────────────────────────────
  {
    id: 'grid_list_workspaces',
    name: 'Workspace Grid List',
    category: 'Breakdown',
    description: 'Responsive Tremor Grid List cards displaying accounts, regions, and active status pills.',
    code: `const workspaces = [
  { name: 'Northstar Logistics', region: 'us-east', seats: 142, status: 'Active' },
  { name: 'Helios Cloud', region: 'eu-west', seats: 88, status: 'Active' },
  { name: 'Kestrel Robotics', region: 'ap-south', seats: 54, status: 'Trial' },
];

export function WorkspaceGridList() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {workspaces.map((w) => (
        <div key={w.name} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">{w.name}</p>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">{w.status}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">{w.region} · {w.seats} seats</p>
        </div>
      ))}
    </div>
  );
}`,
  },

  // ── Narrative ────────────────────────────────────────────────────────
  {
    id: 'announcement_banner',
    name: 'Dismissible Alert Banner',
    category: 'Narrative',
    description: 'Full-width Tremor Banner block for releases, quota alerts, or maintenance windows.',
    addableWidget: {
      w: 12,
      h: 3,
      widget: {
        type: 'insight_card',
        title: 'Scheduled Maintenance Notice',
        tone: 'info',
        headline: 'Zero-downtime Postgres 17 upgrade window scheduled for Sunday 02:00 UTC',
        summary: 'Read replicas remain available throughout the cutover; expected brief write pause under 8 seconds.',
        highlights: ['Rollback snapshot automated at 01:45 UTC.'],
        recommendedActions: ['Verify staging dry-run report before approving cutover.'],
      },
    },
    code: `export function AnnouncementBanner() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-xs dark:border-indigo-500/30 dark:bg-indigo-500/10">
      <p className="font-medium text-indigo-900 dark:text-indigo-200">
        Postgres 17 upgrade window scheduled Sunday 02:00 UTC — brief write pause (&lt;8s).
      </p>
      <button type="button" className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-500">
        View checklist
      </button>
    </div>
  );
}`,
  },
  {
    id: 'onboarding_feed',
    name: 'Onboarding Checklist & Activity Feed',
    category: 'Narrative',
    description: 'Tremor Onboarding & Feed timeline guiding new workspaces through activation milestones.',
    addableWidget: {
      w: 6,
      h: 5,
      widget: {
        type: 'timeline_roadmap',
        title: 'Workspace Activation Checklist',
        subtitle: '3 of 4 milestones completed',
        rangeLabel: 'Week 1 Onboarding',
        todayPct: 72,
        phases: [
          { id: 'p1', label: 'Connect Data Source', owner: 'Ops', startPct: 0, endPct: 25, progress: 100, status: 'complete' },
          { id: 'p2', label: 'Configure Team SSO', owner: 'IT', startPct: 20, endPct: 55, progress: 100, status: 'complete' },
          { id: 'p3', label: 'Publish Exec Dashboard', owner: 'BI', startPct: 45, endPct: 80, progress: 70, status: 'on_track' },
          { id: 'p4', label: 'Enable Slack Alerts', owner: 'SRE', startPct: 75, endPct: 100, progress: 0, status: 'upcoming' },
        ],
      },
    },
    code: `const steps = [
  { title: 'Connect warehouse', done: true },
  { title: 'Invite finance & ops leads', done: true },
  { title: 'Set anomaly thresholds', done: false },
];

export function OnboardingFeed() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-semibold">Getting Started (2/3)</h3>
      <ol className="mt-3 space-y-2.5 text-xs">
        {steps.map((s) => (
          <li key={s.title} className="flex items-center gap-2.5">
            <span className={\`h-4 w-4 rounded-full flex items-center justify-center text-[10px] \${s.done ? 'bg-emerald-500 text-white' : 'border border-slate-300'}\`}>
              {s.done ? '✓' : ''}
            </span>
            <span className={s.done ? 'text-slate-400 line-through' : 'font-medium text-slate-800 dark:text-slate-100'}>{s.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}`,
  },
  {
    id: 'empty_state_card',
    name: 'Actionable Empty State Card',
    category: 'Narrative',
    description: 'Clean Tremor Empty State placeholder guiding users when a view has no records yet.',
    code: `export function EmptyStateCard() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-900/40">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">No alerts triggered yet</h3>
      <p className="mt-1 max-w-xs text-xs text-slate-500">
        Create a threshold rule to get notified automatically when a metric drifts out of bounds.
      </p>
      <button type="button" className="mt-4 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white">
        Create Alert Rule
      </button>
    </div>
  );
}`,
  },

  // ── Tables ───────────────────────────────────────────────────────────
  {
    id: 'table_actions_pagination',
    name: 'Table Actions & Pagination Bar',
    category: 'Tables',
    description: 'Tremor table footer combining search, bulk action buttons, and page controls.',
    addableWidget: {
      w: 12,
      h: 5,
      widget: {
        type: 'data_table',
        title: 'Enterprise Deployment Queue',
        subtitle: 'Searchable & paginated rollout table',
        columns: [
          { key: 'service', label: 'Service', sortable: true },
          { key: 'env', label: 'Environment', sortable: true },
          { key: 'version', label: 'Release', sortable: true },
          { key: 'duration', label: 'Duration (s)', format: 'integer', align: 'right', sortable: true },
          { key: 'status', label: 'Status', badge: true, sortable: true },
        ],
        pageSize: 5,
        searchable: true,
        inlineData: [
          { service: 'edge-gateway', env: 'prod', version: 'v4.12.0', duration: 38, status: 'Complete' },
          { service: 'billing-worker', env: 'prod', version: 'v2.9.4', duration: 64, status: 'Complete' },
          { service: 'search-indexer', env: 'staging', version: 'v1.18.2', duration: 91, status: 'Pending' },
          { service: 'auth-token-svc', env: 'prod', version: 'v3.7.1', duration: 42, status: 'Active' },
        ],
      },
    },
    code: `export function TablePaginationFooter() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950">
      <span className="text-slate-500">Showing <strong className="text-slate-900 dark:text-slate-100 tabular-nums">1–10</strong> of <strong className="tabular-nums">248</strong> rows</span>
      <div className="flex items-center gap-1.5">
        <button type="button" className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium dark:border-slate-700">Previous</button>
        <button type="button" className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium dark:border-slate-700">Next</button>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'billing_usage_meter',
    name: 'Billing & Usage Quota Panel',
    category: 'Tables',
    description: 'Tremor Billing & Usage summary pairing plan cost with metered consumption bars.',
    addableWidget: {
      w: 6,
      h: 4,
      widget: {
        type: 'kpi_card',
        title: 'Monthly API Event Quota',
        value: 784000,
        target: 1000000,
        format: 'compact',
        delta: 12.1,
        deltaDirection: 'up',
        goodDirection: 'down',
        comparisonLabel: '78% of 1M events used · resets Jan 1',
        status: 'warning',
      },
    },
    code: `export function BillingUsageCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-baseline justify-between">
        <div>
          <h3 className="text-sm font-semibold">Growth Plan · Usage</h3>
          <p className="text-xs text-slate-500">Current cycle ends Dec 31</p>
        </div>
        <span className="text-lg font-bold tabular-nums">$299<span className="text-xs font-normal text-slate-500">/mo</span></span>
      </div>
      <div className="mt-4 space-y-1.5 text-xs">
        <div className="flex justify-between"><span>API Events</span><span className="tabular-nums font-medium">784K / 1M</span></div>
        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-full w-[78%] rounded-full bg-amber-500" />
        </div>
      </div>
    </div>
  );
}`,
  },

  // ── Controls ─────────────────────────────────────────────────────────
  {
    id: 'filterbar_control',
    name: 'Dashboard Filterbar Strip',
    category: 'Controls',
    description: 'Tremor Filterbar combining search input, segment select, and timeframe toggle.',
    code: `export function DashboardFilterbar() {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
      <input
        type="text"
        placeholder="Search workspaces…"
        className="w-48 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs outline-none dark:border-slate-700 dark:bg-slate-900"
      />
      <select className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900">
        <option>All Regions</option>
        <option>North America</option>
        <option>EMEA</option>
      </select>
      <div className="ml-auto flex rounded-lg border border-slate-200 p-0.5 text-xs dark:border-slate-700">
        <button type="button" className="rounded-md bg-slate-900 px-2.5 py-1 font-medium text-white dark:bg-white dark:text-slate-900">30D</button>
        <button type="button" className="rounded-md px-2.5 py-1 text-slate-500">90D</button>
        <button type="button" className="rounded-md px-2.5 py-1 text-slate-500">12M</button>
      </div>
    </div>
  );
}`,
  },
  {
    id: 'badges_showcase',
    name: 'Status Badges & Metric Pills',
    category: 'Controls',
    description: 'Accessible Tremor ring-inset semantic badges for operational state and KPI deltas.',
    code: `export function StatusBadges() {
  return (
    <div className="flex flex-wrap gap-2">
      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">Healthy</span>
      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">Watch</span>
      <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700 ring-1 ring-inset ring-rose-600/20">Critical</span>
      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20">Live Sync</span>
      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-500/20">Draft</span>
    </div>
  );
}`,
  },
  {
    id: 'file_upload_dropzone',
    name: 'Structured File Upload Dropzone',
    category: 'Controls',
    description: 'Tremor File Upload dropzone for CSV, Excel, and JSON imports.',
    code: `export function FileUploadDropzone() {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/60 px-6 py-8 text-center transition hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900/40">
      <input type="file" accept=".csv,.xlsx,.xls,.json" className="hidden" />
      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">Drop CSV, Excel, or JSON file</span>
      <span className="mt-1 text-xs text-slate-500">Click to browse · up to 10 MB</span>
    </label>
  );
}`,
  },
  {
    id: 'account_access_card',
    name: 'Team Members & Role Access',
    category: 'Controls',
    description: 'Tremor Account & User Management list with avatar initials and role selector pills.',
    code: `const members = [
  { name: 'Maya Patel', role: 'Admin', initials: 'MP' },
  { name: 'Lucas Chen', role: 'Editor', initials: 'LC' },
  { name: 'Nadia Rossi', role: 'Viewer', initials: 'NR' },
];

export function TeamAccessCard() {
  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
      {members.map((m) => (
        <div key={m.name} className="flex items-center justify-between px-4 py-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">{m.initials}</span>
            <span className="font-medium text-slate-900 dark:text-slate-100">{m.name}</span>
          </div>
          <span className="rounded-md border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 dark:border-slate-700 dark:text-slate-300">{m.role}</span>
        </div>
      ))}
    </div>
  );
}`,
  },

  // ── Layout ───────────────────────────────────────────────────────────
  {
    id: 'page_shell_header',
    name: 'Dashboard Page Shell Header',
    category: 'Layout',
    description: 'Tremor Page Shell header combining workspace title, underline tabs, and primary action.',
    code: `export function PageShellHeader() {
  return (
    <header className="border-b border-slate-200 bg-white px-6 pt-5 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">Revenue Operations</h1>
          <p className="text-xs text-slate-500">Executive summary · Q4 2026</p>
        </div>
        <button type="button" className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white">Export Report</button>
      </div>
      <nav className="mt-4 flex gap-5 text-xs font-medium">
        <span className="border-b-2 border-indigo-600 pb-2.5 text-indigo-600">Overview</span>
        <span className="pb-2.5 text-slate-500">Cohorts</span>
        <span className="pb-2.5 text-slate-500">Billing</span>
      </nav>
    </header>
  );
}`,
  },
  {
    id: 'pricing_tiers_card',
    name: 'Pricing & Plan Comparison',
    category: 'Layout',
    description: 'Tremor Pricing Section comparing Starter, Growth, and Enterprise tiers cleanly.',
    code: `const plans = [
  { name: 'Starter', price: '$0', desc: 'Up to 3 dashboards' },
  { name: 'Growth', price: '$49', desc: 'Unlimited Gemini plans', featured: true },
  { name: 'Scale', price: '$149', desc: 'SSO & custom domains' },
];

export function PricingTiers() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {plans.map((p) => (
        <div key={p.name} className={\`rounded-xl border p-4 \${p.featured ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-500/10' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950'}\`}>
          <p className="text-xs font-semibold">{p.name}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">{p.price}<span className="text-xs font-normal text-slate-500">/mo</span></p>
          <p className="mt-1 text-[11px] text-slate-500">{p.desc}</p>
        </div>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'dialog_confirm_card',
    name: 'Confirmation Dialog & Form Card',
    category: 'Layout',
    description: 'Accessible Tremor Dialog pattern for confirming destructive actions or saving settings.',
    code: `export function ConfirmDialogCard() {
  return (
    <div className="max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-950">
      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">Archive workspace?</h3>
      <p className="mt-1 text-xs text-slate-500">Scheduled exports pause immediately. You can restore this workspace within 30 days.</p>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium dark:border-slate-700">Cancel</button>
        <button type="button" className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white">Archive</button>
      </div>
    </div>
  );
}`,
  },
];
