import React from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { formatMetricValue, type ThemeTokens, type WidgetSpec } from '@shared/index.js';

type KpiSpec = Extract<WidgetSpec, { type: 'kpi_card' }>;

interface KpiCardWidgetProps {
  widget: KpiSpec;
  theme: ThemeTokens;
}

export const KpiCardWidget: React.FC<KpiCardWidgetProps> = ({ widget, theme }) => {
  const isNeutral = widget.delta === undefined || widget.deltaDirection === 'neutral';
  const isGood =
    !isNeutral &&
    ((widget.deltaDirection === 'up' && widget.goodDirection === 'up') ||
      (widget.deltaDirection === 'down' && widget.goodDirection === 'down'));

  const badgeBg = isNeutral
    ? theme.colors.surfaceMuted
    : isGood
      ? theme.colors.positiveSoft
      : theme.colors.negativeSoft;
  const badgeColor = isNeutral
    ? theme.colors.textMuted
    : isGood
      ? theme.colors.positive
      : theme.colors.negative;

  const spark = widget.sparkline && widget.sparkline.length > 1 ? widget.sparkline : null;
  const strokeColor =
    widget.status === 'warning'
      ? theme.colors.warning
      : widget.status === 'negative'
        ? theme.colors.negative
        : isGood || widget.status === 'positive'
          ? theme.colors.positive
          : theme.colors.primary;

  let linePath = '';
  let areaPath = '';
  if (spark) {
    const min = Math.min(...spark);
    const max = Math.max(...spark);
    const span = max - min || 1;
    const width = 160;
    const height = 42;
    const pts = spark.map((v, i) => ({
      x: (i / (spark.length - 1)) * width,
      y: height - ((v - min) / span) * (height - 8) - 4,
    }));
    linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  }

  return (
    <div className="flex h-full flex-col justify-between gap-2 pt-0.5">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div
            className="font-mono-num text-[26px] font-bold leading-tight tracking-tight truncate sm:text-[28px]"
            style={{ color: theme.colors.text }}
          >
            {formatMetricValue(widget.value, widget.format, widget.unit)}
          </div>
        </div>
        {widget.delta !== undefined && (
          <span
            className="inline-flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ring-1 ring-inset"
            style={{
              backgroundColor: badgeBg,
              color: badgeColor,
              ['--tw-ring-color' as string]: `color-mix(in srgb, ${badgeColor} 28%, transparent)`,
            }}
          >
            {widget.deltaDirection === 'up' && <ArrowUpRight className="h-3.5 w-3.5" />}
            {widget.deltaDirection === 'down' && <ArrowDownRight className="h-3.5 w-3.5" />}
            {widget.deltaDirection === 'neutral' && <Minus className="h-3 w-3" />}
            {widget.deltaLabel || `${widget.delta > 0 ? '+' : ''}${widget.delta.toFixed(1)}%`}
          </span>
        )}
      </div>

      {widget.target && typeof widget.value === 'number' && widget.target > 0 && (
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-medium tabular-nums" style={{ color: theme.colors.textMuted }}>
            <span>Target: {formatMetricValue(widget.target, widget.format, widget.unit)}</span>
            <span>{Math.min(999, Math.round((widget.value / widget.target) * 100))}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: theme.colors.surfaceMuted }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${Math.min(100, Math.max(0, (widget.value / widget.target) * 100))}%`,
                backgroundColor: strokeColor,
              }}
            />
          </div>
        </div>
      )}

      {spark && (
        <div className="flex flex-1 min-h-[36px] max-h-[120px] w-full items-end overflow-hidden">
          <svg viewBox="0 0 160 42" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={`grad-${widget.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={strokeColor} stopOpacity={0.28} />
                <stop offset="100%" stopColor={strokeColor} stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <path d={areaPath} fill={`url(#grad-${widget.id})`} />
            <path d={linePath} fill="none" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      )}

      {widget.comparisonLabel && (
        <div className="text-[11px] font-medium truncate" style={{ color: theme.colors.textMuted }}>
          {widget.comparisonLabel}
        </div>
      )}
    </div>
  );
};
