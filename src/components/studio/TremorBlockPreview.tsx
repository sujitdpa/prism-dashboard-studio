import React, { useId } from 'react';
import { ArrowDownRight, ArrowUpRight, Bell, Check, Inbox, Search, Upload } from 'lucide-react';
import {
  formatMetricValue,
  resolveTremorBlockData,
  type OfficialTremorBlockMeta,
  type ThemeTokens,
  type TremorBlockSpec,
} from '@shared/index.js';
import type { TremorBlockTemplate } from '@/lib/exporters/tremorJsx.js';
import { TremorOfficialVariantPreview } from './TremorOfficialVariantPreview.js';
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

function buildSmoothCorePath(
  values: number[],
  width: number,
  height: number,
  minVal: number,
  maxVal: number
): { linePath: string; areaPath: string; lastPt: { x: number; y: number } } {
  const span = maxVal - minVal || 1;
  const pts = values.map((v, i) => ({
    x: values.length > 1 ? (i / (values.length - 1)) * width : width / 2,
    y: height - ((v - minVal) / span) * (height - 12) - 6,
  }));
  if (pts.length === 0) return { linePath: '', areaPath: '', lastPt: { x: 0, y: height / 2 } };
  let linePath = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    linePath += ` C${cx},${p0.y.toFixed(1)} ${cx},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
  }
  const lastPt = pts[pts.length - 1];
  return { linePath, areaPath: `${linePath} L${width},${height} L0,${height} Z`, lastPt };
}

export const TremorBlockPreview: React.FC<{
  block: TremorBlockTemplate;
  theme: ThemeTokens;
  fill?: boolean;
  title?: string;
  subtitle?: string;
  widget?: Partial<TremorBlockSpec>;
  rows?: Record<string, unknown>[];
  officialMeta?: OfficialTremorBlockMeta;
}> = ({ block, theme, fill = false, title, subtitle, widget, rows = [], officialMeta }) => {
  const uid = useId().replace(/:/g, '');
  const resolved = resolveTremorBlockData(
    {
      ...widget,
      blockId: block.id,
      title: title ?? widget?.title,
      subtitle: subtitle ?? widget?.subtitle,
    },
    rows
  );

  if (officialMeta?.variant && !resolved.hasLiveData) {
    return (
      <TremorOfficialVariantPreview
        meta={officialMeta}
        theme={theme}
        fill={fill}
        title={title}
        subtitle={subtitle}
      />
    );
  }

  switch (block.id) {
    case 'kpi_goal_card': {
      const { formattedValue, deltaText, isPositiveDelta, progressPct, targetText } = resolved.kpi;
      const badgeBg = isPositiveDelta ? theme.colors.positiveSoft : theme.colors.negativeSoft;
      const badgeFg = isPositiveDelta ? theme.colors.positive : theme.colors.negative;
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-2.5'}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium truncate" style={{ color: theme.colors.textMuted }}>
              {title || 'Quarterly Revenue'}
            </span>
            <span
              className="inline-flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset tabular-nums"
              style={{
                backgroundColor: badgeBg,
                color: badgeFg,
                ['--tw-ring-color' as string]: `color-mix(in srgb, ${badgeFg} 28%, transparent)`,
              }}
            >
              {isPositiveDelta ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {deltaText}
            </span>
          </div>
          <div
            className={`font-mono-num font-bold tracking-tight tabular-nums ${fill ? 'text-3xl' : 'text-2xl'}`}
            style={{ color: theme.colors.text }}
          >
            {formattedValue}
          </div>
          <TremorProgressBar
            value={progressPct}
            label={targetText}
            valueLabel={`${progressPct}%`}
            tone={isPositiveDelta ? 'primary' : 'warning'}
            theme={theme}
          />
        </div>
      );
    }

    case 'kpi_delta_bar_card': {
      const { valuePct, isIncreasePositive, label, formattedValue, deltaText } = resolved.deltaBar;
      const isGood = isIncreasePositive ? valuePct >= 0 : valuePct <= 0;
      const toneFg = isGood ? theme.colors.positive : theme.colors.negative;
      const toneBg = isGood ? theme.colors.positiveSoft : theme.colors.negativeSoft;
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-3'}>
          <div className="flex items-baseline justify-between gap-2">
            <span
              className={`font-mono-num font-bold tracking-tight tabular-nums ${fill ? 'text-3xl' : 'text-2xl'}`}
              style={{ color: theme.colors.text }}
            >
              {formattedValue}
            </span>
            <span
              className="inline-flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset tabular-nums"
              style={{
                backgroundColor: toneBg,
                color: toneFg,
                ['--tw-ring-color' as string]: `color-mix(in srgb, ${toneFg} 28%, transparent)`,
              }}
            >
              {valuePct >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {deltaText}
            </span>
          </div>
          <TremorDeltaBar value={valuePct} isIncreasePositive={isIncreasePositive} label={label} theme={theme} />
        </div>
      );
    }

    case 'kpi_marker_bar_card': {
      const { valuePct, minPct, maxPct, label, badgeText, formattedValue } = resolved.markerBar;
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-3'}>
          <div className="flex items-baseline justify-between gap-2">
            <span
              className={`font-mono-num font-bold tracking-tight tabular-nums ${fill ? 'text-3xl' : 'text-2xl'}`}
              style={{ color: theme.colors.text }}
            >
              {formattedValue}
            </span>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset"
              style={{
                backgroundColor: theme.colors.primarySoft,
                color: theme.colors.primary,
                ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.primary} 28%, transparent)`,
              }}
            >
              {badgeText}
            </span>
          </div>
          <TremorMarkerBar value={valuePct} minValue={minPct} maxValue={maxPct} label={label} theme={theme} />
        </div>
      );
    }

    case 'uptime_tracker':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-between gap-3' : 'space-y-2.5'}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold truncate" style={{ color: theme.colors.text }}>
              {title || 'API Availability'}
            </span>
            <span className="shrink-0 text-xs font-bold tabular-nums" style={{ color: theme.colors.positive }}>
              {resolved.tracker.summaryPct}
            </span>
          </div>
          <TremorTracker data={resolved.tracker.items} theme={theme} />
        </div>
      );

    case 'incident_sla_card':
      return (
        <div
          className={`divide-y rounded-lg border text-xs ${fill ? 'flex h-full w-full flex-col justify-evenly' : 'text-[11px]'}`}
          style={{ borderColor: theme.colors.border }}
        >
          {resolved.incidents.map((item) => (
            <div
              key={item.name}
              className="flex flex-1 items-center justify-between gap-2 px-3 py-2"
              style={{ borderColor: theme.colors.border }}
            >
              <span className="font-medium truncate" style={{ color: theme.colors.text }}>
                {item.name}
              </span>
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="tabular-nums" style={{ color: theme.colors.textMuted }}>
                  {item.metric}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  style={{
                    backgroundColor: item.ok ? theme.colors.positiveSoft : theme.colors.warningSoft,
                    color: item.ok ? theme.colors.positive : theme.colors.warning,
                  }}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      );

    case 'progress_bar_quota':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-evenly gap-3' : 'space-y-3'}>
          {resolved.progressQuota.map((item) => (
            <TremorProgressBar
              key={item.label}
              value={item.valuePct}
              label={item.label}
              valueLabel={item.valueLabel}
              tone={item.tone}
              theme={theme}
            />
          ))}
        </div>
      );

    case 'chart_tooltip_showcase':
      return (
        <div
          className={`rounded-xl border text-[11px] shadow-sm overflow-hidden ${fill ? 'flex h-full w-full flex-col justify-between' : 'mx-auto max-w-[230px] shadow-md'}`}
          style={{ borderColor: theme.colors.borderStrong, backgroundColor: theme.colors.surface }}
        >
          <div className="border-b px-3 py-2 font-semibold truncate" style={{ borderColor: theme.colors.border, color: theme.colors.text }}>
            {resolved.tooltipCard.heading}
          </div>
          <div className="flex flex-1 flex-col justify-evenly space-y-1.5 px-3 py-2.5">
            {resolved.tooltipCard.entries.map((entry, idx) => (
              <div key={entry.label} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 truncate" style={{ color: theme.colors.textSecondary }}>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: idx === 0 ? theme.colors.primary : theme.colors.positive }}
                  />
                  <span className="truncate">{entry.label}</span>
                </span>
                <strong
                  className="shrink-0 tabular-nums"
                  style={{ color: entry.positive ? theme.colors.positive : theme.colors.text }}
                >
                  {entry.value}
                </strong>
              </div>
            ))}
          </div>
        </div>
      );

    case 'category_bar':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-center' : ''}>
          <TremorCategoryBar
            segments={resolved.categoryBar.segments}
            markerPct={resolved.categoryBar.markerPct}
            markerLabel={resolved.categoryBar.markerLabel}
            theme={theme}
          />
        </div>
      );

    case 'ranked_bar_list':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-evenly' : ''}>
          <TremorBarList data={resolved.barList} theme={theme} />
        </div>
      );

    case 'grid_list_workspaces':
      return (
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs ${fill ? 'h-full w-full items-stretch' : 'text-[11px]'}`}>
          {resolved.gridList.slice(0, 6).map((item) => (
            <div
              key={item.title}
              className={`rounded-lg border p-3 ${fill ? 'flex flex-col justify-between' : 'p-2.5'}`}
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
            >
              <div>
                <div className="font-semibold truncate" style={{ color: theme.colors.text }}>
                  {item.title}
                </div>
                <div className="mt-0.5 text-[10px] truncate" style={{ color: theme.colors.textMuted }}>
                  {item.meta}
                </div>
              </div>
              <span
                className="mt-1.5 inline-block self-start rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
                style={{
                  backgroundColor: item.positive ? theme.colors.positiveSoft : theme.colors.infoSoft,
                  color: item.positive ? theme.colors.positive : theme.colors.info,
                }}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      );

    case 'spark_chart_grid':
      return (
        <div className={`grid grid-cols-3 gap-3 ${fill ? 'h-full w-full items-stretch' : 'gap-2.5'}`}>
          <div className={fill ? 'flex flex-col gap-1.5 min-h-0' : 'space-y-1'}>
            <div className="text-[10px] font-medium truncate" style={{ color: theme.colors.textMuted }}>
              {resolved.sparkTrio.labels[0]}
            </div>
            <TremorSparkAreaChart data={resolved.sparkTrio.values[0]} height={38} fill={fill} theme={theme} />
          </div>
          <div className={fill ? 'flex flex-col gap-1.5 min-h-0' : 'space-y-1'}>
            <div className="text-[10px] font-medium truncate" style={{ color: theme.colors.textMuted }}>
              {resolved.sparkTrio.labels[1]}
            </div>
            <TremorSparkLineChart data={resolved.sparkTrio.values[1]} height={38} fill={fill} theme={theme} />
          </div>
          <div className={fill ? 'flex flex-col gap-1.5 min-h-0' : 'space-y-1'}>
            <div className="text-[10px] font-medium truncate" style={{ color: theme.colors.textMuted }}>
              {resolved.sparkTrio.labels[2]}
            </div>
            <TremorSparkBarChart data={resolved.sparkTrio.values[2]} height={38} fill={fill} theme={theme} />
          </div>
        </div>
      );

    case 'combo_bar_line_card':
      return (
        <TremorComboPreview
          bars={resolved.combo.bars}
          line={resolved.combo.line}
          labels={resolved.combo.labels}
          fill={fill}
          theme={theme}
        />
      );

    case 'stacked_area_card': {
      const { labels, series } = resolved.seriesChart;
      const allVals = series.flatMap((s) => s.values);
      const minVal = Math.min(0, ...allVals);
      const maxVal = Math.max(1, ...allVals);
      const width = 320;
      const height = 96;
      return (
        <div className={fill ? 'flex h-full min-h-[110px] w-full flex-col gap-2' : 'space-y-1.5'}>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className={fill ? 'h-full w-full flex-1' : 'h-24 w-full'}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              {series.slice(0, 3).map((s, idx) => {
                const color = theme.chartPalette[idx % theme.chartPalette.length];
                return (
                  <linearGradient key={s.key} id={`sa-core-${uid}-${idx}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.34} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.02} />
                  </linearGradient>
                );
              })}
            </defs>
            {[24, 48, 72].map((gy) => (
              <line key={gy} x1="0" y1={gy} x2={width} y2={gy} stroke={theme.colors.gridLine} strokeDasharray="3 3" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
            ))}
            {series.slice(0, 3).map((s, idx) => {
              const { linePath, areaPath, lastPt } = buildSmoothCorePath(s.values, width, height, minVal, maxVal);
              const color = theme.chartPalette[idx % theme.chartPalette.length];
              return (
                <g key={s.key}>
                  <path d={areaPath} fill={`url(#sa-core-${uid}-${idx})`} />
                  <path d={linePath} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  <circle cx={lastPt.x} cy={lastPt.y} r="3" fill={color} stroke={theme.colors.surface} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                </g>
              );
            })}
          </svg>
          {(resolved.hasLiveData || fill) && (
            <div className="flex items-center justify-between gap-2 text-[10px]" style={{ color: theme.colors.textMuted }}>
              <span className="truncate font-medium">{labels[0] ?? ''}</span>
              <div className="flex items-center gap-2.5 truncate">
                {series.slice(0, 3).map((s, idx) => (
                  <span key={s.key} className="inline-flex items-center gap-1.5 font-medium" style={{ color: theme.colors.textSecondary }}>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }}
                    />
                    {s.label}
                  </span>
                ))}
              </div>
              <span className="truncate font-medium">{labels[labels.length - 1] ?? ''}</span>
            </div>
          )}
        </div>
      );
    }

    case 'grouped_bar_chart': {
      const { labels, series } = resolved.seriesChart;
      const sliceLabels = labels.slice(0, 6);
      const s0 = series[0]?.values.slice(0, 6) ?? [46, 55, 64, 76];
      const s1 = series[1]?.values.slice(0, 6) ?? s0.map((v) => Math.round(v * 0.8));
      const maxVal = Math.max(...s0, ...s1, 1);
      return (
        <div className={`relative flex items-end gap-3 px-2 pt-1 ${fill ? 'h-full min-h-[115px] w-full' : 'h-24'}`}>
          <div className="pointer-events-none absolute inset-x-2 top-1 bottom-5 flex flex-col justify-between">
            {[0, 1, 2].map((g) => (
              <div key={g} className="w-full border-t border-dashed" style={{ borderColor: theme.colors.gridLine }} />
            ))}
          </div>
          {sliceLabels.map((label, idx) => {
            const v0 = s0[idx] ?? 0;
            const v1 = s1[idx] ?? 0;
            const h0 = Math.max(10, Math.round((Math.max(0, v0) / maxVal) * 100));
            const h1 = Math.max(10, Math.round((Math.max(0, v1) / maxVal) * 100));
            return (
              <div key={`${label}_${idx}`} className="relative z-10 flex h-full flex-1 min-w-0 flex-col items-center justify-end gap-1.5">
                <div className="flex h-full w-full items-end justify-center gap-1">
                  {series.length > 1 && (
                    <div
                      className={fill ? 'w-1/3 max-w-8 rounded-t-md' : 'w-3 rounded-t-md'}
                      style={{ height: `${h1}%`, backgroundColor: theme.colors.borderStrong, opacity: 0.72 }}
                      title={`${series[1]?.label}: ${v1}`}
                    />
                  )}
                  <div
                    className={fill ? 'w-1/3 max-w-8 rounded-t-md' : 'w-3 rounded-t-md'}
                    style={{
                      height: `${h0}%`,
                      background: `linear-gradient(180deg, ${theme.colors.primary} 0%, color-mix(in srgb, ${theme.colors.primary} 65%, ${theme.colors.surface}) 100%)`,
                    }}
                    title={`${series[0]?.label}: ${v0}`}
                  />
                </div>
                <span className="w-full truncate text-center text-[10px] font-medium" style={{ color: theme.colors.textMuted }}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      );
    }

    case 'multi_line_chart': {
      const { labels, series } = resolved.seriesChart;
      const allVals = series.flatMap((s) => s.values);
      const minVal = Math.min(...allVals, 0);
      const maxVal = Math.max(...allVals, 1);
      const width = 320;
      const height = 84;
      const targetVal = widget?.target ?? (minVal + (maxVal - minVal) * 0.72);
      const targetY = height - ((targetVal - minVal) / (maxVal - minVal || 1)) * (height - 12) - 6;
      return (
        <div className={fill ? 'flex h-full min-h-[110px] w-full flex-col gap-2' : 'space-y-1.5'}>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className={fill ? 'h-full w-full flex-1' : 'h-21 w-full'}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[20, 42, 64].map((gy) => (
              <line key={gy} x1="0" y1={gy} x2={width} y2={gy} stroke={theme.colors.gridLine} strokeDasharray="3 3" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
            ))}
            <line
              x1="0"
              y1={targetY.toFixed(1)}
              x2={width}
              y2={targetY.toFixed(1)}
              stroke={theme.colors.warning}
              strokeDasharray="4 4"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            {series.slice(0, 3).map((s, idx) => {
              const { linePath, lastPt } = buildSmoothCorePath(s.values, width, height, minVal, maxVal);
              const color = idx === 0 ? theme.colors.primary : theme.chartPalette[idx % theme.chartPalette.length];
              return (
                <g key={s.key}>
                  <path
                    d={linePath}
                    fill="none"
                    stroke={color}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={lastPt.x} cy={lastPt.y} r="3" fill={color} stroke={theme.colors.surface} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                </g>
              );
            })}
          </svg>
          {(resolved.hasLiveData || fill) && (
            <div className="flex items-center justify-between text-[10px] font-medium tabular-nums" style={{ color: theme.colors.textMuted }}>
              <span>{labels[0] ?? ''}</span>
              <span>{series.slice(0, 2).map((s) => s.label).join(' vs ')}</span>
              <span>{labels[labels.length - 1] ?? ''}</span>
            </div>
          )}
        </div>
      );
    }

    case 'donut_chart_legend':
      return (
        <TremorDonutLegend
          items={resolved.donut.items}
          totalLabel={resolved.donut.totalLabel}
          fill={fill}
          theme={theme}
        />
      );

    case 'progress_circle_goal':
      return (
        <div className={`flex items-center gap-4 ${fill ? 'h-full w-full justify-center' : ''}`}>
          <TremorProgressCircle value={resolved.progressCircle.pct} theme={theme} />
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate" style={{ color: theme.colors.text }}>
              {resolved.progressCircle.title}
            </div>
            <div className="text-xs mt-0.5 leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>
              {resolved.progressCircle.subtitle}
            </div>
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
              <span className={done ? 'line-through opacity-60' : 'font-medium'} style={{ color: theme.colors.text }}>
                {label}
              </span>
            </li>
          ))}
        </ol>
      );

    case 'empty_state_card':
      return (
        <div
          className={`flex flex-col items-center justify-center rounded-xl border border-dashed text-center px-4 ${fill ? 'h-full w-full flex-1' : 'py-6'}`}
          style={{ borderColor: theme.colors.borderStrong, backgroundColor: theme.colors.canvas }}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full border shadow-2xs"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated, color: theme.colors.primary }}
          >
            <Inbox className="h-5 w-5" />
          </span>
          <div className="mt-2 text-xs font-semibold" style={{ color: theme.colors.text }}>
            {title || 'No alerts triggered yet'}
          </div>
          <div className="mt-0.5 text-[10px] leading-snug line-clamp-2 max-w-xs" style={{ color: theme.colors.textMuted }}>
            {subtitle || 'Add a rule to monitor metric drift.'}
          </div>
        </div>
      );

    case 'revenue_area_card': {
      const { formattedValue, deltaText, isPositiveDelta, series } = resolved.revenueArea;
      const badgeBg = isPositiveDelta ? theme.colors.positiveSoft : theme.colors.negativeSoft;
      const badgeFg = isPositiveDelta ? theme.colors.positive : theme.colors.negative;
      return (
        <div className={fill ? 'flex h-full min-h-0 w-full flex-col gap-2.5' : 'space-y-2.5'}>
          <div className="flex shrink-0 items-baseline justify-between gap-2">
            <span
              className={`font-mono-num font-bold tracking-tight tabular-nums ${fill ? 'text-3xl' : 'text-2xl'}`}
              style={{ color: theme.colors.text }}
            >
              {formattedValue}
            </span>
            <span
              className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset tabular-nums"
              style={{
                backgroundColor: badgeBg,
                color: badgeFg,
                ['--tw-ring-color' as string]: `color-mix(in srgb, ${badgeFg} 28%, transparent)`,
              }}
            >
              {isPositiveDelta ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {deltaText}
            </span>
          </div>
          <TremorSparkAreaChart data={series} height={62} fill={fill} theme={theme} />
        </div>
      );
    }

    case 'compact_billing_table': {
      const { columns, rows: tableRows } = resolved.table;
      return (
        <div
          className={`overflow-auto rounded-xl border shadow-2xs ${fill ? 'flex h-full w-full flex-col text-xs' : 'text-[11px]'}`}
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
        >
          <table className={`w-full text-left ${fill ? 'h-full' : ''}`}>
            <thead style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={`px-3 py-2 text-[10px] font-semibold uppercase tracking-wider ${col.align === 'right' ? 'text-right' : ''}`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, idx) => (
                <tr key={idx} className="border-t" style={{ borderColor: theme.colors.border }}>
                  {columns.map((col) => {
                    const cell = row[col.key];
                    const formatted = col.format ? formatMetricValue(cell, col.format) : String(cell ?? '—');
                    const isGoodStatus = !/pending|risk|critical|down|fail|degraded|offline/i.test(String(cell ?? ''));
                    return (
                      <td
                        key={col.key}
                        className={`px-3 py-2 ${col.align === 'right' ? 'text-right font-mono-num tabular-nums' : 'font-medium'}`}
                        style={{ color: col.align === 'right' ? theme.colors.textSecondary : theme.colors.text }}
                      >
                        {col.badge ? (
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                            style={{
                              backgroundColor: isGoodStatus ? theme.colors.positiveSoft : theme.colors.warningSoft,
                              color: isGoodStatus ? theme.colors.positive : theme.colors.warning,
                            }}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: isGoodStatus ? theme.colors.positive : theme.colors.warning }}
                            />
                            {String(cell ?? '—')}
                          </span>
                        ) : (
                          formatted
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case 'table_actions_pagination':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-center' : ''}>
          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs shadow-2xs"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
          >
            <span style={{ color: theme.colors.textMuted }}>
              Showing{' '}
              <strong className="font-mono-num tabular-nums" style={{ color: theme.colors.text }}>
                1–{Math.min(10, resolved.table.totalRows)}
              </strong>{' '}
              of <span className="font-mono-num tabular-nums">{resolved.table.totalRows.toLocaleString()}</span> rows
            </span>
            <div className="flex items-center gap-1.5">
              <span className="rounded-lg border px-2.5 py-1 font-medium" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
                Prev
              </span>
              <span className="rounded-lg px-2 py-1 font-semibold shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
                1
              </span>
              <span className="rounded-lg border px-2.5 py-1 font-medium" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
                Next
              </span>
            </div>
          </div>
        </div>
      );

    case 'billing_usage_meter':
      return (
        <div className={fill ? 'flex h-full w-full flex-col justify-center gap-3' : 'space-y-2.5'}>
          <div className="rounded-xl border p-3 space-y-2.5 shadow-2xs" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold truncate" style={{ color: theme.colors.text }}>
                {resolved.billingMeter.planTitle}
              </span>
              <span className="shrink-0 font-mono-num text-sm font-bold tabular-nums" style={{ color: theme.colors.primary }}>
                {resolved.billingMeter.costLabel}
              </span>
            </div>
            <TremorProgressBar
              value={resolved.billingMeter.pct}
              label={resolved.billingMeter.meterLabel}
              valueLabel={resolved.billingMeter.usageLabel}
              tone={resolved.billingMeter.pct >= 80 ? 'warning' : 'primary'}
              theme={theme}
            />
          </div>
        </div>
      );

    case 'filterbar_control':
      return (
        <div className={`flex flex-wrap items-center gap-2 text-xs ${fill ? 'h-full w-full content-center' : 'text-[11px]'}`}>
          <div className="flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 flex-1 min-w-[120px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <Search className="h-3.5 w-3.5 opacity-60" />
            <span style={{ color: theme.colors.textMuted }}>Search…</span>
          </div>
          <span className="rounded-xl border px-2.5 py-1.5 font-medium" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            All Regions
          </span>
          <div className="flex rounded-xl border p-0.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
            <span className="rounded-lg px-2.5 py-0.5 font-semibold shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              30D
            </span>
            <span className="px-2.5 py-0.5" style={{ color: theme.colors.textMuted }}>
              90D
            </span>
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
            <span
              key={String(label)}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ring-1 ring-inset"
              style={{
                backgroundColor: String(bg),
                color: String(fg),
                ['--tw-ring-color' as string]: `color-mix(in srgb, ${String(fg)} 28%, transparent)`,
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: String(fg) }} />
              {label}
            </span>
          ))}
        </div>
      );

    case 'file_upload_dropzone':
      return (
        <div
          className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed text-center px-4 ${fill ? 'h-full w-full flex-1' : 'py-5'}`}
          style={{ borderColor: theme.colors.borderStrong, backgroundColor: theme.colors.canvas }}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full shadow-2xs"
            style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
          >
            <Upload className="h-4.5 w-4.5" />
          </span>
          <span className="mt-2 text-xs font-semibold" style={{ color: theme.colors.text }}>
            {title || 'Drop CSV, Excel, or JSON'}
          </span>
          <span className="text-[10px] leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>
            {subtitle || 'Up to 10 MB'}
          </span>
        </div>
      );

    case 'account_access_card':
      return (
        <div className={`divide-y rounded-xl border overflow-hidden ${fill ? 'flex h-full w-full flex-col justify-evenly text-xs' : 'text-[11px]'}`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
          {resolved.accounts.map((acc) => (
            <div key={acc.name} className="flex flex-1 items-center justify-between px-3 py-2" style={{ borderColor: theme.colors.border }}>
              <span className="flex items-center gap-2 font-medium truncate" style={{ color: theme.colors.text }}>
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                  style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
                >
                  {acc.initials}
                </span>
                <span className="truncate">{acc.name}</span>
              </span>
              <span className="shrink-0 rounded-lg border px-2 py-0.5 text-[10px] font-semibold" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}>
                {acc.role}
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
              <div className="text-sm font-bold tracking-tight truncate" style={{ color: theme.colors.text }}>
                {title || 'Revenue Operations'}
              </div>
              <div className="text-[11px] leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>
                {subtitle || 'Q4 2026 Executive Summary'}
              </div>
            </div>
            <span className="shrink-0 rounded-lg px-2.5 py-1 text-[10px] font-semibold shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              Export
            </span>
          </div>
          <div className="flex gap-4 text-[11px] font-semibold">
            <span className="border-b-2 pb-1.5" style={{ borderColor: theme.colors.primary, color: theme.colors.primary }}>
              Overview
            </span>
            <span className="pb-1.5" style={{ color: theme.colors.textMuted }}>
              Cohorts
            </span>
            <span className="pb-1.5" style={{ color: theme.colors.textMuted }}>
              Billing
            </span>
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
              className={`rounded-xl border p-3 text-center shadow-2xs ${fill ? 'flex flex-col justify-center' : 'p-2.5'}`}
              style={{
                borderColor: feat ? theme.colors.primary : theme.colors.border,
                backgroundColor: feat ? theme.colors.primarySoft : theme.colors.surfaceElevated,
              }}
            >
              <div className="font-semibold" style={{ color: theme.colors.text }}>
                {tier}
              </div>
              <div className="mt-1 font-mono-num text-lg font-bold tabular-nums" style={{ color: feat ? theme.colors.primary : theme.colors.text }}>
                {price}
              </div>
            </div>
          ))}
        </div>
      );

    case 'dialog_confirm_card':
      return (
        <div
          className={`rounded-xl border p-3.5 text-xs shadow-sm ${fill ? 'flex h-full w-full flex-col justify-between' : ''}`}
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
        >
          <div>
            <div className="font-bold tracking-tight" style={{ color: theme.colors.text }}>
              {title || 'Archive workspace?'}
            </div>
            <p className="mt-1 text-[11px] leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>
              {subtitle || 'Exports pause immediately. Restorable within 30 days.'}
            </p>
          </div>
          <div className="mt-3 flex justify-end gap-2 text-[10px] font-semibold">
            <span className="rounded-lg border px-2.5 py-1" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}>
              Cancel
            </span>
            <span className="rounded-lg px-2.5 py-1 text-white shadow-2xs" style={{ backgroundColor: theme.colors.negative }}>
              Archive
            </span>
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
          ].map(([heading, copy], idx) => (
            <div
              key={heading}
              className="flex flex-col justify-between rounded-xl border p-3 shadow-2xs"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
            >
              <div>
                <div className="mb-2 h-1.5 w-7 rounded-full" style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }} />
                <div className="font-semibold" style={{ color: theme.colors.text }}>
                  {heading}
                </div>
                <p className="mt-1 text-[10px] leading-snug" style={{ color: theme.colors.textMuted }}>
                  {copy}
                </p>
              </div>
              <span className="mt-2.5 text-[10px] font-semibold" style={{ color: theme.colors.primary }}>
                Learn more →
              </span>
            </div>
          ))}
        </div>
      );

    case 'form_layouts_preview':
      return (
        <div className={`rounded-xl border p-3.5 text-xs shadow-2xs ${fill ? 'flex h-full w-full flex-col justify-between gap-2.5' : 'space-y-2.5'}`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
          <div>
            <div className="font-semibold tracking-tight" style={{ color: theme.colors.text }}>
              {title || 'Workspace Settings'}
            </div>
            <p className="mt-0.5 text-[10px]" style={{ color: theme.colors.textMuted }}>
              {subtitle || 'Configure billing contact and default region.'}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div>
              <div className="mb-1 font-medium" style={{ color: theme.colors.textSecondary }}>
                Workspace Name
              </div>
              <div className="rounded-lg border px-2.5 py-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}>
                Northstar Analytics
              </div>
            </div>
            <div>
              <div className="mb-1 font-medium" style={{ color: theme.colors.textSecondary }}>
                Primary Region
              </div>
              <div className="rounded-lg border px-2.5 py-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}>
                us-east-1
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 text-[10px] font-semibold">
            <span className="rounded-lg border px-2.5 py-1" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}>
              Cancel
            </span>
            <span className="rounded-lg px-2.5 py-1 shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              Save Changes
            </span>
          </div>
        </div>
      );

    case 'logins_preview':
      return (
        <div className={`mx-auto w-full max-w-xs rounded-xl border p-4 text-xs shadow-sm ${fill ? 'flex h-full flex-col justify-center gap-2.5' : 'space-y-2.5'}`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
          <div className="text-center">
            <div className="font-bold tracking-tight" style={{ color: theme.colors.text }}>
              {title || 'Sign in to workspace'}
            </div>
            <p className="mt-0.5 text-[10px]" style={{ color: theme.colors.textMuted }}>
              {subtitle || 'Enter your work email or continue with SSO'}
            </p>
          </div>
          <div className="space-y-1.5 text-[10px]">
            <div className="rounded-lg border px-2.5 py-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textMuted }}>
              alex@company.com
            </div>
            <div className="rounded-lg px-2.5 py-1.5 text-center font-semibold shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              Continue with Email
            </div>
            <div className="rounded-lg border px-2.5 py-1.5 text-center font-medium" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}>
              Continue with SSO
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
