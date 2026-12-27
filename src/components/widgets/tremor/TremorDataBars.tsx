import React from 'react';
import type { ThemeTokens } from '@shared/index.js';

export type BarTone = 'primary' | 'positive' | 'warning' | 'negative' | 'neutral';

function toneColor(tone: BarTone, theme: ThemeTokens): string {
  switch (tone) {
    case 'positive':
      return theme.colors.positive;
    case 'warning':
      return theme.colors.warning;
    case 'negative':
      return theme.colors.negative;
    case 'neutral':
      return theme.colors.textMuted;
    default:
      return theme.colors.primary;
  }
}

export const TremorProgressBar: React.FC<{
  value: number;
  label?: string;
  valueLabel?: string;
  tone?: BarTone;
  theme: ThemeTokens;
}> = ({ value, label, valueLabel, tone = 'primary', theme }) => {
  const pct = Math.max(0, Math.min(100, value));
  const fill = toneColor(tone, theme);
  return (
    <div className="space-y-1.5">
      {(label || valueLabel) && (
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium truncate" style={{ color: theme.colors.textSecondary }}>
            {label}
          </span>
          <span className="font-semibold tabular-nums shrink-0" style={{ color: theme.colors.text }}>
            {valueLabel ?? `${Math.round(pct)}%`}
          </span>
        </div>
      )}
      <div
        className="h-2.5 w-full overflow-hidden rounded-full ring-1 ring-inset"
        style={{
          backgroundColor: theme.colors.surfaceMuted,
          ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.border} 65%, transparent)`,
        }}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progress'}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, color-mix(in srgb, ${fill} 82%, ${theme.colors.surface}) 0%, ${fill} 100%)`,
          }}
        />
      </div>
    </div>
  );
};

export const TremorMarkerBar: React.FC<{
  value: number;
  minValue?: number;
  maxValue?: number;
  tone?: BarTone;
  label?: string;
  theme: ThemeTokens;
}> = ({ value, minValue = 0, maxValue = 100, tone = 'primary', label, theme }) => {
  const clampedVal = Math.max(0, Math.min(100, value));
  const clampedMin = Math.max(0, Math.min(100, minValue));
  const clampedMax = Math.max(clampedMin, Math.min(100, maxValue));
  const fill = toneColor(tone, theme);

  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium" style={{ color: theme.colors.textSecondary }}>
            {label}
          </span>
          <span className="font-semibold tabular-nums" style={{ color: theme.colors.text }}>
            {clampedVal}% <span style={{ color: theme.colors.textMuted }}>(band {clampedMin}–{clampedMax}%)</span>
          </span>
        </div>
      )}
      <div
        className="relative h-2.5 w-full rounded-full ring-1 ring-inset"
        style={{
          backgroundColor: theme.colors.surfaceMuted,
          ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.border} 65%, transparent)`,
        }}
        role="meter"
        aria-valuenow={clampedVal}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Target marker bar'}
      >
        <div
          className="absolute inset-y-0 rounded-full opacity-35"
          style={{
            left: `${clampedMin}%`,
            width: `${Math.max(2, clampedMax - clampedMin)}%`,
            backgroundColor: fill,
          }}
        />
        <div
          className="absolute top-1/2 h-4 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 shadow-sm"
          style={{
            left: `${clampedVal}%`,
            backgroundColor: fill,
            ['--tw-ring-color' as string]: theme.colors.surface,
          }}
        />
      </div>
    </div>
  );
};

export const TremorDeltaBar: React.FC<{
  value: number;
  isIncreasePositive?: boolean;
  label?: string;
  theme: ThemeTokens;
}> = ({ value, isIncreasePositive = true, label, theme }) => {
  const clamped = Math.max(-100, Math.min(100, value));
  const isPositive = clamped >= 0;
  const isGood = isIncreasePositive ? isPositive : !isPositive;
  const color = isGood ? theme.colors.positive : theme.colors.negative;
  const halfWidth = Math.min(50, Math.abs(clamped) / 2);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium truncate" style={{ color: theme.colors.textSecondary }}>
          {label ?? 'Variance vs baseline'}
        </span>
        <span className="font-semibold tabular-nums" style={{ color }}>
          {clamped > 0 ? `+${clamped}` : clamped}%
        </span>
      </div>
      <div
        className="relative flex h-2.5 w-full items-center overflow-hidden rounded-full ring-1 ring-inset"
        style={{
          backgroundColor: theme.colors.surfaceMuted,
          ['--tw-ring-color' as string]: `color-mix(in srgb, ${theme.colors.border} 65%, transparent)`,
        }}
        aria-label={`${label ?? 'Delta'}: ${clamped}%`}
      >
        <div
          className="absolute top-0 bottom-0 transition-all duration-300"
          style={{
            left: isPositive ? '50%' : `${50 - halfWidth}%`,
            width: `${halfWidth}%`,
            background: `linear-gradient(${isPositive ? '90deg' : '270deg'}, color-mix(in srgb, ${color} 78%, ${theme.colors.surface}) 0%, ${color} 100%)`,
            borderRadius: isPositive ? '0 999px 999px 0' : '999px 0 0 999px',
          }}
        />
        <div
          className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2"
          style={{ backgroundColor: theme.colors.borderStrong }}
        />
      </div>
    </div>
  );
};
