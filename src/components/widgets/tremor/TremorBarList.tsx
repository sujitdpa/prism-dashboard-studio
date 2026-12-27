import React from 'react';
import type { ThemeTokens } from '@shared/index.js';

export interface BarListItem {
  name: string;
  value: number;
  displayValue?: string;
}

export const TremorBarList: React.FC<{
  data: BarListItem[];
  theme: ThemeTokens;
  unit?: string;
}> = ({ data, theme, unit = '' }) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-1.5" role="list">
      {data.map((item, idx) => {
        const pct = Math.max(6, Math.min(100, (item.value / max) * 100));
        const barAccent = theme.chartPalette[idx % theme.chartPalette.length];
        return (
          <div key={item.name} role="listitem" className="group flex items-center justify-between gap-2.5">
            <div className="relative flex-1 min-w-0 h-8 flex items-center overflow-hidden rounded-lg">
              <div
                className="absolute inset-y-0 left-0 rounded-lg transition-all duration-300 group-hover:brightness-105"
                style={{
                  width: `${pct}%`,
                  background: `linear-gradient(90deg, color-mix(in srgb, ${barAccent} 22%, transparent) 0%, color-mix(in srgb, ${barAccent} 10%, transparent) 100%)`,
                  borderLeft: `3px solid ${barAccent}`,
                }}
              />
              <span
                className="relative z-10 px-2.5 text-xs font-medium truncate"
                style={{ color: theme.colors.text }}
              >
                {item.name}
              </span>
            </div>
            <span
              className="shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums"
              style={{
                backgroundColor: theme.colors.surfaceMuted,
                color: theme.colors.text,
              }}
            >
              {item.displayValue ?? `${item.value.toLocaleString('en-US')}${unit}`}
            </span>
          </div>
        );
      })}
    </div>
  );
};
