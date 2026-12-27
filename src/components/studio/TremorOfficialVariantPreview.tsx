import React, { useId } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  CreditCard,
  Inbox,
  LayoutGrid,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Upload,
  Users,
  X,
} from 'lucide-react';
import type { OfficialTremorBlockMeta, ThemeTokens } from '@shared/index.js';
import { TremorBarList } from '../widgets/tremor/TremorBarList.js';
import { TremorCategoryBar } from '../widgets/tremor/TremorCategoryBar.js';
import { TremorProgressCircle } from '../widgets/tremor/TremorProgressCircle.js';
import { TremorProgressBar } from '../widgets/tremor/TremorDataBars.js';
import {
  TremorDonutLegend,
  TremorSparkAreaChart,
  TremorSparkBarChart,
  TremorSparkLineChart,
} from '../widgets/tremor/TremorCharts.js';

function blockSeed(id: string): number {
  const num = Number(id.match(/(\d+)$/)?.[1] || 1);
  return Number.isFinite(num) ? num : 1;
}

function seededSeries(seed: number, count = 8, base = 30): number[] {
  const pts: number[] = [];
  for (let i = 0; i < count; i++) {
    const wave = Math.sin((i + 1) * (0.7 + (seed % 5) * 0.25) + seed * 0.9);
    const trend = seed % 3 === 0 ? -i * 2.2 : i * (3.5 + (seed % 4));
    pts.push(Math.max(8, Math.round(base + trend + wave * (10 + (seed % 7) * 2))));
  }
  return pts;
}

function buildSmoothChartPath(
  values: number[],
  width: number,
  height: number
): { linePath: string; areaPath: string; lastPt: { x: number; y: number } } {
  const minVal = Math.min(...values, 0);
  const maxVal = Math.max(...values, 1);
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
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;
  return { linePath, areaPath, lastPt };
}

function parseNumericHint(raw?: string, fallback = 50): number {
  if (!raw) return fallback;
  const n = Number(raw.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export const TremorOfficialVariantPreview: React.FC<{
  meta: OfficialTremorBlockMeta;
  theme: ThemeTokens;
  fill?: boolean;
  title?: string;
  subtitle?: string;
}> = ({ meta, theme, fill = false, title, subtitle }) => {
  const uid = useId().replace(/:/g, '');
  const v = meta.variant!;
  const traits = new Set(v.traits || []);
  const seed = blockSeed(meta.id);
  const items = v.items ?? [];
  const tabs = v.tabs ?? [];
  const cols = v.columns ?? [];
  const series = v.series ?? [];
  const heading = (fill && title) ? title : v.heading || title || meta.name;
  const subtext = (fill && subtitle) ? subtitle : v.subtext || subtitle;

  const renderChromeTop = () => {
    const hasControls =
      tabs.length > 0 ||
      traits.has('select') ||
      traits.has('switch') ||
      traits.has('date_picker') ||
      (v.heading && !fill);
    if (!hasControls) return null;

    return (
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          {v.heading && !fill && (
            <div className="text-xs font-semibold tracking-tight truncate" style={{ color: theme.colors.text }}>
              {v.heading}
            </div>
          )}
          {tabs.length > 0 && (
            <div
              className="mt-1 inline-flex flex-wrap items-center gap-0.5 rounded-lg border p-0.5"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
            >
              {tabs.slice(0, 3).map((t, idx) => (
                <span
                  key={`${t}_${idx}`}
                  className="rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors"
                  style={{
                    backgroundColor: idx === 0 ? theme.colors.surface : 'transparent',
                    color: idx === 0 ? theme.colors.primary : theme.colors.textMuted,
                    boxShadow: idx === 0 ? theme.colors.shadow : undefined,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        {(traits.has('select') || traits.has('switch') || traits.has('date_picker')) && (
          <div className="flex items-center gap-1.5 text-[10px]">
            {traits.has('date_picker') && (
              <span
                className="inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-medium"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}
              >
                <Calendar className="h-2.5 w-2.5 opacity-70" />
                Last 30d
              </span>
            )}
            {traits.has('select') && (
              <span
                className="inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-medium"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}
              >
                All segments
                <ChevronDown className="h-2.5 w-2.5 opacity-70" />
              </span>
            )}
            {traits.has('switch') && (
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-medium"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}
              >
                <span
                  className="h-2.5 w-4.5 rounded-full p-0.5 flex justify-end"
                  style={{ backgroundColor: theme.colors.primary }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                Compare
              </span>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderChromeBottom = (skipSummaryList = false) => {
    const showSummary = !skipSummaryList && traits.has('summary_list') && items.length > 0;
    const showCallout = traits.has('callout');
    const showFooter = traits.has('footer_link');
    if (!showSummary && !showCallout && !showFooter) return null;

    return (
      <div className="mt-2.5 space-y-2">
        {showSummary && (
          <div
            className="divide-y rounded-xl border text-[10px] overflow-hidden"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
          >
            {items.slice(0, 3).map((it, idx) => (
              <div key={`${it.label}_${idx}`} className="flex items-center justify-between px-2.5 py-1.5" style={{ borderColor: theme.colors.border }}>
                <span className="flex items-center gap-1.5 truncate" style={{ color: theme.colors.textSecondary }}>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }} />
                  <span className="truncate font-medium">{it.label}</span>
                </span>
                <span className="font-mono-num font-semibold tabular-nums" style={{ color: theme.colors.text }}>
                  {it.value || it.delta || `${42 - idx * 9}%`}
                </span>
              </div>
            ))}
          </div>
        )}
        {showCallout && (
          <div
            className="rounded-xl border border-l-4 px-2.5 py-2 text-[10px]"
            style={{
              borderColor: `color-mix(in srgb, ${theme.colors.primary} 20%, transparent)`,
              borderLeftColor: theme.colors.primary,
              backgroundColor: theme.colors.primarySoft,
              color: theme.colors.textSecondary,
            }}
          >
            <span className="font-semibold" style={{ color: theme.colors.primary }}>Insight · </span>
            {subtext || 'Notable trend shift detected in active period.'}
          </div>
        )}
        {showFooter && (
          <div
            className="flex justify-end border-t pt-1.5 text-[10px] font-semibold"
            style={{ borderColor: theme.colors.border, color: theme.colors.primary }}
          >
            View details →
          </div>
        )}
      </div>
    );
  };

  // ── 1. KPI Cards ───────────────────────────────────────────────────────
  if (meta.categoryId === 'kpi-cards') {
    const cards = items.length
      ? items.slice(0, 3)
      : [
          { label: 'Active Metric', value: `${120 + seed * 14}`, delta: '+8.4%', positive: true },
          { label: 'Conversion', value: `${(24 + (seed % 9) * 2.1).toFixed(1)}%`, delta: '+1.9%', positive: true },
          { label: 'Retention', value: `${(86 + (seed % 7) * 1.4).toFixed(1)}%`, delta: '-0.8%', positive: false },
        ];

    if (traits.has('progress_circle')) {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className={`grid gap-2.5 ${cards.length >= 2 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1'}`}>
            {cards.map((c, idx) => {
              const pct = Math.min(100, Math.max(8, Math.round(parseNumericHint(c.value, 35 + idx * 22))));
              return (
                <div
                  key={`${c.label}_${idx}`}
                  className="flex items-center gap-2.5 rounded-lg border p-2.5"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
                >
                  <TremorProgressCircle value={pct} size={46} strokeWidth={5} theme={theme} />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold truncate" style={{ color: theme.colors.text }}>
                      {c.label}
                    </div>
                    <div className="text-[10px] truncate" style={{ color: theme.colors.textMuted }}>
                      {c.value || `${pct}%`} {c.delta ? `· ${c.delta}` : ''}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {renderChromeBottom(true)}
        </div>
      );
    }

    if (traits.has('progress_bar')) {
      return (
        <div className={fill ? 'flex h-full flex-col justify-evenly gap-2.5' : 'space-y-2.5'}>
          {renderChromeTop()}
          {cards.map((c, idx) => {
            const pct = Math.min(100, Math.max(8, Math.round(parseNumericHint(c.value, 28 + idx * 24))));
            return (
              <TremorProgressBar
                key={`${c.label}_${idx}`}
                value={pct}
                label={c.label}
                valueLabel={c.value || `${pct}%`}
                tone={idx === 1 ? 'warning' : 'primary'}
                theme={theme}
              />
            );
          })}
          {renderChromeBottom(true)}
        </div>
      );
    }

    if (traits.has('category_bar')) {
      const segs = cards.map((c, idx) => ({
        label: c.label,
        value: Math.max(10, Math.round(parseNumericHint(c.value, 35 - idx * 7))),
      }));
      return (
        <div className={fill ? 'flex h-full flex-col justify-center gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <TremorCategoryBar segments={segs} markerPct={72} markerLabel={`Target ${72}%`} theme={theme} />
          {renderChromeBottom(true)}
        </div>
      );
    }

    if (traits.has('spark') || traits.has('area') || traits.has('line')) {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2.5' : 'space-y-2.5'}>
          {renderChromeTop()}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {cards.map((c, idx) => {
              const isPos = c.positive !== false;
              const deltaColor = isPos ? theme.colors.positive : theme.colors.negative;
              const deltaBg = isPos ? theme.colors.positiveSoft : theme.colors.negativeSoft;
              return (
                <div
                  key={`${c.label}_${idx}`}
                  className="rounded-xl border p-3 space-y-2 shadow-2xs"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
                >
                  <div className="flex items-center justify-between gap-1.5 text-[10px]">
                    <span className="font-medium truncate" style={{ color: theme.colors.textMuted }}>
                      {c.label}
                    </span>
                    {c.delta && (
                      <span
                        className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold tabular-nums ring-1 ring-inset"
                        style={{
                          backgroundColor: deltaBg,
                          color: deltaColor,
                          ['--tw-ring-color' as string]: `color-mix(in srgb, ${deltaColor} 28%, transparent)`,
                        }}
                      >
                        {isPos ? <ArrowUpRight className="h-2.5 w-2.5" /> : <ArrowDownRight className="h-2.5 w-2.5" />}
                        {c.delta}
                      </span>
                    )}
                  </div>
                  <div className="font-mono-num text-lg font-bold tracking-tight tabular-nums" style={{ color: theme.colors.text }}>
                    {c.value || `${(seed * 12 + idx * 41)}`}
                  </div>
                  {traits.has('line') ? (
                    <TremorSparkLineChart data={seededSeries(seed + idx, 8, 30)} color={deltaColor} height={30} theme={theme} />
                  ) : (
                    <TremorSparkAreaChart data={seededSeries(seed + idx, 8, 30)} color={theme.chartPalette[idx % theme.chartPalette.length]} height={30} theme={theme} />
                  )}
                </div>
              );
            })}
          </div>
          {renderChromeBottom(true)}
        </div>
      );
    }

    // Stat cards (variants 01..11, 20, 24, 28, 29)
    return (
      <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
        {renderChromeTop()}
        <div className={`grid gap-2.5 ${cards.length >= 2 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1'}`}>
          {cards.map((c, idx) => {
            const isPos = c.positive !== false;
            const deltaColor = isPos ? theme.colors.positive : theme.colors.negative;
            const deltaBg = isPos ? theme.colors.positiveSoft : theme.colors.negativeSoft;
            const cardAccent = theme.chartPalette[idx % theme.chartPalette.length];
            return (
              <div
                key={`${c.label}_${idx}`}
                className="relative flex flex-col justify-between overflow-hidden rounded-xl border p-3 shadow-2xs"
                style={{
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surfaceElevated,
                  borderLeftWidth: traits.has('accent_bar') ? '3px' : undefined,
                  borderLeftColor: traits.has('accent_bar') ? cardAccent : undefined,
                }}
              >
                <div className="flex items-start justify-between gap-1.5">
                  <span className="text-[10px] font-medium truncate" style={{ color: theme.colors.textMuted }}>
                    {c.label}
                  </span>
                  {c.delta && (traits.has('badge') || traits.has('status_pill')) ? (
                    <span
                      className="inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold tabular-nums ring-1 ring-inset"
                      style={{
                        backgroundColor: deltaBg,
                        color: deltaColor,
                        ['--tw-ring-color' as string]: `color-mix(in srgb, ${deltaColor} 28%, transparent)`,
                      }}
                    >
                      {isPos ? <ArrowUpRight className="h-2.5 w-2.5" /> : <ArrowDownRight className="h-2.5 w-2.5" />}
                      {c.delta}
                    </span>
                  ) : c.delta ? (
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-semibold tabular-nums" style={{ color: deltaColor }}>
                      {isPos ? <ArrowUpRight className="h-2.5 w-2.5" /> : <ArrowDownRight className="h-2.5 w-2.5" />}
                      {c.delta}
                    </span>
                  ) : null}
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-1.5">
                  <span className="font-mono-num text-xl font-bold tracking-tight tabular-nums" style={{ color: theme.colors.text }}>
                    {c.value || `${(seed + 1) * (idx + 2) * 17}`}
                  </span>
                  {traits.has('prev_stat') && (
                    <span className="text-[9px] font-medium" style={{ color: theme.colors.textMuted }}>
                      vs prior
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full" style={{ backgroundColor: theme.colors.surfaceMuted }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min(94, 52 + ((seed * 7 + idx * 17) % 40))}%`,
                      backgroundColor: cardAccent,
                      opacity: 0.72,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        {renderChromeBottom(true)}
      </div>
    );
  }

  // ── 2. Area / Line / Bar / Spark / Chart Compositions ──────────────────
  if (
    meta.categoryId === 'area-charts' ||
    meta.categoryId === 'line-charts' ||
    meta.categoryId === 'bar-charts' ||
    meta.categoryId === 'spark-charts' ||
    meta.categoryId === 'chart-compositions'
  ) {
    const s1 = seededSeries(seed, 9, 34);
    const s2 = seededSeries(seed + 5, 9, 22);
    const sLabels = series.length ? series : items.slice(0, 2).map((i) => i.label);

    if (meta.categoryId === 'spark-charts') {
      const sparkItems = items.length
        ? items.slice(0, 3)
        : [
            { label: 'AAPL', value: '$194.20', delta: '+1.8%', positive: true },
            { label: 'MSFT', value: '$442.10', delta: '+2.4%', positive: true },
            { label: 'NVDA', value: '$138.60', delta: '-0.6%', positive: false },
          ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2.5' : 'space-y-2.5'}>
          {renderChromeTop()}
          <div className="grid grid-cols-3 gap-2.5">
            {sparkItems.map((it, idx) => {
              const isPos = it.positive !== false;
              const tone = isPos ? theme.colors.positive : theme.colors.negative;
              return (
                <div
                  key={`${it.label}_${idx}`}
                  className="rounded-xl border p-2.5 shadow-2xs space-y-1.5"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-semibold truncate" style={{ color: theme.colors.text }}>{it.label}</span>
                    <span
                      className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold tabular-nums"
                      style={{ backgroundColor: isPos ? theme.colors.positiveSoft : theme.colors.negativeSoft, color: tone }}
                    >
                      {it.delta || '+4.1%'}
                    </span>
                  </div>
                  {it.value && (
                    <div className="font-mono-num text-sm font-bold tabular-nums" style={{ color: theme.colors.text }}>
                      {it.value}
                    </div>
                  )}
                  <div>
                    {seed % 3 === 0 ? (
                      <TremorSparkBarChart data={seededSeries(seed + idx, 8, 25)} color={theme.chartPalette[idx % theme.chartPalette.length]} height={30} theme={theme} />
                    ) : seed % 2 === 0 ? (
                      <TremorSparkLineChart data={seededSeries(seed + idx, 8, 25)} color={tone} height={30} theme={theme} />
                    ) : (
                      <TremorSparkAreaChart data={seededSeries(seed + idx, 8, 25)} color={theme.chartPalette[idx % theme.chartPalette.length]} height={30} theme={theme} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          {renderChromeBottom(true)}
        </div>
      );
    }

    if (traits.has('bar_list') && items.length) {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <TremorBarList
            data={items.slice(0, 4).map((it, idx) => ({
              name: it.label,
              value: parseNumericHint(it.value, 90 - idx * 18),
              displayValue: it.value || `${90 - idx * 18}`,
            }))}
            theme={theme}
          />
          {renderChromeBottom(true)}
        </div>
      );
    }

    if (traits.has('category_bar')) {
      const segs = items.length
        ? items.slice(0, 4).map((it, idx) => ({ label: it.label, value: parseNumericHint(it.value, 30 - idx * 5) }))
        : [
            { label: 'Core', value: 48 },
            { label: 'Growth', value: 32 },
            { label: 'Reserve', value: 20 },
          ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2.5'}>
          {renderChromeTop()}
          <TremorCategoryBar segments={segs} markerPct={70} markerLabel="Benchmark" theme={theme} />
          {renderChromeBottom(true)}
        </div>
      );
    }

    const isBar = meta.categoryId === 'bar-charts' || (traits.has('bar') && !traits.has('area'));
    const isLine = meta.categoryId === 'line-charts' || (traits.has('line') && !traits.has('area'));
    const isHorizontal = traits.has('horizontal_bars');
    const isStacked = traits.has('stacked') || traits.has('percent_stack');
    const p1 = buildSmoothChartPath(s1, 320, 86);
    const p2 = buildSmoothChartPath(s2, 320, 86);

    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2.5' : 'space-y-2.5'}>
        {renderChromeTop()}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]" style={{ color: theme.colors.textSecondary }}>
          <div className="flex flex-wrap items-center gap-3">
            {sLabels.slice(0, 3).map((sl, idx) => (
              <span key={sl} className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }} />
                {sl}
              </span>
            ))}
          </div>
          {meta.unitSpec && (
            <span
              className="rounded-full px-2 py-0.5 font-mono-num text-[10px] font-semibold tabular-nums ring-1 ring-inset"
              style={{
                backgroundColor: theme.colors.primarySoft,
                color: theme.colors.primary,
                ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.primary} 25%, transparent)`,
              }}
            >
              {items[0]?.value || meta.unitSpec.sampleDisplay}
            </span>
          )}
        </div>
        {isHorizontal ? (
          <div className="space-y-2">
            {(items.length ? items.slice(0, 3) : [
              { label: 'Core Tier', value: meta.unitSpec?.sampleDisplay || '72%' },
              { label: 'Growth Tier', value: items[1]?.value || '54%' },
              { label: 'Edge Tier', value: items[2]?.value || '38%' },
            ]).map((it, idx) => {
              const w = Math.max(24, Math.min(96, 86 - idx * 21));
              const c = theme.chartPalette[idx % theme.chartPalette.length];
              return (
                <div key={`${it.label}_${idx}`} className="flex items-center gap-2 text-[10px]">
                  <span className="w-20 truncate font-medium" style={{ color: theme.colors.textMuted }}>{it.label}</span>
                  <div className="h-2.5 flex-1 rounded-full overflow-hidden ring-1 ring-inset" style={{ backgroundColor: theme.colors.surfaceMuted, ['--tw-ring-color' as string]: theme.colors.border }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${w}%`,
                        background: `linear-gradient(90deg, color-mix(in srgb, ${c} 75%, ${theme.colors.surface}) 0%, ${c} 100%)`,
                      }}
                    />
                  </div>
                  <span className="w-16 text-right font-mono-num font-semibold tabular-nums" style={{ color: theme.colors.text }}>{it.value || `${w}%`}</span>
                </div>
              );
            })}
          </div>
        ) : isBar ? (
          <div className="relative flex h-22 items-end gap-2 px-1 pt-1">
            <div className="pointer-events-none absolute inset-x-1 inset-y-1 flex flex-col justify-between">
              {[0, 1, 2].map((g) => (
                <div key={g} className="w-full border-t border-dashed" style={{ borderColor: theme.colors.gridLine }} />
              ))}
            </div>
            {s1.slice(0, 6).map((val, idx) => {
              const max = Math.max(...s1, ...s2, 1);
              if (isStacked) {
                const topH = Math.max(10, Math.round((s2[idx] / (max * 1.6)) * 100));
                const botH = Math.max(14, Math.round((val / (max * 1.6)) * 100));
                return (
                  <div key={idx} className="relative z-10 flex h-full flex-1 flex-col items-center justify-end gap-0.5">
                    <div className="w-4 rounded-t-md" style={{ height: `${topH}%`, backgroundColor: theme.chartPalette[1] }} />
                    <div className="w-4 rounded-b-xs" style={{ height: `${botH}%`, backgroundColor: theme.colors.primary }} />
                  </div>
                );
              }
              return (
                <div key={idx} className="relative z-10 flex h-full flex-1 items-end justify-center gap-1">
                  <div
                    className="w-3 rounded-t-md"
                    style={{
                      height: `${Math.max(14, Math.round((val / max) * 100))}%`,
                      background: `linear-gradient(180deg, ${theme.colors.primary} 0%, color-mix(in srgb, ${theme.colors.primary} 65%, ${theme.colors.surface}) 100%)`,
                    }}
                  />
                  {(series.length > 1 || seed % 2 === 1) && (
                    <div
                      className="w-3 rounded-t-md"
                      style={{
                        height: `${Math.max(12, Math.round((s2[idx] / max) * 100))}%`,
                        backgroundColor: theme.colors.borderStrong,
                        opacity: 0.72,
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <svg viewBox="0 0 320 86" className={fill ? 'h-24 w-full flex-1' : 'h-21 w-full'} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={`ov-a1-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={theme.chartPalette[0]} stopOpacity={isStacked ? 0.36 : 0.28} />
                <stop offset="100%" stopColor={theme.chartPalette[0]} stopOpacity={0.01} />
              </linearGradient>
              <linearGradient id={`ov-a2-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={theme.chartPalette[1]} stopOpacity={isStacked ? 0.28 : 0.2} />
                <stop offset="100%" stopColor={theme.chartPalette[1]} stopOpacity={0.01} />
              </linearGradient>
            </defs>
            {[20, 44, 68].map((gy) => (
              <line key={gy} x1="0" y1={gy} x2="320" y2={gy} stroke={theme.colors.gridLine} strokeDasharray="3 3" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
            ))}
            {!isLine && <path d={p1.areaPath} fill={`url(#ov-a1-${uid})`} />}
            <path d={p1.linePath} fill="none" stroke={theme.chartPalette[0]} strokeWidth="2.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <circle cx={p1.lastPt.x} cy={p1.lastPt.y} r="3.2" fill={theme.chartPalette[0]} stroke={theme.colors.surface} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            {(sLabels.length > 1 || seed % 2 === 0) && (
              <>
                {!isLine && <path d={p2.areaPath} fill={`url(#ov-a2-${uid})`} />}
                <path d={p2.linePath} fill="none" stroke={theme.chartPalette[1]} strokeWidth="1.9" strokeLinecap="round" strokeDasharray={isLine ? '4 3' : undefined} vectorEffect="non-scaling-stroke" />
              </>
            )}
          </svg>
        )}
        {cols.length > 0 && (
          <div
            className="rounded-lg border px-2.5 py-1.5 text-[10px]"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textMuted }}
          >
            Columns: <span className="font-medium" style={{ color: theme.colors.text }}>{cols.join(' · ')}</span>
          </div>
        )}
        {renderChromeBottom()}
      </div>
    );
  }

  // ── 3. Donut Charts ────────────────────────────────────────────────────
  if (meta.categoryId === 'donut-charts') {
    const slices = items.length
      ? items.slice(0, 4).map((it, idx) => ({
          label: it.label,
          value: Math.max(1, parseNumericHint(it.value, 40 - idx * 8)),
          display: it.delta || it.value || `${35 - idx * 7}%`,
        }))
      : [
          { label: 'Travel', value: 42, display: '$6,730' },
          { label: 'IT & equipment', value: 28, display: '$4,120' },
          { label: 'Training', value: 18, display: '$2,590' },
          { label: 'Office supplies', value: 12, display: '$1,680' },
        ];

    if (meta.id === 'donut-chart-02' || (traits.has('progress_circle') && !traits.has('donut'))) {
      const rings = items.length
        ? items.slice(0, 4)
        : [
            { label: 'Europe', value: '56.5%' },
            { label: 'Central Europe', value: '62.1%' },
            { label: 'North Europe', value: '74.8%' },
            { label: 'Asia', value: '66.4%' },
          ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="grid grid-cols-2 gap-2">
            {rings.map((r, idx) => {
              const pct = Math.min(100, Math.max(10, Math.round(parseNumericHint(r.value, 52 + idx * 11))));
              return (
                <div
                  key={`${r.label}_${idx}`}
                  className="flex items-center gap-2 rounded-lg border p-2"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
                >
                  <TremorProgressCircle value={pct} size={40} strokeWidth={5} theme={theme} />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold truncate" style={{ color: theme.colors.text }}>
                      {r.label}
                    </div>
                    <div className="text-[10px] tabular-nums" style={{ color: theme.colors.textMuted }}>
                      {r.value || `${pct}%`}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (meta.id === 'donut-chart-03' || meta.id === 'donut-chart-04') {
      const tabA = meta.id === 'donut-chart-03' ? 'By Category' : 'Asset Class';
      const tabB = meta.id === 'donut-chart-03' ? 'By Month' : 'Region';
      const totalAmt = meta.id === 'donut-chart-03' ? '$15,120' : '$148.2K';
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="flex items-center justify-between gap-2 mb-2 border-b pb-1.5" style={{ borderColor: theme.colors.border }}>
            <div className="flex items-center gap-1 rounded-md p-0.5 text-[10px]" style={{ backgroundColor: theme.colors.canvas }}>
              <span className="rounded px-2 py-0.5 font-semibold" style={{ backgroundColor: theme.colors.surface, color: theme.colors.text }}>
                {tabA}
              </span>
              <span className="px-2 py-0.5" style={{ color: theme.colors.textMuted }}>
                {tabB}
              </span>
            </div>
            <span className="text-[10px] font-semibold tabular-nums" style={{ color: theme.colors.primary }}>
              {totalAmt}
            </span>
          </div>
          <TremorDonutLegend items={slices} totalLabel={totalAmt} fill={fill} theme={theme} />
        </div>
      );
    }

    const miniDonut = (centerText: string, centerSub = 'Total') => {
      const r = 30;
      const circ = 2 * Math.PI * r;
      const donutSlices = slices.slice(0, 4);
      const tot = donutSlices.reduce((a, b) => a + b.value, 0) || 1;
      let acc = 0;
      return (
        <div className="relative h-20 w-20 shrink-0">
          <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="40" cy="40" r={r} fill="none" stroke={theme.colors.surfaceMuted} strokeWidth="9" />
            {donutSlices.map((s, idx) => {
              const frac = s.value / tot;
              const dash = Math.max(0, frac * circ - 2);
              const off = -acc;
              acc += frac * circ;
              return (
                <circle
                  key={`${s.label}_${idx}`}
                  cx="40"
                  cy="40"
                  r={r}
                  fill="none"
                  stroke={theme.chartPalette[idx % theme.chartPalette.length]}
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={`${dash} ${circ - dash}`}
                  strokeDashoffset={off}
                />
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[7px] uppercase tracking-wider font-semibold" style={{ color: theme.colors.textMuted }}>
              {centerSub}
            </span>
            <span className="text-[10px] font-bold tabular-nums" style={{ color: theme.colors.text }}>
              {centerText}
            </span>
          </div>
        </div>
      );
    };

    if (meta.id === 'donut-chart-05') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="grid grid-cols-12 items-center gap-2.5">
            <div className="col-span-5 flex justify-center">
              {miniDonut('$142K', 'Assets')}
            </div>
            <div className="col-span-7 space-y-1">
              {slices.slice(0, 4).map((s, idx) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between rounded-md border px-2 py-1 text-[10px]"
                  style={{ borderColor: theme.colors.border, backgroundColor: idx === 0 ? theme.colors.primarySoft : theme.colors.canvas }}
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="h-2 w-2 shrink-0 rounded-sm" style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }} />
                    <span className="truncate font-medium" style={{ color: theme.colors.text }}>{s.label}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="font-semibold tabular-nums" style={{ color: theme.colors.text }}>{s.display}</span>
                    <span style={{ color: theme.colors.textMuted }}>›</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (meta.id === 'donut-chart-06') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="grid grid-cols-12 items-center gap-2.5">
            <div className="col-span-5 flex justify-center">
              {miniDonut('100%', 'Weight')}
            </div>
            <div className="col-span-7 grid grid-cols-2 gap-1.5">
              {slices.slice(0, 4).map((s, idx) => (
                <div
                  key={s.label}
                  className="rounded-md border p-1.5"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
                >
                  <div className="flex items-center justify-between text-[9px]" style={{ color: theme.colors.textMuted }}>
                    <span className="truncate">{s.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }} />
                  </div>
                  <div className="mt-0.5 text-[11px] font-bold tabular-nums" style={{ color: theme.colors.text }}>
                    {s.display}
                  </div>
                  <div className="text-[9px] tabular-nums" style={{ color: idx % 2 === 0 ? theme.colors.positive : theme.colors.warning }}>
                    {idx % 2 === 0 ? '+2.1% vs goal' : '-0.8% vs goal'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (meta.id === 'donut-chart-07') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="grid grid-cols-12 items-stretch gap-2">
            <div className="col-span-4 flex items-center justify-center rounded-lg border p-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              {miniDonut('$1.4M', 'Mix')}
            </div>
            <div className="col-span-3 flex flex-col justify-center rounded-lg border p-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.primarySoft }}>
              <div className="text-[9px] uppercase tracking-wider font-semibold" style={{ color: theme.colors.textMuted }}>
                Portfolio
              </div>
              <div className="text-[13px] font-bold tabular-nums" style={{ color: theme.colors.text }}>
                $1.42M
              </div>
              <div className="text-[9px] font-semibold" style={{ color: theme.colors.positive }}>
                +8.4% YTD
              </div>
            </div>
            <div className="col-span-5 rounded-lg border p-1.5 space-y-1" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              {slices.slice(0, 4).map((s, idx) => (
                <div key={s.label} className="flex items-center justify-between text-[9px] border-b last:border-b-0 pb-0.5 last:pb-0" style={{ borderColor: theme.colors.border }}>
                  <span className="flex items-center gap-1 truncate font-medium" style={{ color: theme.colors.text }}>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }} />
                    {s.label}
                  </span>
                  <span className="tabular-nums font-semibold" style={{ color: theme.colors.textMuted }}>{s.display}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
        {renderChromeTop()}
        <TremorDonutLegend items={slices} totalLabel={slices[0]?.display || '100%'} fill={fill} theme={theme} />
      </div>
    );
  }

  // ── 4. Bar Lists ───────────────────────────────────────────────────────
  if (meta.categoryId === 'bar-lists') {
    const listItems = items.length
      ? items.slice(0, 4).map((it, idx) => ({
          name: it.label,
          value: Math.max(5, parseNumericHint(it.value, 95 - idx * 18)),
          displayValue: it.value || `${95 - idx * 18}`,
        }))
      : [
          { name: '/home', value: 84, displayValue: '84K' },
          { name: '/blocks', value: 62, displayValue: '62K' },
          { name: '/components', value: 41, displayValue: '41K' },
        ];

    if (meta.id === 'bar-list-02') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="relative">
            <TremorBarList data={listItems.slice(0, 3)} theme={theme} />
            <div
              className="mt-1.5 flex items-center justify-center rounded-md border py-1 text-[10px] font-semibold"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.primary }}
            >
              Show more (12 total)
            </div>
          </div>
        </div>
      );
    }

    if (meta.id === 'bar-list-03') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="mb-2 flex items-center justify-between gap-2">
            <div
              className="flex-1 rounded-md border px-2 py-1 text-[10px]"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textMuted }}
            >
              Filter pages…
            </div>
            <span
              className="rounded-md border px-2 py-1 text-[10px] font-medium"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
            >
              Expand ↗
            </span>
          </div>
          <TremorBarList data={listItems.slice(0, 3)} theme={theme} />
        </div>
      );
    }

    if (meta.id === 'bar-list-04' || meta.id === 'bar-list-05') {
      const orders = [
        { id: 'ID-2340', status: 'Fulfilled', pct: 86, metric: '430 / 500 units', color: '#10b981' },
        { id: 'ID-2344', status: 'In Transit', pct: 64, metric: '320 / 500 units', color: '#3b82f6' },
        { id: 'ID-2351', status: 'Processing', pct: 38, metric: '190 / 500 units', color: '#f59e0b' },
      ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="space-y-2">
            {orders.slice(0, meta.id === 'bar-list-05' ? 2 : 3).map((ord) => (
              <div
                key={ord.id}
                className="rounded-lg border px-2.5 py-1.5"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
              >
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-semibold" style={{ color: theme.colors.text }}>{ord.id}</span>
                    <span className="rounded px-1.5 py-0.2 text-[9px] font-medium" style={{ backgroundColor: theme.colors.primarySoft, color: ord.color }}>
                      {ord.status}
                    </span>
                  </div>
                  <span className="tabular-nums font-semibold" style={{ color: theme.colors.textMuted }}>
                    {meta.id === 'bar-list-05' ? `${ord.pct}%` : ord.metric}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: theme.colors.border }}>
                  <div className="h-full rounded-full" style={{ width: `${ord.pct}%`, backgroundColor: ord.color }} />
                </div>
              </div>
            ))}
            {meta.id === 'bar-list-05' && (
              <div className="flex justify-end text-[10px] font-semibold" style={{ color: theme.colors.primary }}>
                View details →
              </div>
            )}
          </div>
        </div>
      );
    }

    if (meta.id === 'bar-list-06') {
      const geos = [
        { name: 'USA', value: 92, displayValue: '24,510' },
        { name: 'India', value: 76, displayValue: '19,840' },
        { name: 'Germany', value: 58, displayValue: '14,120' },
      ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="mb-2 flex items-center gap-1 rounded-md p-0.5 w-fit text-[10px]" style={{ backgroundColor: theme.colors.canvas }}>
            <span className="rounded px-2 py-0.5 font-semibold" style={{ backgroundColor: theme.colors.surface, color: theme.colors.text }}>
              By Country
            </span>
            <span className="px-2 py-0.5" style={{ color: theme.colors.textMuted }}>
              By City
            </span>
          </div>
          <TremorBarList data={geos} theme={theme} />
        </div>
      );
    }

    if (meta.id === 'bar-list-07') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
          {renderChromeTop()}
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium"
                style={{ borderColor: theme.colors.primary, backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
              >
                Country: USA ×
              </span>
              <span className="text-[10px]" style={{ color: theme.colors.textMuted }}>
                Active filter
              </span>
            </div>
            <span className="text-[10px] font-semibold tabular-nums" style={{ color: theme.colors.text }}>
              61.2K visitors
            </span>
          </div>
          <TremorBarList data={listItems.slice(0, 3)} theme={theme} />
        </div>
      );
    }

    return (
      <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
        {renderChromeTop()}
        <div className="mb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
          <span>Pages</span>
          <span>Views</span>
        </div>
        <TremorBarList data={listItems} theme={theme} />
        {renderChromeBottom(true)}
      </div>
    );
  }

  // ── 5. Tables, Table Actions & Table Pagination ────────────────────────
  if (
    meta.categoryId === 'tables' ||
    meta.categoryId === 'table-actions' ||
    meta.categoryId === 'table-pagination'
  ) {
    const rawCols = cols.filter((c) => c.trim().length > 0);
    const tableCols = rawCols.length ? rawCols : ['Workspace', 'Owner', 'Region', 'Capacity'];
    const rowItems = items.length
      ? items.slice(0, 3)
      : [
          { label: 'Northstar Ops', value: meta.unitSpec?.sampleDisplay || '$14,200', delta: '+8.2%', positive: true },
          { label: 'Helios Core', value: '$9,850', delta: '+3.1%', positive: true },
          { label: 'Kestrel Lab', value: '$4,120', delta: '-1.4%', positive: false },
        ];

    // Special structural Tables: Feature Comparison Matrix (table-10) & Cohort Heatmap (table-11)
    if (meta.id === 'table-10') {
      const featureRows = [
        { feature: 'Audit Log Export', plans: ['—', '30 days', 'Unlimited'] },
        { feature: 'SAML SSO & SCIM ⓘ', plans: ['—', '✓', '✓'] },
        { feature: 'Custom Roles', plans: ['✓', '✓', '✓'] },
      ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="overflow-hidden rounded-xl border text-[10px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <table className="w-full text-left">
              <thead style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
                <tr>
                  <th className="px-2.5 py-1.5 text-[9px] uppercase tracking-wider">Feature</th>
                  <th className="px-2 py-1.5 text-center text-[9px] uppercase">Starter</th>
                  <th className="px-2 py-1.5 text-center text-[9px] uppercase" style={{ color: theme.colors.primary }}>Teams</th>
                  <th className="px-2 py-1.5 text-center text-[9px] uppercase">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {featureRows.map((fr) => (
                  <tr key={fr.feature} className="border-t" style={{ borderColor: theme.colors.border }}>
                    <td className="px-2.5 py-1.5 font-semibold" style={{ color: theme.colors.text }}>{fr.feature}</td>
                    {fr.plans.map((p, pi) => (
                      <td key={pi} className="px-2 py-1.5 text-center font-mono-num" style={{ color: p === '✓' ? theme.colors.positive : p === '—' ? theme.colors.textMuted : theme.colors.text }}>
                        {p}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (meta.id === 'table-11') {
      const cohorts = [
        { cohort: 'Oct Cohort', size: '1,420', weeks: [100, 74, 58, 46] },
        { cohort: 'Nov Cohort', size: '1,680', weeks: [100, 79, 63, 51] },
        { cohort: 'Dec Cohort', size: '1,910', weeks: [100, 82, 68, null] },
      ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="overflow-hidden rounded-xl border text-[10px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <table className="w-full text-left">
              <thead style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
                <tr>
                  <th className="px-2 py-1.5 text-[9px] uppercase">Cohort</th>
                  <th className="px-2 py-1.5 text-right text-[9px] uppercase">Users</th>
                  {['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'].map((w) => (
                    <th key={w} className="px-1.5 py-1.5 text-center text-[9px] uppercase">{w}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cohorts.map((c) => (
                  <tr key={c.cohort} className="border-t" style={{ borderColor: theme.colors.border }}>
                    <td className="px-2 py-1.5 font-semibold" style={{ color: theme.colors.text }}>{c.cohort}</td>
                    <td className="px-2 py-1.5 text-right font-mono-num" style={{ color: theme.colors.textMuted }}>{c.size}</td>
                    {c.weeks.map((pct, wi) => (
                      <td key={wi} className="p-1 text-center font-mono-num text-[9px] font-semibold">
                        {pct === null ? (
                          <span style={{ color: theme.colors.textMuted }}>—</span>
                        ) : (
                          <span
                            className="inline-block w-full rounded py-0.5"
                            style={{
                              backgroundColor: theme.colors.primary,
                              opacity: 0.25 + (pct / 100) * 0.7,
                              color: pct >= 70 ? theme.colors.primaryText : theme.colors.text,
                            }}
                          >
                            {pct}%
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (meta.id === 'table-action-11') {
      const txRows = [
        { amt: '$1,480.00', method: 'Visa •••• 4242', status: 'Paid', customer: 'Acme Corp' },
        { amt: '$890.00', method: 'ACH Direct', status: 'Pending', customer: 'Northwind IO' },
        { amt: '$2,340.00', method: 'Wire Transfer', status: 'Paid', customer: 'Vertex Labs' },
      ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="flex items-center justify-between text-[10px]">
            <div className="flex items-center gap-1 rounded-lg p-0.5" style={{ backgroundColor: theme.colors.canvas }}>
              {['All', 'Paid', 'Pending'].map((tab, ti) => (
                <span
                  key={tab}
                  className="rounded-md px-2 py-0.5 font-semibold"
                  style={{
                    backgroundColor: ti === 0 ? theme.colors.surfaceElevated : 'transparent',
                    color: ti === 0 ? theme.colors.text : theme.colors.textMuted,
                  }}
                >
                  {tab}
                </span>
              ))}
            </div>
            <span className="font-mono-num text-[9px] font-semibold" style={{ color: theme.colors.primary }}>3 transactions</span>
          </div>
          <div className="overflow-hidden rounded-xl border text-[10px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <table className="w-full text-left">
              <thead style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
                <tr>
                  <th className="px-2.5 py-1.5 text-[9px] uppercase">Customer</th>
                  <th className="px-2 py-1.5 text-[9px] uppercase">Method</th>
                  <th className="px-2 py-1.5 text-[9px] uppercase">Status</th>
                  <th className="px-2.5 py-1.5 text-right text-[9px] uppercase">Amount</th>
                </tr>
              </thead>
              <tbody>
                {txRows.map((tx) => (
                  <tr key={tx.customer} className="border-t" style={{ borderColor: theme.colors.border }}>
                    <td className="px-2.5 py-1.5 font-semibold" style={{ color: theme.colors.text }}>{tx.customer}</td>
                    <td className="px-2 py-1.5 font-mono-num" style={{ color: theme.colors.textSecondary }}>{tx.method}</td>
                    <td className="px-2 py-1.5">
                      <span
                        className="rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
                        style={{
                          backgroundColor: tx.status === 'Paid' ? theme.colors.positiveSoft : theme.colors.warningSoft,
                          color: tx.status === 'Paid' ? theme.colors.positive : theme.colors.warning,
                        }}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-2.5 py-1.5 text-right font-mono-num font-bold" style={{ color: theme.colors.text }}>{tx.amt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    const isActionCat = meta.categoryId === 'table-actions';
    const isPagerCat = meta.categoryId === 'table-pagination';
    const hasCheckbox =
      ['table-action-04', 'table-action-05', 'table-action-06', 'table-action-07', 'table-action-08', 'table-action-09', 'table-action-10'].includes(meta.id) ||
      traits.has('checkbox') ||
      traits.has('bulk_checkbox');
    const sortGlyph =
      meta.id === 'table-action-02' || traits.has('sort_arrows')
        ? '↑↓'
        : meta.id === 'table-action-03' || traits.has('sort_triangles')
          ? '▾'
          : meta.id === 'table-action-01' || traits.has('sort_chevrons')
            ? '⌄'
            : '';

    const displayCols =
      meta.id === 'table-action-07'
        ? ['Owner', 'Workspace', 'Region', 'Costs']
        : isPagerCat
          ? [
              tableCols[0] || ['Deployment', 'Token', 'Invoice', 'Cluster', 'Webhook', 'Member', 'Bucket', 'Pipeline'][(seed - 1) % 8],
              tableCols[1] || 'Environment',
              tableCols[2] || 'Latency',
              tableCols[3] || 'State',
            ]
          : tableCols.slice(0, 4);

    const isZebra = meta.id === 'table-02';
    const isBorderedCells = meta.id === 'table-04';
    const isGrouped = meta.id === 'table-05';
    const isProgressCol = meta.id === 'table-09';
    const isFloatingBar = meta.id === 'table-action-08';
    const isInlineActions = meta.id === 'table-action-09';

    const renderPaginationFooter = () => {
      const pageNum = (seed % 4) + 1;
      if (meta.id === 'pagination-05' || meta.id === 'pagination-06' || meta.id === 'pagination-07') {
        const isCircle = meta.id === 'pagination-06';
        const isUnderline = meta.id === 'pagination-07';
        return (
          <div className="flex items-center justify-center pt-0.5 text-[10px]" style={{ color: theme.colors.textMuted }}>
            <div
              className={`inline-flex items-center gap-1 ${meta.id === 'pagination-05' ? 'rounded-full border px-2 py-0.5' : ''}`}
              style={{ borderColor: theme.colors.border, backgroundColor: meta.id === 'pagination-05' ? theme.colors.canvas : 'transparent' }}
            >
              <span className="px-1.5 py-0.5">‹</span>
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  className={`px-2 py-0.5 font-semibold ${isCircle ? 'rounded-full' : isUnderline ? 'border-b-2' : 'rounded-md'}`}
                  style={{
                    backgroundColor: !isUnderline && n === 1 ? theme.colors.primary : 'transparent',
                    borderColor: isUnderline && n === 1 ? theme.colors.primary : 'transparent',
                    color: !isUnderline && n === 1 ? theme.colors.primaryText : isUnderline && n === 1 ? theme.colors.primary : theme.colors.textMuted,
                  }}
                >
                  {n}
                </span>
              ))}
              <span className="px-1">…</span>
              <span className="px-1.5 py-0.5">12</span>
              <span className="px-1.5 py-0.5">›</span>
            </div>
          </div>
        );
      }

      if (meta.id === 'pagination-08') {
        return (
          <div className="flex items-center justify-between text-[10px]" style={{ color: theme.colors.textMuted }}>
            <span className="tabular-nums">Rows 1–8 of 64</span>
            <div className="inline-flex divide-x overflow-hidden rounded-lg border" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              {['Prev', '1', '2', '3', 'Next'].map((lbl, li) => (
                <span
                  key={lbl}
                  className="px-2 py-0.5 font-semibold"
                  style={{
                    backgroundColor: li === 1 ? theme.colors.primarySoft : 'transparent',
                    color: li === 1 ? theme.colors.primary : theme.colors.textSecondary,
                  }}
                >
                  {lbl}
                </span>
              ))}
            </div>
          </div>
        );
      }

      const btnShape = meta.id === 'pagination-01' || meta.id === 'pagination-03' ? 'rounded-full' : 'rounded-md';
      return (
        <div className="flex items-center justify-between text-[10px]" style={{ color: theme.colors.textMuted }}>
          <span className="font-medium tabular-nums">
            {meta.id === 'pagination-03' ? `Showing 1–8 of ${64 + seed * 8}` : meta.id === 'pagination-02' ? `${pageNum} / 12` : `Page ${pageNum} of 12`}
          </span>
          <div className="flex items-center gap-1">
            {meta.id === 'pagination-04' && (
              <span className={`${btnShape} border px-1.5 py-0.5`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>«</span>
            )}
            <span className={`${btnShape} border px-2 py-0.5`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              {meta.id === 'pagination-02' || meta.id === 'pagination-04' ? '‹' : 'Previous'}
            </span>
            <span className={`${btnShape} border px-2 py-0.5`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              {meta.id === 'pagination-02' || meta.id === 'pagination-04' ? '›' : 'Next'}
            </span>
            {meta.id === 'pagination-04' && (
              <span className={`${btnShape} border px-1.5 py-0.5`} style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>»</span>
            )}
          </div>
        </div>
      );
    };

    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
        {renderChromeTop()}

        {/* Table Top Action / Filter Toolbars */}
        {meta.id === 'table-03' && (
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold" style={{ color: theme.colors.textSecondary }}>Active Ledger</span>
            <div className="flex items-center gap-1.5">
              <span className="rounded-md border px-2 py-0.5 font-medium" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}>Filter</span>
              <span className="rounded-md px-2 py-0.5 font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>Export CSV</span>
            </div>
          </div>
        )}
        {meta.id === 'table-06' && (
          <div className="flex items-center justify-between text-[10px]">
            <span style={{ color: theme.colors.textMuted }}>3 workspaces · 92% avg load</span>
            <span className="rounded-md px-2 py-0.5 font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>+ Add workspace</span>
          </div>
        )}
        {meta.id === 'table-07' && (
          <div className="flex items-center gap-2 text-[10px]">
            <span className="rounded-md border px-2 py-0.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}>Region: All Regions ▾</span>
            <span className="rounded-md border px-2 py-0.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}>Status: Live ▾</span>
          </div>
        )}
        {meta.id === 'table-08' && (
          <div className="flex items-center gap-1.5 text-[10px]">
            <span className="flex flex-1 items-center gap-1 rounded-md border px-2 py-0.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textMuted }}>
              <Search className="h-2.5 w-2.5" /> Search…
            </span>
            <span className="rounded-md border px-2 py-0.5 font-medium" style={{ borderColor: theme.colors.primary, backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}>
              Status (2) ▾
            </span>
          </div>
        )}
        {isActionCat && hasCheckbox && !isFloatingBar && (
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="font-semibold" style={{ color: meta.id === 'table-action-10' ? theme.colors.primary : theme.colors.textSecondary }}>
              {meta.id === 'table-action-10' ? '⊟ Select all (2 / 8)' : '2 rows selected'}
            </span>
            <div className="flex items-center gap-1.5">
              {(meta.id === 'table-action-06' || meta.id === 'table-action-10') && (
                <span className="rounded-md border px-2 py-0.5 font-medium" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}>
                  {meta.id === 'table-action-10' ? 'Bulk Status ▾' : 'Export'}
                </span>
              )}
              {(meta.id === 'table-action-05' || meta.id === 'table-action-06') && (
                <span className="rounded-md px-2 py-0.5 font-semibold" style={{ backgroundColor: theme.colors.negativeSoft, color: theme.colors.negative }}>
                  Delete (2)
                </span>
              )}
            </div>
          </div>
        )}

        <div
          className="overflow-hidden rounded-xl border text-[10px] shadow-2xs"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
        >
          <table className="w-full text-left">
            <thead style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
              <tr className={isBorderedCells ? 'divide-x' : ''} style={{ borderColor: theme.colors.border }}>
                {hasCheckbox && <th className="w-6 px-2 py-1.5">{meta.id === 'table-action-10' ? '⊟' : '☑'}</th>}
                {displayCols.map((c, ci) => (
                  <th
                    key={`${c}_${ci}`}
                    className={`px-2 py-1.5 text-[9px] font-semibold uppercase tracking-wider truncate ${meta.id === 'table-action-07' && ci === 3 ? 'text-right' : ''}`}
                    style={{ color: sortGlyph && ci === 0 ? theme.colors.primary : undefined }}
                  >
                    {c}
                    {sortGlyph && ci < 2 && <span className="ml-1">{sortGlyph}</span>}
                  </th>
                ))}
                {isInlineActions && <th className="w-12 px-2 py-1.5 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {rowItems.map((r, idx) => (
                <React.Fragment key={`${r.label}_${idx}`}>
                  {isGrouped && (idx === 0 || idx === 2) && (
                    <tr className="border-t" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
                      <td colSpan={4} className="px-2 py-1 text-[9px] font-bold uppercase tracking-wider" style={{ color: theme.colors.primary }}>
                        {idx === 0 ? '▾ Production Cluster' : '▾ Staging Environment'}
                      </td>
                    </tr>
                  )}
                  <tr
                    className={`border-t ${isBorderedCells ? 'divide-x' : ''}`}
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor:
                        hasCheckbox && idx < 2 && meta.id === 'table-action-04'
                          ? theme.colors.primarySoft
                          : isZebra && idx % 2 === 1
                            ? theme.colors.surfaceMuted
                            : undefined,
                    }}
                  >
                    {hasCheckbox && <td className="px-2 py-1.5">{idx < 2 ? '☑' : '☐'}</td>}
                    <td className="px-2 py-1.5 font-semibold truncate max-w-[115px]" style={{ color: theme.colors.text }}>
                      {meta.id === 'table-action-07' ? ['Elena R.', 'Marcus T.', 'Sora K.'][idx] : r.label}
                    </td>
                    {displayCols.slice(1, 4).map((c, ci) => (
                      <td
                        key={`${c}_${ci}`}
                        className={`px-2 py-1.5 font-mono-num tabular-nums ${meta.id === 'table-action-07' && ci === 2 ? 'text-right font-bold' : ''}`}
                        style={{ color: ci === 0 ? theme.colors.text : theme.colors.textSecondary }}
                      >
                        {ci === 0 ? (
                          <span className="font-semibold">{r.value || meta.unitSpec?.sampleDisplay || `${(idx + 2) * 18}%`}</span>
                        ) : ci === 1 ? (
                          isProgressCol ? (
                            <div className="flex items-center gap-1.5 min-w-[65px]">
                              <div className="h-1.5 flex-1 rounded-full overflow-hidden" style={{ backgroundColor: theme.colors.border }}>
                                <div className="h-full rounded-full" style={{ width: `${[78, 54, 91][idx]}%`, backgroundColor: theme.colors.primary }} />
                              </div>
                              <span className="text-[9px]">{[78, 54, 91][idx]}%</span>
                            </div>
                          ) : (
                            <span className="font-semibold" style={{ color: r.positive === false ? theme.colors.negative : theme.colors.positive }}>
                              {r.delta || 'Active'}
                            </span>
                          )
                        ) : (
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
                            style={{
                              backgroundColor: idx === 2 ? theme.colors.warningSoft : theme.colors.positiveSoft,
                              color: idx === 2 ? theme.colors.warning : theme.colors.positive,
                            }}
                          >
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: idx === 2 ? theme.colors.warning : theme.colors.positive }} />
                            {idx === 2 ? 'Watch' : 'Live'}
                          </span>
                        )}
                      </td>
                    ))}
                    {isInlineActions && (
                      <td className="px-2 py-1.5 text-right whitespace-nowrap font-semibold" style={{ color: theme.colors.textMuted }}>
                        ✎ · ×
                      </td>
                    )}
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
            {meta.id === 'table-06' && (
              <tfoot className="border-t font-semibold" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}>
                <tr>
                  <td colSpan={4} className="px-2 py-1.5 text-[9px] flex-none">
                    Total Combined: $28,170 · 92% SLA
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {isFloatingBar && (
          <div
            className="flex items-center justify-between rounded-full border px-3 py-1 text-[10px] shadow-xs"
            style={{ borderColor: theme.colors.primary, backgroundColor: theme.colors.surfaceElevated }}
          >
            <span className="font-semibold" style={{ color: theme.colors.primary }}>2 selected</span>
            <div className="flex items-center gap-2">
              <span className="font-medium" style={{ color: theme.colors.text }}>Edit</span>
              <span className="font-semibold" style={{ color: theme.colors.negative }}>Delete</span>
            </div>
          </div>
        )}

        {(isPagerCat || traits.has('footer_link')) && renderPaginationFooter()}
      </div>
    );
  }

  // ── 6. Badges ──────────────────────────────────────────────────────────
  if (meta.categoryId === 'badges') {
    const badgeItems = items.length
      ? items
      : [
          { label: 'Operational', positive: true },
          { label: 'Warning', positive: undefined },
          { label: 'Critical', positive: false },
        ];
    const isPill = traits.has('pill');
    const radius = isPill ? 'rounded-full' : 'rounded-lg';

    return (
      <div className={fill ? 'flex h-full flex-col justify-center gap-2' : 'space-y-2'}>
        {renderChromeTop()}
        <div
          className="flex flex-wrap items-center justify-center gap-2 rounded-xl border py-4 px-3"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
        >
          {badgeItems.map((it, idx) => {
            const toneFg =
              it.positive === true
                ? theme.colors.positive
                : it.positive === false
                  ? theme.colors.negative
                  : theme.colors.textSecondary;
            const toneBg =
              it.positive === true
                ? theme.colors.positiveSoft
                : it.positive === false
                  ? theme.colors.negativeSoft
                  : theme.colors.surfaceMuted;

            if (traits.has('trend_arrow')) {
              const Icon = it.positive === true ? ArrowUp : it.positive === false ? ArrowDown : ArrowRight;
              const isOutline = traits.has('outline');
              const isSplitIcon = traits.has('split_icon');
              return (
                <span
                  key={`${it.label}_${idx}`}
                  className={`inline-flex items-center gap-1.5 ${radius} border px-2.5 py-1 text-[11px] font-semibold tabular-nums shadow-2xs`}
                  style={{
                    borderColor: isOutline || isSplitIcon ? theme.colors.borderStrong : toneBg,
                    backgroundColor: isOutline || isSplitIcon ? theme.colors.surfaceElevated : toneBg,
                    color: toneFg,
                  }}
                >
                  {!isSplitIcon && <Icon className="h-3 w-3" />}
                  <span>{it.label}</span>
                  {isSplitIcon && (
                    <span className="rounded p-0.5" style={{ backgroundColor: toneBg }}>
                      <Icon className="h-3 w-3" />
                    </span>
                  )}
                </span>
              );
            }

            if (traits.has('split_key')) {
              return (
                <span
                  key={`${it.label}_${idx}`}
                  className={`inline-flex items-center gap-1.5 ${radius} border py-1 pl-2.5 pr-1.5 text-[11px] shadow-2xs`}
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
                >
                  <span style={{ color: theme.colors.textMuted }}>{it.label}</span>
                  <span className="h-3 w-px" style={{ backgroundColor: theme.colors.border }} />
                  <span className="font-semibold" style={{ color: theme.colors.text }}>{it.value || 'Active'}</span>
                  {traits.has('removable') && <X className="h-3 w-3 opacity-60" style={{ color: theme.colors.textMuted }} />}
                </span>
              );
            }

            if (traits.has('avatar')) {
              const initials = it.label.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
              return (
                <span
                  key={`${it.label}_${idx}`}
                  className="inline-flex items-center gap-1.5 rounded-full border py-1 pl-1 pr-2.5 text-[11px] shadow-2xs"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated, color: theme.colors.text }}
                >
                  <span
                    className="flex h-4.5 w-4.5 items-center justify-center rounded-full text-[8px] font-bold"
                    style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length], color: '#fff' }}
                  >
                    {initials}
                  </span>
                  <span className="font-medium">{it.label}</span>
                  {traits.has('removable') && <X className="h-3 w-3 opacity-60" />}
                </span>
              );
            }

            if (traits.has('solid_split')) {
              return (
                <span
                  key={`${it.label}_${idx}`}
                  className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1 text-[11px] font-medium shadow-xs"
                  style={{
                    backgroundColor: it.positive === false ? theme.colors.negative : theme.colors.positive,
                    color: '#fff',
                  }}
                >
                  <span>{it.label}</span>
                  <span className="h-3 w-px bg-white/35" />
                  <span className="opacity-95 font-semibold">{it.value || 'View'}</span>
                </span>
              );
            }

            if (traits.has('gradient_glow')) {
              const accent = theme.chartPalette[idx % theme.chartPalette.length];
              return (
                <span
                  key={`${it.label}_${idx}`}
                  className="inline-flex items-center rounded-lg border px-3 py-1 text-[11px] font-bold shadow-xs"
                  style={{ borderColor: accent, backgroundColor: theme.colors.primarySoft, color: accent }}
                >
                  {it.label}
                </span>
              );
            }

            if (traits.has('elevated_chip')) {
              return (
                <span
                  key={`${it.label}_${idx}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium shadow-xs"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated, color: theme.colors.text }}
                >
                  <Sparkles className="h-3 w-3" style={{ color: theme.chartPalette[idx % theme.chartPalette.length] }} />
                  {it.label}
                </span>
              );
            }

            if (traits.has('icon_split')) {
              return (
                <span
                  key={`${it.label}_${idx}`}
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] shadow-2xs"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" style={{ color: theme.colors.positive }} />
                  <span className="font-medium" style={{ color: theme.colors.text }}>{it.label}</span>
                  <span className="h-3 w-px" style={{ backgroundColor: theme.colors.border }} />
                  <span className="font-semibold" style={{ color: theme.colors.positive }}>{it.value || 'Active'}</span>
                </span>
              );
            }

            return (
              <span
                key={`${it.label}_${idx}`}
                className={`inline-flex items-center gap-1.5 ${radius} border px-2.5 py-1 text-[11px] font-semibold`}
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated, color: theme.colors.textSecondary }}
              >
                <span>{it.label}</span>
                {it.value && <span style={{ color: toneFg }}>{it.value}</span>}
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  // ── 7. Banners & Empty States ──────────────────────────────────────────
  if (meta.categoryId === 'banners') {
    const isMuted = traits.has('muted_card');
    return (
      <div
        className="flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-xs shadow-xs"
        style={{
          borderColor: isMuted ? theme.colors.borderStrong : `color-mix(in srgb, ${theme.colors.primary} 38%, transparent)`,
          backgroundColor: isMuted ? theme.colors.surfaceMuted : theme.colors.primarySoft,
          color: theme.colors.text,
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: theme.colors.surface, color: theme.colors.primary }}
          >
            <Bell className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <div className="font-semibold truncate">{heading}</div>
            <div className="text-[10px] truncate" style={{ color: theme.colors.textSecondary }}>
              {subtext || items[0]?.label || 'Operational bulletin'} {items[0]?.value ? `· ${items[0].value}` : ''}
            </div>
          </div>
        </div>
        <span className="shrink-0 rounded-lg px-2.5 py-1 text-[10px] font-semibold shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
          {traits.has('dark_accent') ? 'Review' : 'Action'}
        </span>
      </div>
    );
  }

  if (meta.categoryId === 'empty-states') {
    return (
      <div className={fill ? 'flex h-full flex-col justify-between' : ''}>
        {renderChromeTop()}
        <div
          className="flex flex-col items-center justify-center rounded-xl border px-4 py-5 text-center"
          style={{
            borderStyle: traits.has('muted_card') ? 'solid' : 'dashed',
            borderColor: theme.colors.borderStrong,
            backgroundColor: traits.has('muted_card') ? theme.colors.surfaceMuted : theme.colors.canvas,
          }}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full border shadow-2xs"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.primary }}
          >
            <Inbox className="h-4.5 w-4.5" />
          </span>
          <div className="mt-2 text-xs font-semibold" style={{ color: theme.colors.text }}>{heading}</div>
          <div className="mt-0.5 text-[10px] line-clamp-2 max-w-xs" style={{ color: theme.colors.textMuted }}>
            {subtext || 'No data matches this selection yet.'}
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            {meta.unitSpec && (
              <span
                className="rounded-full border px-2 py-0.5 font-mono-num text-[9px] font-semibold tabular-nums"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.textSecondary }}
              >
                {items[0]?.value || meta.unitSpec.sampleDisplay}
              </span>
            )}
            {traits.has('action_button') && (
              <span className="rounded-lg px-2.5 py-1 text-[10px] font-semibold shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
                + Create
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── 8. Dialogs, Form Layouts & Logins ──────────────────────────────────
  if (meta.categoryId === 'dialogs' || meta.categoryId === 'form-layouts' || meta.categoryId === 'logins') {
    const fields = items.length
      ? items.slice(0, 3).map((i) => i.label)
      : meta.categoryId === 'logins'
        ? ['Work email', 'Password']
        : ['Workspace name', 'Target owner'];
    return (
      <div
        className={`rounded-xl border p-3.5 text-xs shadow-xs ${fill ? 'flex h-full flex-col justify-between gap-2.5' : 'space-y-2.5'}`}
        style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
      >
        {renderChromeTop()}
        <div>
          <div className="font-bold tracking-tight truncate" style={{ color: theme.colors.text }}>{heading}</div>
          {subtext && <p className="mt-0.5 text-[10px] line-clamp-2" style={{ color: theme.colors.textMuted }}>{subtext}</p>}
        </div>
        <div className="space-y-1.5 text-[10px]">
          {fields.slice(0, 2).map((f) => (
            <div
              key={f}
              className="flex items-center justify-between rounded-lg border px-2.5 py-1.5 truncate"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textMuted }}
            >
              <span className="truncate">{f}</span>
              <span className="h-1.5 w-8 rounded-full opacity-40" style={{ backgroundColor: theme.colors.borderStrong }} />
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-1.5 text-[10px] font-semibold">
          {meta.categoryId !== 'logins' && (
            <span className="rounded-lg border px-2.5 py-1" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}>
              Cancel
            </span>
          )}
          <span className="rounded-lg px-3 py-1 shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
            {meta.categoryId === 'logins' ? 'Sign in' : 'Confirm'}
          </span>
        </div>
      </div>
    );
  }

  // ── 9. Billing & Usage, Pricing, Feature Sections, Grid Lists, Account, Onboarding, Monitoring, File Upload, Filterbar, Page Shells ──
  if (meta.categoryId === 'file-upload') {
    const hasProgress = traits.has('progress_bar');
    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2.5' : 'space-y-2.5'}>
        <div
          className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-4 text-center"
          style={{
            borderColor: theme.colors.borderStrong,
            backgroundColor: traits.has('muted_card') ? theme.colors.surfaceMuted : theme.colors.canvas,
          }}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full shadow-2xs"
            style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
          >
            <Upload className="h-4.5 w-4.5" />
          </span>
          <div className="mt-2 text-xs font-semibold" style={{ color: theme.colors.text }}>{heading}</div>
          <div className="mt-0.5 text-[10px]" style={{ color: theme.colors.textMuted }}>
            {subtext || 'Drop CSV, XLSX, or JSON files here'}
          </div>
        </div>
        {hasProgress && (
          <div className="rounded-xl border p-2.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <TremorProgressBar
              value={Math.min(92, 48 + (seed % 4) * 12)}
              label={items[0]?.label || 'dataset_export.csv'}
              valueLabel={items[0]?.value || meta.unitSpec?.sampleDisplay || '64%'}
              theme={theme}
            />
          </div>
        )}
      </div>
    );
  }

  if (meta.categoryId === 'onboarding-feed') {
    const steps = items.length
      ? items.slice(0, 3)
      : [
          { label: 'Connect workspace', positive: true },
          { label: 'Invite team members', positive: true },
          { label: 'Publish first report', positive: false },
        ];
    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2.5' : 'space-y-2.5'}>
        {renderChromeTop()}
        {traits.has('progress_bar') && (
          <TremorProgressBar value={Math.min(95, 35 + (seed % 4) * 15)} label={heading} valueLabel={items[0]?.value || meta.unitSpec?.sampleDisplay} theme={theme} />
        )}
        <ol className="divide-y rounded-xl border text-[11px] overflow-hidden" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
          {steps.map((st, idx) => {
            const done = st.positive ?? idx === 0;
            return (
              <li key={`${st.label}_${idx}`} className="flex items-center justify-between gap-2 px-3 py-2" style={{ borderColor: theme.colors.border }}>
                <span className="flex items-center gap-2 min-w-0">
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
                  <span className={done ? 'line-through opacity-60 truncate' : 'font-medium truncate'} style={{ color: theme.colors.text }}>
                    {st.label}
                  </span>
                </span>
                {st.value && (
                  <span className="shrink-0 font-mono-num text-[10px] font-semibold tabular-nums" style={{ color: theme.colors.textMuted }}>
                    {st.value}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  if (meta.categoryId === 'status-monitoring') {
    const barCount = 24;
    const statusItems = items.slice(0, 2);
    const renderBars = (mode: 'healthy' | 'warning' | 'inactive' | 'incidents') => (
      <div
        className="flex h-7 gap-1 rounded-xl border p-1.5"
        style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
      >
        {Array.from({ length: barCount }, (_, i) => {
          const isWarn = mode === 'warning' && (i === 14 || i === 15);
          const isDown = mode === 'incidents' && (i === 7 || i === 18);
          const color =
            mode === 'inactive'
              ? theme.colors.borderStrong
              : isDown
                ? theme.colors.negative
                : isWarn
                  ? theme.colors.warning
                  : theme.colors.positive;
          return <div key={i} className="flex-1 rounded-full" style={{ backgroundColor: color, opacity: mode === 'inactive' ? 0.55 : 1 }} />;
        })}
      </div>
    );

    if (meta.id === 'tracker-03') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2.5' : 'space-y-2.5'}>
          {renderChromeTop()}
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 font-semibold truncate" style={{ color: theme.colors.text }}>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.colors.textMuted }} />
              <span>Staging Worker</span>
            </span>
            <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
              Monitoring paused
            </span>
          </div>
          {renderBars('inactive')}
          <div className="text-[10px]" style={{ color: theme.colors.textMuted }}>Inactive · Last check 14d ago</div>
        </div>
      );
    }

    if (meta.id === 'tracker-07') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          {[
            { svc: 'API Gateway', sla: '100%', state: 'Operational', badIdx: -1 },
            { svc: 'Edge Worker EU', sla: '99.4%', state: '1 warning', badIdx: 11 },
          ].map((row) => (
            <div key={row.svc} className="rounded-xl border p-2 space-y-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold" style={{ color: theme.colors.text }}>▾ {row.svc}</span>
                <span className="font-mono-num font-semibold" style={{ color: row.badIdx >= 0 ? theme.colors.warning : theme.colors.positive }}>
                  {row.sla} · {row.state}
                </span>
              </div>
              <div className="flex h-3 gap-0.5">
                {Array.from({ length: 18 }, (_, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{ backgroundColor: i === row.badIdx ? theme.colors.warning : theme.colors.positive }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (meta.id === 'tracker-08') {
      const checks = [
        { name: 'Compute Cluster', detail: 'Operational · 12ms', tone: theme.colors.positive, badge: 'Healthy' },
        { name: 'Webhook Dispatcher', detail: 'Elevated queue depth', tone: theme.colors.warning, badge: 'Degraded' },
        { name: 'Replica Sync', detail: 'Operational · 0s lag', tone: theme.colors.positive, badge: 'Healthy' },
      ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="divide-y rounded-xl border text-[10px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            {checks.map((c) => (
              <div key={c.name} className="flex items-center justify-between px-2.5 py-2" style={{ borderColor: theme.colors.border }}>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: c.tone }} />
                  <div className="min-w-0">
                    <div className="font-semibold truncate" style={{ color: theme.colors.text }}>{c.name}</div>
                    <div className="text-[9px] truncate" style={{ color: theme.colors.textMuted }}>{c.detail}</div>
                  </div>
                </div>
                <span className="rounded-full px-2 py-0.5 text-[9px] font-semibold" style={{ backgroundColor: theme.colors.canvas, color: c.tone }}>
                  {c.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (meta.id === 'tracker-09') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div
            className="flex items-center justify-between rounded-xl border px-3 py-2.5 text-[11px]"
            style={{ borderColor: theme.colors.positive, backgroundColor: theme.colors.positiveSoft }}
          >
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: theme.colors.positive }} />
              <div>
                <div className="font-bold" style={{ color: theme.colors.text }}>All services are online</div>
                <div className="text-[9px]" style={{ color: theme.colors.textSecondary }}>12 global regions · No active incidents</div>
              </div>
            </div>
            <span className="font-mono-num text-xs font-bold" style={{ color: theme.colors.positive }}>99.98% SLA</span>
          </div>
        </div>
      );
    }

    if (meta.id === 'tracker-10') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="flex items-center justify-between rounded-xl border px-3 py-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <div>
              <div className="text-[11px] font-bold" style={{ color: theme.colors.text }}>Live System Status</div>
              <div className="text-[9px]" style={{ color: theme.colors.textMuted }}>Real-time regional telemetry</div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              Status Page ↗
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[9px]">
            {['US-East · 100%', 'EU-West · 99.9%', 'AP-South · 100%'].map((r) => (
              <div key={r} className="rounded-lg border px-2 py-1.5 text-center font-semibold" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.positive }}>
                ● {r}
              </div>
            ))}
          </div>
        </div>
      );
    }

    const barMode = meta.id === 'tracker-02' ? 'warning' : meta.id === 'tracker-04' || meta.id === 'tracker-05' ? 'incidents' : 'healthy';
    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
        {renderChromeTop()}
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-2 font-semibold truncate" style={{ color: theme.colors.text }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: barMode === 'warning' ? theme.colors.warning : theme.colors.positive }} />
            <span className="truncate">{meta.id === 'tracker-06' ? "Emma's Online-Shop" : heading}</span>
          </span>
          <span
            className="rounded-full px-2 py-0.5 font-mono-num text-[10px] font-bold tabular-nums"
            style={{
              backgroundColor: barMode === 'warning' ? theme.colors.warningSoft : theme.colors.positiveSoft,
              color: barMode === 'warning' ? theme.colors.warning : theme.colors.positive,
            }}
          >
            {items[0]?.value || meta.unitSpec?.sampleDisplay || (barMode === 'warning' ? '99.2% · Alert' : '100% uptime')}
          </span>
        </div>
        {meta.id === 'tracker-06' && (
          <div className="flex flex-wrap gap-1.5 text-[9px]">
            {['Cloud Edge', 'eu-central-1', 'Updated 2m ago'].map((chip) => (
              <span key={chip} className="rounded-md border px-1.5 py-0.5 font-medium" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}>
                {chip}
              </span>
            ))}
          </div>
        )}
        {renderBars(barMode)}
        {meta.id === 'tracker-02' && (
          <div className="flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[10px]" style={{ borderColor: theme.colors.warning, backgroundColor: theme.colors.warningSoft, color: theme.colors.warning }}>
            <span className="font-semibold">⚠ Atypical high requests (340ms p95)</span>
            <span>›</span>
          </div>
        )}
        {meta.id === 'tracker-04' && (
          <div className="grid grid-cols-3 gap-1.5 text-[9px]">
            {[
              { k: 'Uptime', v: '99.4%' },
              { k: 'Incidents', v: '2 resolved' },
              { k: 'Downtime', v: '14m total' },
            ].map((s) => (
              <div key={s.k} className="rounded-lg border px-2 py-1" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
                <div style={{ color: theme.colors.textMuted }}>{s.k}</div>
                <div className="font-mono-num font-bold" style={{ color: theme.colors.text }}>{s.v}</div>
              </div>
            ))}
          </div>
        )}
        {meta.id === 'tracker-05' && (
          <div className="rounded-lg border px-2.5 py-1.5 text-[10px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <div className="flex items-center justify-between font-semibold" style={{ color: theme.colors.text }}>
              <span>▾ Incident #42 · Resolved</span>
              <span className="font-mono-num" style={{ color: theme.colors.textMuted }}>6m · Dec 14</span>
            </div>
            <div className="mt-0.5 text-[9px]" style={{ color: theme.colors.textMuted }}>Upstream TLS handshake timeout recovered automatically.</div>
          </div>
        )}
        {meta.id === 'tracker-01' && statusItems.length > 0 && (
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            {statusItems.map((si, idx) => (
              <div
                key={`${si.label}_${idx}`}
                className="flex items-center justify-between rounded-lg border px-2.5 py-1.5"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
              >
                <span className="truncate font-medium" style={{ color: theme.colors.textMuted }}>{si.label}</span>
                <span className="font-mono-num font-semibold tabular-nums" style={{ color: theme.colors.text }}>{si.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ── 10. Chart Tooltips ─────────────────────────────────────────────────
  if (meta.categoryId === 'chart-tooltips') {
    const tipSeries = series.length ? series.slice(0, 3) : items.length ? items.slice(0, 2).map((i) => i.label) : ['Running', 'Completed'];
    const bars = seededSeries(seed, 6, 36);
    const activeIdx = Math.min(4, 2 + (seed % 3));
    const maxVal = Math.max(...bars, 1);
    const isDarkTip = traits.has('dark_accent') || seed % 5 === 0;

    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
        {renderChromeTop()}
        <div
          className="relative rounded-xl border p-3"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
        >
          <div className="relative flex h-16 items-end gap-2 px-1">
            <div className="pointer-events-none absolute inset-x-1 inset-y-0 flex flex-col justify-between">
              {[0, 1].map((g) => (
                <div key={g} className="w-full border-t border-dashed" style={{ borderColor: theme.colors.gridLine }} />
              ))}
            </div>
            {bars.map((val, idx) => (
              <div key={idx} className="relative z-10 flex h-full flex-1 items-end">
                {idx === activeIdx && (
                  <div
                    className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed"
                    style={{ borderColor: theme.colors.primary }}
                  />
                )}
                <div
                  className="relative z-10 w-full rounded-t-md transition-opacity"
                  style={{
                    height: `${Math.max(20, Math.round((val / maxVal) * 100))}%`,
                    background:
                      idx === activeIdx
                        ? `linear-gradient(180deg, ${theme.colors.primary} 0%, color-mix(in srgb, ${theme.colors.primary} 65%, ${theme.colors.surface}) 100%)`
                        : theme.colors.borderStrong,
                    opacity: idx === activeIdx ? 1 : 0.42,
                  }}
                />
              </div>
            ))}
          </div>
          <div
            className="mt-2.5 rounded-xl border px-3 py-2.5 text-[10px] shadow-md backdrop-blur-sm"
            style={{
              borderColor: isDarkTip ? theme.colors.tooltipBorder : theme.colors.borderStrong,
              backgroundColor: isDarkTip ? theme.colors.tooltipBg : theme.colors.surfaceElevated,
              color: isDarkTip ? theme.colors.tooltipText : theme.colors.text,
            }}
          >
            <div className="flex items-center justify-between border-b pb-1.5 font-semibold" style={{ borderColor: isDarkTip ? 'rgba(255,255,255,0.12)' : theme.colors.border }}>
              <span>{subtext || 'Oct 2024'}</span>
              <span className="font-mono-num opacity-80 tabular-nums">{items[0]?.value || meta.unitSpec?.sampleDisplay || 'Hover'}</span>
            </div>
            <div className="mt-2 flex items-center gap-2.5">
              {traits.has('progress_circle') && (
                <TremorProgressCircle value={Math.min(95, 58 + (seed % 4) * 9)} size={36} strokeWidth={4} theme={theme} />
              )}
              {traits.has('donut') && (
                <span
                  className="h-7 w-7 shrink-0 rounded-full border-4"
                  style={{ borderColor: `${theme.chartPalette[0]} ${theme.chartPalette[1]} ${theme.chartPalette[2]} ${theme.chartPalette[0]}` }}
                />
              )}
              <div className="min-w-0 flex-1 space-y-1">
                {tipSeries.map((lbl, idx) => (
                  <div key={`${lbl}_${idx}`} className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }} />
                      <span className="truncate">{lbl}</span>
                    </span>
                    <span className="font-mono-num font-bold tabular-nums">
                      {items[idx]?.value || (idx === 0 ? meta.unitSpec?.sampleDisplay : undefined) || `${(seed * 19 + idx * 47 + 84).toLocaleString()}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {traits.has('category_bar') && (
              <div className="mt-2">
                <TremorCategoryBar
                  segments={[
                    { label: tipSeries[0] || 'A', value: 58 },
                    { label: tipSeries[1] || 'B', value: 42 },
                  ]}
                  markerPct={65}
                  theme={theme}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── 11. Filterbar ──────────────────────────────────────────────────────
  if (meta.categoryId === 'filterbar') {
    const filterItems = items.length
      ? items.slice(0, 4)
      : [{ label: 'All workspaces' }, { label: 'Last 30 days' }, { label: 'Active' }];
    return (
      <div className={fill ? 'flex h-full flex-col justify-center gap-2' : 'space-y-2'}>
        {renderChromeTop()}
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-2.5 text-[10px] shadow-2xs"
          style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {filterItems.map((it, idx) => (
              <span
                key={`${it.label}_${idx}`}
                className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-medium"
                style={{
                  borderColor: idx === 0 ? theme.colors.primary : theme.colors.border,
                  backgroundColor: idx === 0 ? theme.colors.primarySoft : theme.colors.canvas,
                  color: idx === 0 ? theme.colors.primary : theme.colors.textSecondary,
                }}
              >
                <span className="truncate max-w-[110px]">{it.label}</span>
                {traits.has('select') && <ChevronDown className="h-2.5 w-2.5 shrink-0 opacity-70" />}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {traits.has('input') && (
              <span
                className="inline-flex items-center gap-1 rounded-lg border px-2 py-1"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textMuted }}
              >
                <Search className="h-2.5 w-2.5" /> Search
              </span>
            )}
            <span className="rounded-lg px-2.5 py-1 font-semibold shadow-2xs" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              Apply
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ── 12. Page Shells ────────────────────────────────────────────────────
  if (meta.categoryId === 'page-shells') {
    const shellWrap = (body: React.ReactNode) => (
      <div
        className={`overflow-hidden rounded-xl border text-[10px] shadow-xs ${fill ? 'flex h-full flex-col justify-between' : ''}`}
        style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
      >
        {body}
      </div>
    );

    if (meta.id === 'page-shell-02') {
      return shellWrap(
        <div className="grid grid-cols-12 gap-2.5 p-2.5">
          <div
            className="col-span-4 flex flex-col justify-between rounded-lg border p-2"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
          >
            <div>
              <div className="text-[9px] font-semibold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                Region
              </div>
              <div
                className="mt-1 flex items-center justify-between rounded-md border px-2 py-1 text-[10px] font-medium"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
              >
                <span>US-East</span>
                <ChevronDown className="h-2.5 w-2.5 opacity-60" />
              </div>
            </div>
            <div className="mt-2 pt-2 border-t" style={{ borderColor: theme.colors.border }}>
              <div className="text-[9px]" style={{ color: theme.colors.textMuted }}>Active quota</div>
              <div className="font-mono-num text-xs font-bold" style={{ color: theme.colors.primary }}>84.2%</div>
            </div>
          </div>
          <div className="col-span-8 grid grid-cols-2 gap-2">
            {['Compute', 'Storage', 'Latency', 'Errors'].map((card, i) => (
              <div
                key={card}
                className="rounded-lg border p-2"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
              >
                <div className="text-[9px]" style={{ color: theme.colors.textMuted }}>{card}</div>
                <div className="mt-1 font-mono-num text-xs font-bold" style={{ color: theme.colors.text }}>
                  {['$1,420', '2.8 TB', '18 ms', '0.02%'][i]}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (meta.id === 'page-shell-03') {
      const tabs = items.length ? items.slice(0, 3).map((i) => i.label) : ['Dashboard', 'Workspaces', 'Settings'];
      return shellWrap(
        <>
          <div className="flex items-center justify-between border-b px-3 pt-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <div className="flex items-center gap-3">
              {tabs.map((t, i) => (
                <span
                  key={`${t}_${i}`}
                  className="border-b-2 pb-1.5 font-semibold"
                  style={{
                    borderColor: i === 0 ? theme.colors.primary : 'transparent',
                    color: i === 0 ? theme.colors.primary : theme.colors.textMuted,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="mb-1.5 rounded-md px-2 py-0.5 font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              + New
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 p-2.5">
            {[
              { k: 'MRR', v: '$48.2K', d: '+6.4%' },
              { k: 'Retention', v: '94.1%', d: '+1.2%' },
              { k: 'Seats', v: '1,240', d: '+38' },
            ].map((kpi) => (
              <div key={kpi.k} className="rounded-lg border p-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
                <div className="flex items-center justify-between text-[9px]" style={{ color: theme.colors.textMuted }}>
                  <span>{kpi.k}</span>
                  <span className="font-semibold" style={{ color: theme.colors.positive }}>{kpi.d}</span>
                </div>
                <div className="mt-1 font-mono-num text-xs font-bold" style={{ color: theme.colors.text }}>{kpi.v}</div>
              </div>
            ))}
          </div>
        </>
      );
    }

    if (meta.id === 'page-shell-04') {
      return shellWrap(
        <>
          <div className="flex items-center justify-between gap-2 border-b px-2.5 py-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <span
              className="flex flex-1 items-center gap-1.5 rounded-md border px-2 py-1"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textMuted }}
            >
              <Search className="h-2.5 w-2.5" /> Search reports…
            </span>
            <span className="rounded-md px-2 py-1 font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
              + Add Report
            </span>
          </div>
          <div className="p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-[9px] font-semibold" style={{ color: theme.colors.text }}>
              <span>▾ Q4 Executive Reports (3)</span>
              <span style={{ color: theme.colors.textMuted }}>Updated 2h ago</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {['Revenue', 'Churn', 'Pipeline'].map((r, i) => (
                <div key={r} className="rounded-lg border p-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
                  <div className="font-semibold" style={{ color: theme.colors.text }}>{r}</div>
                  <div className="mt-0.5 text-[9px]" style={{ color: theme.colors.textMuted }}>{['PDF · 12p', 'CSV · Live', 'Board'][i]}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      );
    }

    if (meta.id === 'page-shell-05') {
      return shellWrap(
        <div className="p-2.5 space-y-2">
          <div
            className="flex items-center justify-between rounded-lg border px-2.5 py-1.5"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-md" style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}>
                <LayoutGrid className="h-3 w-3" />
              </span>
              <div>
                <div className="font-semibold" style={{ color: theme.colors.text }}>Analytics Datasets</div>
                <div className="text-[9px]" style={{ color: theme.colors.textMuted }}>Warehouse &amp; Sync Logs</div>
              </div>
            </div>
            <ChevronDown className="h-3 w-3 opacity-60" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {['Snowflake', 'Postgres', 'S3 Export'].map((src, i) => (
              <div key={src} className="rounded-lg border p-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
                <div className="flex items-center justify-between">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: theme.colors.positive }} />
                  <span className="text-[8px]" style={{ color: theme.colors.textMuted }}>{i === 2 ? '5m' : 'Live'}</span>
                </div>
                <div className="mt-1 font-semibold truncate" style={{ color: theme.colors.text }}>{src}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (meta.id === 'page-shell-06') {
      const dirRows = [
        { name: 'Monthly Cohort Report', owner: 'Finance', stat: '$84.2K' },
        { name: 'Infrastructure Utilization', owner: 'Platform', stat: '99.94%' },
        { name: 'Enterprise Onboarding SLA', owner: 'Success', stat: '14 teams' },
      ];
      return shellWrap(
        <>
          <div className="flex items-center justify-between border-b px-2.5 py-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <span className="font-semibold" style={{ color: theme.colors.text }}>Workspace Directory</span>
            <div className="flex items-center gap-1.5">
              <span className="rounded border px-1.5 py-0.5 text-[9px]" style={{ borderColor: theme.colors.border, color: theme.colors.textMuted }}>
                All Teams ▾
              </span>
              <span className="rounded px-2 py-0.5 font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
                Create
              </span>
            </div>
          </div>
          <div className="divide-y" style={{ borderColor: theme.colors.border }}>
            {dirRows.map((row) => (
              <div key={row.name} className="flex items-center justify-between px-2.5 py-1.5" style={{ backgroundColor: theme.colors.surfaceElevated }}>
                <div className="min-w-0">
                  <div className="font-semibold truncate" style={{ color: theme.colors.text }}>{row.name}</div>
                  <div className="text-[9px]" style={{ color: theme.colors.textMuted }}>{row.owner}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono-num font-semibold" style={{ color: theme.colors.primary }}>{row.stat}</span>
                  <span style={{ color: theme.colors.textMuted }}>›</span>
                </div>
              </div>
            ))}
          </div>
        </>
      );
    }

    const navItems = items.length ? items.slice(0, 2).map((i) => i.label) : ['Overview', 'Detail'];
    return shellWrap(
      <>
        <div className="flex items-center justify-between border-b px-3 py-2" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
          <div className="flex items-center gap-1">
            {navItems.map((n, idx) => (
              <span
                key={`${n}_${idx}`}
                className="rounded-md px-2 py-0.5 font-medium"
                style={{
                  backgroundColor: idx === 0 ? theme.colors.primarySoft : 'transparent',
                  color: idx === 0 ? theme.colors.primary : theme.colors.textMuted,
                }}
              >
                {n}
              </span>
            ))}
          </div>
          <span
            className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[9px]"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}
          >
            Last 30d <ChevronDown className="h-2.5 w-2.5" />
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 p-2.5">
          {[
            { title: 'Primary Metric', val: meta.unitSpec?.sampleDisplay || '$48.2K', sub: 'vs prior period' },
            { title: 'Active Workspaces', val: '1,240', sub: '94.1% healthy' },
          ].map((panel) => (
            <div
              key={panel.title}
              className="rounded-lg border p-2.5 shadow-2xs"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}
            >
              <div className="text-[9px]" style={{ color: theme.colors.textMuted }}>{panel.title}</div>
              <div className="mt-1 font-mono-num text-sm font-bold tabular-nums" style={{ color: theme.colors.text }}>{panel.val}</div>
              <div className="mt-0.5 text-[9px]" style={{ color: theme.colors.positive }}>{panel.sub}</div>
            </div>
          ))}
        </div>
      </>
    );
  }

  // ── 13. Pricing Sections ───────────────────────────────────────────────
  if (meta.categoryId === 'pricing-sections') {
    const tiers =
      items.filter((i) => i.value && /[$€£]\d|Custom/i.test(i.value)).length >= 2
        ? items.filter((i) => i.value && /[$€£]\d|Custom/i.test(i.value)).slice(0, 3)
        : [
            { label: 'Starter', value: '$0' },
            { label: 'Growth', value: '$29' },
            { label: 'Enterprise', value: 'Custom' },
          ];
    const perks = items.filter((i) => !i.value || !/[$€£]\d|Custom/i.test(i.value)).slice(0, 3).map((i) => i.label);

    if (meta.id === 'pricing-section-01') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="grid grid-cols-12 items-stretch gap-2.5 text-[10px]">
            <div className="col-span-6 flex flex-col justify-center rounded-xl border p-2.5 space-y-1.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              <div className="text-[11px] font-bold" style={{ color: theme.colors.text }}>Everything included</div>
              {['Unlimited seats', 'SAML SSO & audit', '99.99% SLA', 'Priority 24/7'].map((f) => (
                <div key={f} className="flex items-center gap-1.5 text-[9px]" style={{ color: theme.colors.textSecondary }}>
                  <Check className="h-2.5 w-2.5 shrink-0" style={{ color: theme.colors.positive }} />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <div className="col-span-6 flex flex-col justify-between rounded-xl border p-2.5" style={{ borderColor: theme.colors.primary, backgroundColor: theme.colors.primarySoft }}>
              <div>
                <span className="rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
                  Professional
                </span>
                <div className="mt-1.5 font-mono-num text-lg font-bold" style={{ color: theme.colors.text }}>
                  $49<span className="text-[9px] font-normal">/mo</span>
                </div>
              </div>
              <div className="mt-2 rounded-lg py-1 text-center font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
                Start 14-day trial
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (meta.id === 'pricing-section-02') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="grid grid-cols-2 gap-2.5 text-[10px]">
            <div className="flex flex-col justify-between rounded-xl border p-2.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold" style={{ color: theme.colors.text }}>Your Plan</span>
                  <span className="rounded px-1.5 py-0.5 text-[8px]" style={{ backgroundColor: theme.colors.canvas, color: theme.colors.textMuted }}>Current</span>
                </div>
                <div className="mt-1 font-mono-num text-base font-bold" style={{ color: theme.colors.text }}>$0</div>
                <div className="mt-1 text-[9px]" style={{ color: theme.colors.textMuted }}>Up to 3 members · 30d history</div>
              </div>
              <div className="mt-2 rounded-lg border py-1 text-center font-medium" style={{ borderColor: theme.colors.border, color: theme.colors.textMuted }}>
                Active
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border p-2.5" style={{ borderColor: theme.colors.primary, backgroundColor: theme.colors.primarySoft }}>
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold" style={{ color: theme.colors.text }}>Workplace Plus</span>
                  <span className="rounded px-1.5 py-0.5 text-[8px] font-bold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>Upgrade</span>
                </div>
                <div className="mt-1 font-mono-num text-base font-bold" style={{ color: theme.colors.primary }}>$24<span className="text-[9px]">/seat</span></div>
                <div className="mt-1 text-[9px]" style={{ color: theme.colors.textSecondary }}>Unlimited exports · SSO included</div>
              </div>
              <div className="mt-2 rounded-lg py-1 text-center font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>
                Upgrade →
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (meta.id === 'pricing-section-03') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="grid grid-cols-12 gap-2.5 text-[10px]">
            <div className="col-span-5 flex flex-col justify-center space-y-1">
              <div className="font-bold text-[11px]" style={{ color: theme.colors.text }}>Flexible Seats</div>
              <div className="text-[9px]" style={{ color: theme.colors.textMuted }}>Switch cycle any time with prorated billing.</div>
            </div>
            <div className="col-span-7 space-y-1.5">
              {[
                { name: 'Annual billing', price: '$19/mo', badge: 'Save 20%', active: true },
                { name: 'Monthly billing', price: '$24/mo', badge: 'Flexible', active: false },
              ].map((opt) => (
                <div
                  key={opt.name}
                  className="flex items-center justify-between rounded-lg border px-2.5 py-1.5"
                  style={{
                    borderColor: opt.active ? theme.colors.primary : theme.colors.border,
                    backgroundColor: opt.active ? theme.colors.primarySoft : theme.colors.canvas,
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: opt.active ? theme.colors.primary : theme.colors.borderStrong, backgroundColor: opt.active ? theme.colors.primary : 'transparent' }} />
                    <span className="font-semibold" style={{ color: theme.colors.text }}>{opt.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono-num font-bold" style={{ color: theme.colors.text }}>{opt.price}</span>
                    <span className="ml-1 text-[8px]" style={{ color: opt.active ? theme.colors.primary : theme.colors.textMuted }}>{opt.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (meta.id === 'pricing-section-06') {
      const matrixCols = [
        { name: 'Hobby', price: '$0', perks: [true, true, false] },
        { name: 'Growth', price: '$49', perks: [true, true, true] },
        { name: 'Scale', price: '$149', perks: [true, true, true] },
      ];
      const matrixLabels = ['API access', 'Webhooks', 'SAML SSO'];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            {matrixCols.map((col, idx) => (
              <div
                key={col.name}
                className="rounded-xl border p-2"
                style={{
                  borderColor: idx === 1 ? theme.colors.primary : theme.colors.border,
                  backgroundColor: idx === 1 ? theme.colors.primarySoft : theme.colors.surfaceElevated,
                }}
              >
                <div className="font-semibold" style={{ color: theme.colors.text }}>{col.name}</div>
                <div className="font-mono-num text-sm font-bold mb-1.5" style={{ color: idx === 1 ? theme.colors.primary : theme.colors.text }}>{col.price}</div>
                <div className="space-y-0.5 text-[9px]">
                  {matrixLabels.map((lbl, li) => (
                    <div key={lbl} className="flex items-center gap-1" style={{ color: col.perks[li] ? theme.colors.textSecondary : theme.colors.textMuted }}>
                      <span style={{ color: col.perks[li] ? theme.colors.positive : theme.colors.negative }}>{col.perks[li] ? '✓' : '✕'}</span>
                      <span className={col.perks[li] ? '' : 'opacity-60'}>{lbl}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (meta.id === 'pricing-section-07') {
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold" style={{ color: theme.colors.text }}>Plans scale with you</span>
            <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              <span style={{ color: theme.colors.textMuted }}>Monthly</span>
              <span className="rounded-full px-1.5 py-0.2 font-semibold" style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}>Annual -20%</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            {[
              { n: 'Starter', p: '$15', tag: 'Solo' },
              { n: 'Teams', p: '$49', tag: 'Best Value' },
              { n: 'Business', p: '$99', tag: 'Scale' },
            ].map((t, i) => (
              <div
                key={t.n}
                className="rounded-xl border p-2 text-center"
                style={{
                  borderColor: i === 1 ? theme.colors.primary : theme.colors.border,
                  backgroundColor: i === 1 ? theme.colors.primarySoft : theme.colors.surfaceElevated,
                }}
              >
                <span className="inline-block rounded-full px-1.5 py-0.2 text-[8px] font-semibold" style={{ backgroundColor: theme.colors.canvas, color: i === 1 ? theme.colors.primary : theme.colors.textMuted }}>
                  {t.tag}
                </span>
                <div className="mt-1 font-semibold" style={{ color: theme.colors.text }}>{t.n}</div>
                <div className="font-mono-num text-sm font-bold" style={{ color: i === 1 ? theme.colors.primary : theme.colors.text }}>{t.p}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (meta.id === 'pricing-section-08') {
      const compRows = [
        { feature: 'Workspaces', vals: ['3', 'Unlimited', 'Custom'] },
        { feature: 'Webhooks ⓘ', vals: ['—', '✓', '✓'] },
        { feature: 'Audit Logs ⓘ', vals: ['—', '30d', 'Unlimited'] },
      ];
      return (
        <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
          {renderChromeTop()}
          <div className="flex items-center justify-between text-[9px]">
            <span className="font-semibold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>Feature Comparison</span>
            <span className="font-medium" style={{ color: theme.colors.primary }}>● Annual Switch</span>
          </div>
          <div className="overflow-hidden rounded-lg border text-[9px]" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
            <table className="w-full text-left">
              <thead style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}>
                <tr>
                  <th className="px-2 py-1">Capability</th>
                  <th className="px-2 py-1 text-center">Starter</th>
                  <th className="px-2 py-1 text-center" style={{ color: theme.colors.primary }}>Pro</th>
                  <th className="px-2 py-1 text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {compRows.map((row) => (
                  <tr key={row.feature} className="border-t" style={{ borderColor: theme.colors.border }}>
                    <td className="px-2 py-1 font-medium" style={{ color: theme.colors.text }}>{row.feature}</td>
                    {row.vals.map((v, vi) => (
                      <td key={vi} className="px-2 py-1 text-center font-mono-num" style={{ color: v === '✓' ? theme.colors.positive : v === '—' ? theme.colors.textMuted : theme.colors.text }}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    const isTier05 = meta.id === 'pricing-section-05';
    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
        {renderChromeTop()}
        <div className="grid grid-cols-3 gap-2">
          {tiers.map((tier, idx) => {
            const featured = idx === 1;
            return (
              <div
                key={`${tier.label}_${idx}`}
                className="flex flex-col justify-between rounded-xl border p-2.5 text-[10px] shadow-2xs"
                style={{
                  borderColor: featured ? theme.colors.primary : theme.colors.border,
                  backgroundColor: featured ? theme.colors.primarySoft : theme.colors.surfaceElevated,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-semibold truncate" style={{ color: theme.colors.text }}>{tier.label}</span>
                    {(featured || isTier05) && (
                      <span
                        className="rounded-full px-1.5 py-0.2 text-[8px] font-bold"
                        style={{
                          backgroundColor: featured ? theme.colors.primary : theme.colors.canvas,
                          color: featured ? theme.colors.primaryText : theme.colors.textMuted,
                        }}
                      >
                        {isTier05 ? ['Beta', 'Popular', 'SLA'][idx] : 'Popular'}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-mono-num text-base font-bold tabular-nums" style={{ color: featured ? theme.colors.primary : theme.colors.text }}>
                    {tier.value || '$29'}
                  </div>
                  {perks.length > 0 && (
                    <div className="mt-1.5 space-y-0.5 text-[9px]" style={{ color: theme.colors.textMuted }}>
                      {perks.slice(0, 2).map((p) => (
                        <div key={p} className="flex items-center gap-1 truncate">
                          <Check className="h-2.5 w-2.5 shrink-0" style={{ color: theme.colors.positive }} />
                          <span className="truncate">{p}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div
                  className="mt-2.5 rounded-lg py-1 text-center font-semibold shadow-2xs"
                  style={{
                    backgroundColor: featured ? theme.colors.primary : theme.colors.surfaceMuted,
                    color: featured ? theme.colors.primaryText : theme.colors.textSecondary,
                  }}
                >
                  {isTier05 && idx === 2 ? 'Contact' : 'Select'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── 14. Billing & Usage ────────────────────────────────────────────────
  if (meta.categoryId === 'billing-usage') {
    const usageItems = items.length
      ? items.slice(0, 3)
      : [
          { label: 'Team Seats', value: '$40' },
          { label: 'Storage used', value: '64%' },
          { label: 'API Requests', value: '$90.00' },
        ];
    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
        {renderChromeTop()}
        <div className="rounded-xl border p-3 space-y-2.5 shadow-2xs" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
          <div className="flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-2 font-semibold" style={{ color: theme.colors.text }}>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg" style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}>
                <CreditCard className="h-3.5 w-3.5" />
              </span>
              {heading}
            </span>
            <span
              className="rounded-full px-2 py-0.5 text-[9px] font-semibold ring-1 ring-inset"
              style={{
                backgroundColor: theme.colors.primarySoft,
                color: theme.colors.primary,
                ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.primary} 25%, transparent)`,
              }}
            >
              Active plan
            </span>
          </div>
          {traits.has('progress_bar') ? (
            <div className="space-y-2">
              {usageItems.slice(0, 2).map((u, idx) => (
                <TremorProgressBar
                  key={`${u.label}_${idx}`}
                  value={Math.min(92, 42 + idx * 24 + (seed % 15))}
                  label={u.label}
                  valueLabel={u.value || '72%'}
                  theme={theme}
                />
              ))}
            </div>
          ) : (
            <div className="divide-y text-[10px]" style={{ borderColor: theme.colors.border }}>
              {usageItems.map((u, idx) => (
                <div key={`${u.label}_${idx}`} className="flex items-center justify-between py-1.5" style={{ borderColor: theme.colors.border }}>
                  <span className="truncate font-medium" style={{ color: theme.colors.textSecondary }}>{u.label}</span>
                  <span className="font-mono-num font-semibold tabular-nums" style={{ color: theme.colors.text }}>{u.value || 'Included'}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── 15. Account & User Management ──────────────────────────────────────
  if (meta.categoryId === 'account-and-user-management') {
    const rows = items.length
      ? items.slice(0, 3)
      : [
          { label: 'Workspace profile', value: 'Configured' },
          { label: 'Member permissions', value: 'Admin' },
          { label: 'Single sign-on', value: 'Enabled' },
        ];
    return (
      <div className={fill ? 'flex h-full flex-col justify-between gap-2' : 'space-y-2'}>
        {renderChromeTop()}
        <div className="divide-y rounded-xl border text-[11px] overflow-hidden shadow-2xs" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceElevated }}>
          {rows.map((r, idx) => (
            <div key={`${r.label}_${idx}`} className="flex items-center justify-between gap-2 px-3 py-2" style={{ borderColor: theme.colors.border }}>
              <span className="inline-flex items-center gap-2 min-w-0 font-medium" style={{ color: theme.colors.text }}>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md" style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}>
                  <Users className="h-3 w-3" />
                </span>
                <span className="truncate">{r.label}</span>
              </span>
              <span
                className="shrink-0 rounded-md border px-2 py-0.5 font-mono-num text-[10px] font-semibold tabular-nums"
                style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.textSecondary }}
              >
                {r.value || r.delta || 'Manage'}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── 16. Feature Sections & Grid Lists ──────────────────────────────────
  const listCards = items.length
    ? items.slice(0, 3)
    : [
        { label: heading, value: meta.unitSpec?.sampleDisplay || 'Active', delta: undefined },
        { label: 'Workspace B', value: 'Configured', delta: undefined },
        { label: 'Workspace C', value: 'Synced', delta: undefined },
      ];
  const isFilledIcon = traits.has('icon_filled') || traits.has('brand_cards');
  const isOutlinedIcon = traits.has('icon_outlined');

  return (
    <div className={fill ? 'flex h-full flex-col justify-between gap-2.5' : 'space-y-2.5'}>
      {renderChromeTop()}
      {subtext && (
        <div className="text-[10px] leading-snug line-clamp-2" style={{ color: theme.colors.textMuted }}>
          {subtext}
        </div>
      )}
      <div className={`grid gap-2.5 ${listCards.length >= 2 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1'}`}>
        {listCards.map((it, idx) => (
          <div
            key={`${it.label}_${idx}`}
            className="flex flex-col justify-between rounded-xl border p-3 text-[11px] shadow-2xs"
            style={{
              borderColor: theme.colors.border,
              backgroundColor: traits.has('muted_card') ? theme.colors.surfaceMuted : theme.colors.surfaceElevated,
            }}
          >
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-2 min-w-0">
                {(meta.categoryId === 'feature-sections' || isFilledIcon || isOutlinedIcon) && (
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg text-[9px] font-bold"
                    style={{
                      backgroundColor: isFilledIcon ? theme.chartPalette[idx % theme.chartPalette.length] : theme.colors.primarySoft,
                      color: isFilledIcon ? '#fff' : theme.colors.primary,
                      border: isOutlinedIcon ? `1px solid ${theme.colors.borderStrong}` : undefined,
                    }}
                  >
                    {it.label[0]?.toUpperCase() || <Sparkles className="h-2.5 w-2.5" />}
                  </span>
                )}
                <span className="font-semibold truncate" style={{ color: theme.colors.text }}>{it.label}</span>
              </div>
              {traits.has('action_menu') && (
                <span className="text-[10px] opacity-60" style={{ color: theme.colors.textMuted }}>⋯</span>
              )}
            </div>
            {(it.value || it.delta) && (
              <div className="mt-2 flex items-center justify-between gap-1 text-[10px]" style={{ color: theme.colors.textMuted }}>
                <span className="font-mono-num font-semibold tabular-nums truncate" style={{ color: theme.colors.text }}>{it.value || ''}</span>
                {it.delta && (
                  <span className="rounded-full px-1.5 py-0.5 text-[9px] font-semibold tabular-nums" style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}>
                    {it.delta}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      {renderChromeBottom(true)}
    </div>
  );
};
