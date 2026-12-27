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
      {data.map((item) => {
        const pct = Math.max(4, Math.min(100, (item.value / max) * 100));
        return (
          <div key={item.name} role="listitem" className="group flex items-center justify-between gap-3">
            <div className="relative flex-1 min-w-0 h-8 flex items-center">
              <div
                className="absolute inset-y-0 left-0 rounded-md transition-all duration-200 group-hover:opacity-90"
                style={{
                  width: `${pct}%`,
                  backgroundColor: theme.colors.primarySoft,
                  border: `1px solid color-mix(in srgb, ${theme.colors.primary} 16%, transparent)`,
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
              className="shrink-0 text-xs font-semibold tabular-nums"
              style={{ color: theme.colors.textSecondary }}
            >
              {item.displayValue ?? `${item.value.toLocaleString('en-US')}${unit}`}
            </span>
          </div>
        );
      })}
    </div>
  );
};
