import React from 'react';
import type { ThemeTokens } from '@shared/index.js';

export interface CategorySegment {
  label: string;
  value: number;
  color?: string;
}

export const TremorCategoryBar: React.FC<{
  segments: CategorySegment[];
  markerPct?: number;
  markerLabel?: string;
  theme: ThemeTokens;
}> = ({ segments, markerPct, markerLabel, theme }) => {
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0) || 1;
  const fallbackPalette = [
    theme.colors.positive,
    theme.colors.primary,
    theme.colors.warning,
    theme.colors.negative,
  ];

  return (
    <div className="space-y-2.5">
      <div className="relative flex h-3.5 w-full items-center gap-1">
        {segments.map((seg, i) => {
          const pct = (Math.max(0, seg.value) / total) * 100;
          const color = seg.color || fallbackPalette[i % fallbackPalette.length];
          return (
            <div
              key={seg.label}
              className="h-full rounded-full transition-all shadow-2xs"
              style={{ width: `${pct}%`, backgroundColor: color }}
              title={`${seg.label}: ${seg.value}%`}
            />
          );
        })}
        {markerPct !== undefined && (
          <div
            className="pointer-events-none absolute -top-1 -bottom-1 flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${Math.min(100, Math.max(0, markerPct))}%` }}
            title={markerLabel}
          >
            <div
              className="h-5.5 w-1.5 rounded-full ring-2 shadow-sm"
              style={{
                backgroundColor: theme.colors.text,
                ['--tw-ring-color' as string]: theme.colors.surface,
              }}
            />
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {segments.map((seg, i) => (
            <span key={seg.label} className="inline-flex items-center gap-1.5" style={{ color: theme.colors.textSecondary }}>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: seg.color || fallbackPalette[i % fallbackPalette.length] }}
              />
              {seg.label} <strong className="tabular-nums" style={{ color: theme.colors.text }}>{seg.value}%</strong>
            </span>
          ))}
        </div>
        {markerLabel && (
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums"
            style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textSecondary }}
          >
            {markerLabel}
          </span>
        )}
      </div>
    </div>
  );
};
