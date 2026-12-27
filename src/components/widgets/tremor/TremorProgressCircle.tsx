import React, { useId } from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type { ThemeTokens } from '@shared/index.js';

export const TremorProgressCircle: React.FC<{
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  theme: ThemeTokens;
}> = ({ value, size = 76, strokeWidth = 7, label, theme }) => {
  const gradId = useId().replace(/:/g, '');
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={`pc-${gradId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={theme.colors.primary} />
            <stop offset="100%" stopColor={theme.colors.accent} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={theme.colors.surfaceMuted}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#pc-${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-xs font-bold tabular-nums" style={{ color: theme.colors.text }}>
        {label ?? `${Math.round(clamped)}%`}
      </span>
    </div>
  );
};

export const TremorCallout: React.FC<{
  title: string;
  body: string;
  tone?: 'info' | 'positive' | 'warning' | 'critical';
  theme: ThemeTokens;
}> = ({ title, body, tone = 'info', theme }) => {
  const meta =
    tone === 'positive'
      ? { bg: theme.colors.positiveSoft, fg: theme.colors.positive, Icon: CheckCircle2 }
      : tone === 'warning'
        ? { bg: theme.colors.warningSoft, fg: theme.colors.warning, Icon: AlertTriangle }
        : tone === 'critical'
          ? { bg: theme.colors.negativeSoft, fg: theme.colors.negative, Icon: AlertTriangle }
          : { bg: theme.colors.infoSoft, fg: theme.colors.info, Icon: Info };
  const Icon = meta.Icon;

  return (
    <div
      className="flex flex-col gap-1.5 rounded-xl border border-l-4 px-3.5 py-3 text-xs shadow-xs"
      style={{
        backgroundColor: meta.bg,
        borderColor: `color-mix(in srgb, ${meta.fg} 22%, transparent)`,
        borderLeftColor: meta.fg,
      }}
    >
      <div className="flex items-center gap-2 font-semibold" style={{ color: meta.fg }}>
        <span
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md"
          style={{ backgroundColor: `color-mix(in srgb, ${meta.fg} 16%, transparent)` }}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <span className="truncate">{title}</span>
      </div>
      <p className="leading-relaxed pl-7" style={{ color: theme.colors.textSecondary }}>
        {body}
      </p>
    </div>
  );
};
