import React from 'react';
import { Bell, Check, Inbox, Search, Upload } from 'lucide-react';
import type { ThemeTokens } from '@shared/index.js';
import type { TremorBlockTemplate } from '@/lib/exporters/tremorJsx.js';
import { TremorBarList } from '../widgets/tremor/TremorBarList.js';
import { TremorTracker } from '../widgets/tremor/TremorTracker.js';
import { TremorCategoryBar } from '../widgets/tremor/TremorCategoryBar.js';
import { TremorCallout, TremorProgressCircle } from '../widgets/tremor/TremorProgressCircle.js';
import { TremorDeltaBar, TremorMarkerBar, TremorProgressBar } from '../widgets/tremor/TremorDataBars.js';
import {
  TremorComboPreview,
  TremorDonutLegend,
  TremorSparkAreaChart,
  TremorSparkBarChart,
  TremorSparkLineChart,
} from '../widgets/tremor/TremorCharts.js';

const TRACKER_SAMPLE = Array.from({ length: 30 }, (_, i) => ({
  key: `d_${i}`,
  label: `Dec ${i + 1}`,
  status: i === 18 || i === 24 ? ('degraded' as const) : ('operational' as const),
}));

const SPARK_SAMPLE = [28, 34, 31, 42, 39, 48, 54, 59];

export const TremorBlockPreview: React.FC<{
  block: TremorBlockTemplate;
  theme: ThemeTokens;
  fill?: boolean;
  title?: string;
  subtitle?: string;
}> = ({ block, theme, fill = false, title, subtitle }) => {
  switch (block.id) {
    case 'kpi_goal_card':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-2.5'}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium truncate" style={{ color: theme.colors.textMuted }}>
              {title || 'Quarterly Revenue'}
            </span>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset tabular-nums"
              style={{
                backgroundColor: theme.colors.positiveSoft,
                color: theme.colors.positive,
                ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.positive} 28%, transparent)`,
              }}
            >
              +18.4%
            </span>
          </div>
          <div className={fill ? 'text-3xl font-bold tracking-tight tabular-nums' : 'text-2xl font-bold tracking-tight tabular-nums'} style={{ color: theme.colors.text }}>
            $4.86M
          </div>
          <TremorProgressBar value={97} label={subtitle || 'Target $5.0M'} valueLabel="97%" theme={theme} />
        </div>
      );

    case 'kpi_delta_bar_card':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-3'}>
          <div className="flex items-baseline justify-between gap-2">
            <span className={fill ? 'text-3xl font-bold tabular-nums' : 'text-2xl font-bold tabular-nums'} style={{ color: theme.colors.text }}>24.8%</span>
            <span className="shrink-0 text-[11px] font-semibold tabular-nums" style={{ color: theme.colors.positive }}>+2.8 pts vs plan</span>
          </div>
          <TremorDeltaBar value={44} isIncreasePositive label={subtitle || 'Net Margin Variance'} theme={theme} />
        </div>
      );

    case 'kpi_marker_bar_card':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-3'}>
          <div className="flex items-baseline justify-between gap-2">
            <span className={fill ? 'text-3xl font-bold tabular-nums' : 'text-2xl font-bold tabular-nums'} style={{ color: theme.colors.text }}>68 NPS</span>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
            >
              In target band
            </span>
          </div>
          <TremorMarkerBar value={68} minValue={55} maxValue={75} label={subtitle || 'Target Range'} theme={theme} />
        </div>
      );

    case 'uptime_tracker':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-2.5'}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold truncate" style={{ color: theme.colors.text }}>
              {title || 'API Availability'}
            </span>
            <span className="shrink-0 text-xs font-bold tabular-nums" style={{ color: theme.colors.positive }}>
              99.96%
            </span>
          </div>
          <TremorTracker data={TRACKER_SAMPLE} theme={theme} />
        </div>
      );

    case 'incident_sla_card':
      return (
        <div className={`divide-y rounded-lg border text-xs ${fill ? 'flex h-full w-full flex-col justify-evenly' : 'text-[11px]'}`} style={{ borderColor: theme.colors.border }}>
          {[
            ['Payments API', '99.99%', 'Operational', true],
            ['Auth Gateway', '99.98%', 'Operational', true],
            ['Webhooks Queue', '99.71%', 'Degraded', false],
          ].map(([name, uptime, status, ok]) => (
            <div key={String(name)} className="flex flex-1 items-center justify-between px-3 py-2" style={{ borderColor: theme.colors.border }}>
              <span className="font-medium" style={{ color: theme.colors.text }}>{name}</span>
              <div className="flex items-center gap-2.5">
                <span className="tabular-nums" style={{ color: theme.colors.textMuted }}>{uptime}</span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  style={{
                    backgroundColor: ok ? theme.colors.positiveSoft : theme.colors.warningSoft,
                    color: ok ? theme.colors.positive : theme.colors.warning,
                  }}
                >
                  {status}
                </span>
              </div>
            </div>
          ))}
        </div>
      );

    case 'progress_bar_quota':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-evenly gap-3' : 'space-y-3'}>
          <TremorProgressBar value={64} label="CPU Usage" valueLabel="64%" tone="primary" theme={theme} />
          <TremorProgressBar value={82} label="Memory Pool" valueLabel="82%" tone="warning" theme={theme} />
          <TremorProgressBar value={41} label="NVMe Storage" valueLabel="41%" tone="positive" theme={theme} />
        </div>
      );

    case 'chart_tooltip_showcase':
      return (
        <div
          className={`rounded-xl border text-[11px] shadow-sm overflow-hidden ${fill ? 'flex h-full w-full flex-col justify-between' : 'mx-auto max-w-[230px] shadow-md'}`}
          style={{ borderColor: theme.colors.borderStrong, backgroundColor: theme.colors.surface }}
        >
          <div className="border-b px-3 py-2 font-semibold" style={{ borderColor: theme.colors.border, color: theme.colors.text }}>
            Dec 18, 2026
          </div>
          <div className="flex flex-1 flex-col justify-evenly space-y-1.5 px-3 py-2.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5" style={{ color: theme.colors.textSecondary }}>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
                MRR
              </span>
              <strong className="tabular-nums" style={{ color: theme.colors.text }}>$428,400</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5" style={{ color: theme.colors.textSecondary }}>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.colors.positive }} />
                Expansion
              </span>
              <strong className="tabular-nums" style={{ color: theme.colors.positive }}>+$62,100</strong>
            </div>
          </div>
        </div>
      );

    case 'category_bar':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-center' : ''}>
          <TremorCategoryBar
            segments={[
              { label: 'Compute', value: 52 },
              { label: 'Database', value: 25 },
              { label: 'Storage', value: 13 },
              { label: 'Network', value: 10 },
            ]}
            markerPct={75}
            markerLabel="Target: 75%"
            theme={theme}
          />
        </div>
      );

    case 'ranked_bar_list':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-evenly' : ''}>
          <TremorBarList
            data={[
              { name: 'Organic Search', value: 184000, displayValue: '$184K' },
              { name: 'Direct / Brand', value: 142000, displayValue: '$142K' },
              { name: 'Partner Referrals', value: 96000, displayValue: '$96K' },
              { name: 'LinkedIn Ads', value: 68000, displayValue: '$68K' },
            ]}
            theme={theme}
          />
        </div>
      );

    case 'grid_list_workspaces':
      return (
        <div className={`grid grid-cols-3 gap-2.5 text-xs ${fill ? 'h-full w-full items-stretch' : 'text-[11px]'}`}>
          {[
            ['Northstar', 'us-east · 142', 'Active'],
            ['Helios', 'eu-west · 88', 'Active'],
            ['Kestrel', 'ap-south · 54', 'Trial'],
          ].map(([name, meta, status]) => (
            <div
              key={name}
              className={`rounded-lg border p-3 ${fill ? 'flex flex-col justify-between' : 'p-2.5'}`}
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
            >
              <div>
                <div className="font-semibold truncate" style={{ color: theme.colors.text }}>{name}</div>
                <div className="mt-0.5 text-[10px] truncate" style={{ color: theme.colors.textMuted }}>{meta}</div>
              </div>
              <span
                className="mt-1.5 inline-block self-start rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
                style={{
                  backgroundColor: status === 'Active' ? theme.colors.positiveSoft : theme.colors.infoSoft,
                  color: status === 'Active' ? theme.colors.positive : theme.colors.info,
                }}
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      );

    case 'spark_chart_grid':
      return (
        <div className={`grid grid-cols-3 gap-3 ${fill ? 'h-full w-full items-stretch' : 'gap-2.5'}`}>
          <div className={fill ? 'flex flex-col gap-1.5 min-h-0' : 'space-y-1'}>
            <div className="text-[10px] font-medium" style={{ color: theme.colors.textMuted }}>SparkArea</div>
            <TremorSparkAreaChart data={SPARK_SAMPLE} height={38} fill={fill} theme={theme} />
          </div>
          <div className={fill ? 'flex flex-col gap-1.5 min-h-0' : 'space-y-1'}>
            <div className="text-[10px] font-medium" style={{ color: theme.colors.textMuted }}>SparkLine</div>
            <TremorSparkLineChart data={SPARK_SAMPLE} height={38} fill={fill} theme={theme} />
          </div>
          <div className={fill ? 'flex flex-col gap-1.5 min-h-0' : 'space-y-1'}>
            <div className="text-[10px] font-medium" style={{ color: theme.colors.textMuted }}>SparkBar</div>
            <TremorSparkBarChart data={SPARK_SAMPLE} height={38} fill={fill} theme={theme} />
          </div>
        </div>
      );

    case 'combo_bar_line_card':
      return (
        <TremorComboPreview
          bars={[310, 342, 368, 394, 428, 462]}
          line={[64, 67, 66, 71, 73, 76]}
          labels={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
          fill={fill}
          theme={theme}
        />
      );

    case 'stacked_area_card':
      return (
        <div className={fill ? 'flex h-full min-h-[110px] w-full flex-col' : ''}>
          <svg
            viewBox="0 0 320 96"
            className={fill ? 'h-full w-full flex-1' : 'h-24 w-full'}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,40 L64,34 L128,26 L192,18 L256,12 L320,6 L320,96 L0,96 Z" fill={theme.chartPalette[2]} fillOpacity={0.22} />
            <path d="M0,58 L64,52 L128,45 L192,38 L256,30 L320,22 L320,96 L0,96 Z" fill={theme.chartPalette[0]} fillOpacity={0.3} />
            <path d="M0,74 L64,69 L128,64 L192,58 L256,52 L320,46 L320,96 L0,96 Z" fill={theme.chartPalette[1]} fillOpacity={0.4} />
          </svg>
        </div>
      );

    case 'grouped_bar_chart':
      return (
        <div className={`flex items-end gap-4 px-2 ${fill ? 'h-full min-h-[110px] w-full' : 'h-24'}`}>
          {[
            ['Q1', 46, 58],
            ['Q2', 55, 74],
            ['Q3', 64, 84],
            ['Q4', 76, 100],
          ].map(([label, prev, curr]) => (
            <div key={String(label)} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <div className="flex h-full w-full items-end justify-center gap-1.5">
                <div className={fill ? 'w-1/3 max-w-8 rounded-t-sm' : 'w-3 rounded-t-sm'} style={{ height: `${prev}%`, backgroundColor: theme.colors.borderStrong }} />
                <div className={fill ? 'w-1/3 max-w-8 rounded-t-sm' : 'w-3 rounded-t-sm'} style={{ height: `${curr}%`, backgroundColor: theme.colors.primary }} />
              </div>
              <span className="shrink-0 text-[10px]" style={{ color: theme.colors.textMuted }}>{label}</span>
            </div>
          ))}
        </div>
      );

    case 'multi_line_chart':
      return (
        <div className={fill ? 'flex h-full min-h-[110px] w-full flex-col' : ''}>
          <svg
            viewBox="0 0 320 82"
            className={fill ? 'h-full w-full flex-1' : 'h-20 w-full'}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="0" y1="20" x2="320" y2="20" stroke={theme.colors.warning} strokeDasharray="4 4" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path d="M0,52 L64,40 L128,56 L192,34 L256,48 L320,62" fill="none" stroke={theme.colors.primary} strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      );

    case 'donut_chart_legend':
      return (
        <TremorDonutLegend
          items={[
            { label: 'Organic Search', value: 47, display: '47%' },
            { label: 'Direct', value: 29, display: '29%' },
            { label: 'Referral', value: 16, display: '16%' },
            { label: 'Social', value: 8, display: '8%' },
          ]}
          totalLabel="300K"
          fill={fill}
          theme={theme}
        />
      );

    case 'progress_circle_goal':
      return (
        <div className={`flex items-center gap-4 ${fill ? 'h-full w-full justify-center' : ''}`}>
          <TremorProgressCircle value={84} theme={theme} />
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate" style={{ color: theme.colors.text }}>{title || 'Annual Quota'}</div>
            <div className="text-xs mt-0.5 leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>{subtitle || '$4.2M closed of $5.0M target'}</div>
          </div>
        </div>
      );

    case 'callout_banner':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-center' : ''}>
          <TremorCallout
            tone="warning"
            title={title || 'Queue latency crossed 180ms in eu-central-1'}
            body={subtitle || 'Autoscaling added 2 worker replicas. Raise minReplicas to 10 ahead of peak traffic.'}
            theme={theme}
          />
        </div>
      );

    case 'announcement_banner':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-center' : ''}>
          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs"
            style={{ borderColor: theme.colors.primary, backgroundColor: theme.colors.primarySoft, color: theme.colors.text }}
          >
            <span className="flex items-center gap-1.5 font-medium">
              <Bell className="h-3.5 w-3.5 shrink-0" style={{ color: theme.colors.primary }} />
              {subtitle || 'Postgres 17 cutover scheduled Sunday 02:00 UTC.'}
            </span>
            <span className="rounded-md px-2 py-1 text-[10px] font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              Checklist
            </span>
          </div>
        </div>
      );

    case 'onboarding_feed':
      return (
        <ol className={`text-xs ${fill ? 'flex h-full w-full flex-col justify-evenly gap-2' : 'space-y-2 text-[11px]'}`}>
          {[
            ['Connect data source', true],
            ['Configure team SSO', true],
            ['Publish executive dashboard', false],
          ].map(([label, done]) => (
            <li key={String(label)} className="flex items-center gap-2">
              <span
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
                style={{
                  borderColor: done ? theme.colors.positive : theme.colors.borderStrong,
                  backgroundColor: done ? theme.colors.positive : 'transparent',
                  color: '#fff',
                }}
              >
                {done && <Check className="h-2.5 w-2.5" />}
              </span>
              <span
                className={done ? 'line-through opacity-60' : 'font-medium'}
                style={{ color: theme.colors.text }}
              >
                {label}
              </span>
            </li>
          ))}
        </ol>
      );

    case 'empty_state_card':
      return (
        <div
          className={`flex flex-col items-center justify-center rounded-lg border border-dashed text-center px-4 ${fill ? 'h-full w-full flex-1' : 'py-6'}`}
          style={{ borderColor: theme.colors.borderStrong, backgroundColor: theme.colors.canvas }}
        >
          <Inbox className="h-6 w-6 opacity-50" style={{ color: theme.colors.textMuted }} />
          <div className="mt-1.5 text-xs font-semibold" style={{ color: theme.colors.text }}>{title || 'No alerts triggered yet'}</div>
          <div className="mt-0.5 text-[10px] leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>{subtitle || 'Add a rule to monitor metric drift.'}</div>
        </div>
      );

    case 'revenue_area_card':
      return (
        <div className={fill ? 'flex h-full min-h-0 w-full flex-col gap-2' : 'space-y-2'}>
          <div className="flex shrink-0 items-baseline gap-2">
            <span className={fill ? 'text-3xl font-bold tabular-nums tracking-tight' : 'text-2xl font-bold tabular-nums tracking-tight'} style={{ color: theme.colors.text }}>$397K</span>
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset tabular-nums"
              style={{ backgroundColor: theme.colors.positiveSoft, color: theme.colors.positive }}
            >
              +14.2%
            </span>
          </div>
          <TremorSparkAreaChart data={[236, 266, 297, 332, 364, 397]} height={60} fill={fill} theme={theme} />
        </div>
      );

    case 'compact_billing_table':
      return (
        <div className={`overflow-auto rounded-lg border ${fill ? 'flex h-full w-full flex-col text-xs' : 'text-[11px]'}`} style={{ borderColor: theme.colors.border }}>
          <table className={`w-full text-left ${fill ? 'h-full' : ''}`}>
            <thead style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
              <tr>
                <th className="px-3 py-2 font-semibold">Workspace</th>
                <th className="px-3 py-2 text-right font-semibold">Amount</th>
                <th className="px-3 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Northstar Logistics', '$18,500', 'Paid'],
                ['Helios Cloud', '$14,200', 'Paid'],
                ['Kestrel Robotics', '$6,400', 'Pending'],
              ].map(([ws, amt, st]) => (
                <tr key={ws} className="border-t" style={{ borderColor: theme.colors.border }}>
                  <td className="px-3 py-2 font-medium" style={{ color: theme.colors.text }}>{ws}</td>
                  <td className="px-3 py-2 text-right tabular-nums" style={{ color: theme.colors.textSecondary }}>{amt}</td>
                  <td className="px-3 py-2">
                    <span
                      className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: st === 'Paid' ? theme.colors.positiveSoft : theme.colors.warningSoft,
                        color: st === 'Paid' ? theme.colors.positive : theme.colors.warning,
                      }}
                    >
                      {st}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'table_actions_pagination':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-center' : ''}>
          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
          >
            <span style={{ color: theme.colors.textMuted }}>
              Showing <strong className="tabular-nums" style={{ color: theme.colors.text }}>1–10</strong> of 248 rows
            </span>
            <div className="flex items-center gap-1.5">
              <span className="rounded-md border px-2 py-0.5 font-medium" style={{ borderColor: theme.colors.border }}>Prev</span>
              <span className="rounded-md border px-2 py-0.5 font-medium" style={{ borderColor: theme.colors.border }}>Next</span>
            </div>
          </div>
        </div>
      );

    case 'billing_usage_meter':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-center gap-3' : 'space-y-2.5'}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold truncate" style={{ color: theme.colors.text }}>{title || 'Growth Plan · API Quota'}</span>
            <span className="shrink-0 text-sm font-bold tabular-nums" style={{ color: theme.colors.text }}>$299/mo</span>
          </div>
          <TremorProgressBar value={78} label={subtitle || 'API Events'} valueLabel="784K / 1M" tone="warning" theme={theme} />
        </div>
      );

    case 'filterbar_control':
      return (
        <div className={`flex flex-wrap items-center gap-2 text-xs ${fill ? 'h-full w-full content-center' : 'text-[11px]'}`}>
          <div className="flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 flex-1 min-w-[120px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
            <Search className="h-3 w-3 opacity-60" />
            <span style={{ color: theme.colors.textMuted }}>Search…</span>
          </div>
          <span className="rounded-lg border px-2.5 py-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>All Regions</span>
          <div className="flex rounded-lg border p-0.5" style={{ borderColor: theme.colors.border }}>
            <span className="rounded-md px-2 py-0.5 font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>30D</span>
            <span className="px-2 py-0.5" style={{ color: theme.colors.textMuted }}>90D</span>
          </div>
        </div>
      );

    case 'badges_showcase':
      return (
        <div className={`flex flex-wrap gap-2 text-xs font-semibold ${fill ? 'h-full w-full content-center' : 'gap-1.5 text-[10px]'}`}>
          {[
            ['Healthy', theme.colors.positiveSoft, theme.colors.positive],
            ['Watch', theme.colors.warningSoft, theme.colors.warning],
            ['Critical', theme.colors.negativeSoft, theme.colors.negative],
            ['Live Sync', theme.colors.primarySoft, theme.colors.primary],
            ['Draft', theme.colors.surfaceMuted, theme.colors.textSecondary],
          ].map(([label, bg, fg]) => (
            <span key={String(label)} className="rounded-full px-2.5 py-1" style={{ backgroundColor: String(bg), color: String(fg) }}>
              {label}
            </span>
          ))}
        </div>
      );

    case 'file_upload_dropzone':
      return (
        <div
          className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed text-center px-4 ${fill ? 'h-full w-full flex-1' : 'py-5'}`}
          style={{ borderColor: theme.colors.borderStrong, backgroundColor: theme.colors.canvas }}
        >
          <Upload className="h-5 w-5" style={{ color: theme.colors.primary }} />
          <span className="mt-1.5 text-xs font-semibold" style={{ color: theme.colors.text }}>{title || 'Drop CSV, Excel, or JSON'}</span>
          <span className="text-[10px] leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>{subtitle || 'Up to 10 MB'}</span>
        </div>
      );

    case 'account_access_card':
      return (
        <div className={`divide-y ${fill ? 'flex h-full w-full flex-col justify-evenly text-xs' : 'text-[11px]'}`} style={{ borderColor: theme.colors.border }}>
          {[
            ['MP', 'Maya Patel', 'Admin'],
            ['LC', 'Lucas Chen', 'Editor'],
            ['NR', 'Nadia Rossi', 'Viewer'],
          ].map(([init, name, role]) => (
            <div key={name} className="flex flex-1 items-center justify-between py-2" style={{ borderColor: theme.colors.border }}>
              <span className="flex items-center gap-2 font-medium" style={{ color: theme.colors.text }}>
                <span className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold" style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}>
                  {init}
                </span>
                {name}
              </span>
              <span className="rounded-md border px-2 py-0.5 text-[10px]" style={{ borderColor: theme.colors.border, color: theme.colors.textSecondary }}>
                {role}
              </span>
            </div>
          ))}
        </div>
      );

    case 'page_shell_header':
      return (
        <div className={`border-b pb-0.5 ${fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-3'}`} style={{ borderColor: theme.colors.border }}>
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-sm font-bold truncate" style={{ color: theme.colors.text }}>{title || 'Revenue Operations'}</div>
              <div className="text-[11px] leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>{subtitle || 'Q4 2026 Executive Summary'}</div>
            </div>
            <span className="shrink-0 rounded-md px-2.5 py-1 text-[10px] font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              Export
            </span>
          </div>
          <div className="flex gap-4 text-[11px] font-medium">
            <span className="border-b-2 pb-1.5" style={{ borderColor: theme.colors.primary, color: theme.colors.primary }}>Overview</span>
            <span className="pb-1.5" style={{ color: theme.colors.textMuted }}>Cohorts</span>
            <span className="pb-1.5" style={{ color: theme.colors.textMuted }}>Billing</span>
          </div>
        </div>
      );

    case 'pricing_tiers_card':
      return (
        <div className={`grid grid-cols-3 gap-2.5 text-xs ${fill ? 'h-full w-full items-stretch' : 'text-[11px]'}`}>
          {[
            ['Starter', '$0', false],
            ['Growth', '$49', true],
            ['Scale', '$149', false],
          ].map(([tier, price, feat]) => (
            <div
              key={String(tier)}
              className={`rounded-lg border p-3 text-center ${fill ? 'flex flex-col justify-center' : 'p-2.5'}`}
              style={{
                borderColor: feat ? theme.colors.primary : theme.colors.border,
                backgroundColor: feat ? theme.colors.primarySoft : theme.colors.canvas,
              }}
            >
              <div className="font-semibold" style={{ color: theme.colors.text }}>{tier}</div>
              <div className="mt-1 text-lg font-bold tabular-nums" style={{ color: theme.colors.text }}>{price}</div>
            </div>
          ))}
        </div>
      );

    case 'dialog_confirm_card':
      return (
        <div
          className={`rounded-xl border p-3.5 text-xs shadow-sm ${fill ? 'flex h-full w-full flex-col justify-between' : ''}`}
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
        >
          <div>
            <div className="font-bold" style={{ color: theme.colors.text }}>{title || 'Archive workspace?'}</div>
            <p className="mt-1 text-[11px] leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>
              {subtitle || 'Exports pause immediately. Restorable within 30 days.'}
            </p>
          </div>
          <div className="mt-3 flex justify-end gap-2 text-[10px] font-semibold">
            <span className="rounded-md border px-2.5 py-1" style={{ borderColor: theme.colors.border, color: theme.colors.textSecondary }}>Cancel</span>
            <span className="rounded-md px-2.5 py-1 text-white" style={{ backgroundColor: theme.colors.negative }}>Archive</span>
          </div>
        </div>
      );

    case 'feature_sections_preview':
      return (
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs ${fill ? 'h-full w-full items-stretch' : 'text-[11px]'}`}>
          {[
            ['Real-Time Alerts', 'Threshold drift alerts with webhook routing and Slack digests.'],
            ['SQL & CSV Sync', 'Profile spreadsheets, JSONL, and Excel sheets automatically.'],
            ['Role Governance', 'Scoped workspace views, SSO access, and audit exports.'],
          ].map(([heading, copy]) => (
            <div
              key={heading}
              className="flex flex-col justify-between rounded-lg border p-3"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
            >
              <div>
                <div className="mb-1.5 h-2 w-6 rounded-full" style={{ backgroundColor: theme.colors.primary }} />
                <div className="font-semibold" style={{ color: theme.colors.text }}>{heading}</div>
                <p className="mt-1 text-[10px] leading-snug" style={{ color: theme.colors.textMuted }}>{copy}</p>
              </div>
              <span className="mt-2 text-[10px] font-semibold" style={{ color: theme.colors.primary }}>Learn more →</span>
            </div>
          ))}
        </div>
      );

    case 'form_layouts_preview':
      return (
        <div className={`rounded-xl border p-3.5 text-xs ${fill ? 'flex h-full w-full flex-col justify-between gap-2.5' : 'space-y-2.5'}`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
          <div>
            <div className="font-semibold" style={{ color: theme.colors.text }}>{title || 'Workspace Settings'}</div>
            <p className="mt-0.5 text-[10px]" style={{ color: theme.colors.textMuted }}>{subtitle || 'Configure billing contact and default region.'}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div>
              <div className="mb-1 font-medium" style={{ color: theme.colors.textSecondary }}>Workspace Name</div>
              <div className="rounded-md border px-2 py-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.text }}>Northstar Analytics</div>
            </div>
            <div>
              <div className="mb-1 font-medium" style={{ color: theme.colors.textSecondary }}>Primary Region</div>
              <div className="rounded-md border px-2 py-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.text }}>us-east-1</div>
            </div>
          </div>
          <div className="flex justify-end gap-2 text-[10px] font-semibold">
            <span className="rounded-md border px-2.5 py-1" style={{ borderColor: theme.colors.border, color: theme.colors.textSecondary }}>Cancel</span>
            <span className="rounded-md px-2.5 py-1" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>Save Changes</span>
          </div>
        </div>
      );

    case 'logins_preview':
      return (
        <div className={`mx-auto w-full max-w-xs rounded-xl border p-4 text-xs ${fill ? 'flex h-full flex-col justify-center gap-2.5' : 'space-y-2.5'}`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
          <div className="text-center">
            <div className="font-bold" style={{ color: theme.colors.text }}>{title || 'Sign in to workspace'}</div>
            <p className="mt-0.5 text-[10px]" style={{ color: theme.colors.textMuted }}>{subtitle || 'Enter your work email or continue with SSO'}</p>
          </div>
          <div className="space-y-1.5 text-[10px]">
            <div className="rounded-md border px-2.5 py-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.textMuted }}>
              alex@company.com
            </div>
            <div className="rounded-md px-2.5 py-1.5 text-center font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              Continue with Email
            </div>
            <div className="rounded-md border px-2.5 py-1.5 text-center font-medium" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary }}>
              Continue with SSO
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
