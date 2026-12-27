import React from 'react';
import type { ThemeTokens } from '@shared/index.js';

export const TremorSparkAreaChart: React.FC<{
  data: number[];
  color?: string;
  height?: number;
  fill?: boolean;
  theme: ThemeTokens;
}> = ({ data, color, height = 44, fill = false, theme }) => {
  const stroke = color || theme.colors.primary;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const width = 180;
  const pts = data.map((v, i) => ({
    x: data.length > 1 ? (i / (data.length - 1)) * width : width / 2,
    y: height - ((v - min) / span) * (height - 8) - 4,
  }));
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `${line} L${width},${height} L0,${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={fill ? 'h-full min-h-[40px] w-full flex-1' : 'w-full'}
      style={fill ? undefined : { height }}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={area} fill={stroke} fillOpacity={0.16} />
      <path d={line} fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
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
    y: height - ((v - min) / span) * (height - 8) - 4,
  }));
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={fill ? 'h-full min-h-[40px] w-full flex-1' : 'w-full'}
      style={fill ? undefined : { height }}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={line} fill="none" stroke={stroke} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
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
      className={`flex w-full items-end gap-1 ${stretch ? 'h-full min-h-[40px] flex-1' : ''}`}
      style={stretch ? undefined : { height }}
      aria-hidden="true"
    >
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-[2px] transition-all"
          style={{
            height: `${Math.max(10, (v / max) * 100)}%`,
            backgroundColor: barColor,
            opacity: 0.45 + (i / Math.max(1, data.length - 1)) * 0.55,
          }}
        />
      ))}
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
  const maxBar = Math.max(...bars, 1);
  const maxLine = Math.max(...line, 1);
  const minLine = Math.min(...line, 0);
  const spanLine = maxLine - minLine || 1;

  const linePts = line.map((v, i) => {
    const x = ((i + 0.5) / line.length) * 100;
    const y = 85 - ((v - minLine) / spanLine) * 65;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <div className={fill ? 'flex h-full min-h-0 w-full flex-col gap-1.5' : 'space-y-1.5'}>
      <div className={fill ? 'relative w-full flex-1 min-h-[110px]' : 'relative h-28 w-full'}>
        <div className="flex h-full items-end gap-2 px-1">
          {bars.map((v, i) => (
            <div key={labels[i] ?? i} className="flex h-full flex-1 flex-col items-center justify-end">
              <div
                className={fill ? 'w-full max-w-12 rounded-t-md' : 'w-full max-w-7 rounded-t-md'}
                style={{
                  height: `${Math.max(8, (v / maxBar) * 84)}%`,
                  backgroundColor: theme.colors.primarySoft,
                  border: `1px solid color-mix(in srgb, ${theme.colors.primary} 25%, transparent)`,
                }}
              />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <polyline
            points={linePts.join(' ')}
            fill="none"
            stroke={theme.colors.positive}
            strokeWidth="2.4"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex shrink-0 justify-between px-1 text-[10px] tabular-nums" style={{ color: theme.colors.textMuted }}>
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
  const radius = 34;
  const c = 2 * Math.PI * radius;
  let offsetAcc = 0;

  return (
    <div className={`flex w-full items-center ${fill ? 'h-full gap-6' : 'gap-4'}`}>
      <div className={`relative shrink-0 ${fill ? 'h-32 w-32 sm:h-36 sm:w-36' : 'h-24 w-24'}`}>
        <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="42" cy="42" r={radius} fill="none" stroke={theme.colors.surfaceMuted} strokeWidth="9" />
          {items.map((item, idx) => {
            const frac = item.value / total;
            const dash = frac * c;
            const dashOffset = -offsetAcc;
            offsetAcc += dash;
            return (
              <circle
                key={item.label}
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                stroke={theme.chartPalette[idx % theme.chartPalette.length]}
                strokeWidth="9"
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={dashOffset}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${fill ? 'text-sm' : 'text-[11px]'} font-bold tabular-nums`} style={{ color: theme.colors.text }}>
            {totalLabel}
          </span>
        </div>
      </div>
      <div className="flex-1 space-y-2 min-w-0 text-xs">
        {items.map((item, idx) => (
          <div key={item.label} className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 truncate" style={{ color: theme.colors.textSecondary }}>
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: theme.chartPalette[idx % theme.chartPalette.length] }}
              />
              <span className="truncate">{item.label}</span>
            </span>
            <span className="shrink-0 font-semibold tabular-nums" style={{ color: theme.colors.text }}>
              {item.display}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
