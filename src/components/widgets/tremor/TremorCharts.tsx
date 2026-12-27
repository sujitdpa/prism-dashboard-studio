import React, { useId } from 'react';
import type { ThemeTokens } from '@shared/index.js';

function buildSmoothPath(pts: Array<{ x: number; y: number }>): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C${cx},${p0.y.toFixed(1)} ${cx},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
  }
  return d;
}

export const TremorSparkAreaChart: React.FC<{
  data: number[];
  color?: string;
  height?: number;
  fill?: boolean;
  theme: ThemeTokens;
}> = ({ data, color, height = 44, fill = false, theme }) => {
  const gradId = useId().replace(/:/g, '');
  const stroke = color || theme.colors.primary;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const width = 180;
  const pts = data.map((v, i) => ({
    x: data.length > 1 ? (i / (data.length - 1)) * width : width / 2,
    y: height - ((v - min) / span) * (height - 10) - 5,
  }));
  const line = buildSmoothPath(pts);
  const last = pts[pts.length - 1];
  const area = `${line} L${width},${height} L0,${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={fill ? 'h-full min-h-[42px] w-full flex-1' : 'w-full'}
      style={fill ? undefined : { height }}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sa-${gradId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity={0.32} />
          <stop offset="100%" stopColor={stroke} stopOpacity={0.01} />
        </linearGradient>
      </defs>
      <line x1="0" y1={height * 0.5} x2={width} y2={height * 0.5} stroke={theme.colors.gridLine} strokeDasharray="3 3" strokeWidth={0.8} vectorEffect="non-scaling-stroke" />
      <path d={area} fill={`url(#sa-${gradId})`} />
      <path d={line} fill="none" stroke={stroke} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {last && (
        <circle cx={last.x} cy={last.y} r={3} fill={stroke} stroke={theme.colors.surface} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
};

export const TremorSparkLineChart: React.FC<{
  data: number[];
  color?: string;
  height?: number;
  fill?: boolean;
  theme: ThemeTokens;
}> = ({ data, color, height = 44, fill = false, theme }) => {
  const stroke = color || theme.colors.positive;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const width = 180;
  const pts = data.map((v, i) => ({
    x: data.length > 1 ? (i / (data.length - 1)) * width : width / 2,
    y: height - ((v - min) / span) * (height - 10) - 5,
  }));
  const line = buildSmoothPath(pts);
  const last = pts[pts.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={fill ? 'h-full min-h-[42px] w-full flex-1' : 'w-full'}
      style={fill ? undefined : { height }}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line x1="0" y1={height * 0.5} x2={width} y2={height * 0.5} stroke={theme.colors.gridLine} strokeDasharray="3 3" strokeWidth={0.8} vectorEffect="non-scaling-stroke" />
      <path d={line} fill="none" stroke={stroke} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {last && (
        <circle cx={last.x} cy={last.y} r={3} fill={stroke} stroke={theme.colors.surface} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      )}
    </svg>
  );
};

export const TremorSparkBarChart: React.FC<{
  data: number[];
  color?: string;
  height?: number;
  fill?: boolean;
  theme: ThemeTokens;
}> = ({ data, color, height = 44, fill: stretch = false, theme }) => {
  const barColor = color || theme.colors.primary;
  const max = Math.max(...data, 1);
  return (
    <div
      className={`flex w-full items-end gap-1 border-b pb-0.5 ${stretch ? 'h-full min-h-[42px] flex-1' : ''}`}
      style={{ ...(stretch ? {} : { height }), borderColor: theme.colors.gridLine }}
      aria-hidden="true"
    >
      {data.map((v, i) => {
        const isLast = i === data.length - 1;
        return (
          <div
            key={i}
            className="flex-1 rounded-t-[3px] transition-all"
            style={{
              height: `${Math.max(12, (v / max) * 100)}%`,
              backgroundColor: barColor,
              opacity: isLast ? 1 : 0.35 + (i / Math.max(1, data.length - 1)) * 0.5,
            }}
          />
        );
      })}
    </div>
  );
};

export const TremorComboPreview: React.FC<{
  bars: number[];
  line: number[];
  labels: string[];
  fill?: boolean;
  theme: ThemeTokens;
}> = ({ bars, line, labels, fill = false, theme }) => {
  const gradId = useId().replace(/:/g, '');
  const maxBar = Math.max(...bars, 1);
  const maxLine = Math.max(...line, 1);
  const minLine = Math.min(...line, 0);
  const spanLine = maxLine - minLine || 1;

  const linePts = line.map((v, i) => ({
    x: ((i + 0.5) / line.length) * 100,
    y: 82 - ((v - minLine) / spanLine) * 62,
  }));
  const smoothLine = buildSmoothPath(linePts);

  return (
    <div className={fill ? 'flex h-full min-h-0 w-full flex-col gap-2' : 'space-y-2'}>
      <div className={fill ? 'relative w-full flex-1 min-h-[115px]' : 'relative h-28 w-full'}>
        {/* Subtle horizontal reference gridlines */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-1">
          {[0, 1, 2].map((g) => (
            <div key={g} className="w-full border-t border-dashed" style={{ borderColor: theme.colors.gridLine }} />
          ))}
        </div>
        <div className="relative z-10 flex h-full items-end gap-2 px-1">
          {bars.map((v, i) => (
            <div key={labels[i] ?? i} className="flex h-full flex-1 flex-col items-center justify-end">
              <div
                className={fill ? 'w-full max-w-11 rounded-t-md transition-all' : 'w-full max-w-7 rounded-t-md transition-all'}
                style={{
                  height: `${Math.max(10, (v / maxBar) * 84)}%`,
                  background: `linear-gradient(180deg, color-mix(in srgb, ${theme.colors.primary} 48%, transparent) 0%, color-mix(in srgb, ${theme.colors.primary} 14%, transparent) 100%)`,
                  borderTop: `2px solid ${theme.colors.primary}`,
                }}
              />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 z-20 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={`cb-${gradId}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={theme.colors.positive} />
              <stop offset="100%" stopColor={theme.colors.accent} />
            </linearGradient>
          </defs>
          <path
            d={smoothLine}
            fill="none"
            stroke={`url(#cb-${gradId})`}
            strokeWidth="2.4"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {linePts.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={2.8}
              fill={theme.colors.surface}
              stroke={theme.colors.positive}
              strokeWidth={1.6}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
      <div className="flex shrink-0 justify-between px-1 text-[10px] font-medium tabular-nums" style={{ color: theme.colors.textMuted }}>
        {labels.map((l) => (
          <span key={l} className="flex-1 text-center truncate">{l}</span>
        ))}
      </div>
    </div>
  );
};

export const TremorDonutLegend: React.FC<{
  items: Array<{ label: string; value: number; display: string }>;
  totalLabel: string;
  fill?: boolean;
  theme: ThemeTokens;
}> = ({ items, totalLabel, fill = false, theme }) => {
  const total = items.reduce((acc, i) => acc + i.value, 0) || 1;
  const radius = 33;
  const c = 2 * Math.PI * radius;
  let offsetAcc = 0;

  return (
    <div className={`flex w-full items-center ${fill ? 'h-full gap-6' : 'gap-4'}`}>
      <div className={`relative shrink-0 ${fill ? 'h-32 w-32 sm:h-36 sm:w-36' : 'h-24 w-24'}`}>
        <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="42" cy="42" r={radius} fill="none" stroke={theme.colors.surfaceMuted} strokeWidth="9" />
          {items.map((item, idx) => {
            const frac = item.value / total;
            const gap = items.length > 1 ? 1.8 : 0;
            const dash = Math.max(0, frac * c - gap);
            const dashOffset = -offsetAcc;
            offsetAcc += frac * c;
            return (
              <circle
                key={item.label}
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                stroke={theme.chartPalette[idx % theme.chartPalette.length]}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={dashOffset}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[8px] font-semibold uppercase tracking-widest" style={{ color: theme.colors.textMuted }}>
            Total
          </span>
          <span className={`${fill ? 'text-sm' : 'text-[11px]'} font-bold tabular-nums leading-tight`} style={{ color: theme.colors.text }}>
            {totalLabel}
          </span>
        </div>
      </div>
      <div className="flex-1 space-y-2 min-w-0 text-xs">
        {items.map((item, idx) => {
          const sharePct = Math.round((item.value / total) * 100);
          const segColor = theme.chartPalette[idx % theme.chartPalette.length];
          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 truncate" style={{ color: theme.colors.textSecondary }}>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full ring-2" style={{ backgroundColor: segColor, ['--tw-ring-color' as string]: `color-mix(in srgb, ${segColor} 22%, transparent)` }} />
                  <span className="truncate font-medium">{item.label}</span>
                </span>
                <span className="shrink-0 font-semibold tabular-nums" style={{ color: theme.colors.text }}>
                  {item.display}
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full" style={{ backgroundColor: theme.colors.surfaceMuted }}>
                <div className="h-full rounded-full" style={{ width: `${Math.max(4, sharePct)}%`, backgroundColor: segColor, opacity: 0.78 }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
