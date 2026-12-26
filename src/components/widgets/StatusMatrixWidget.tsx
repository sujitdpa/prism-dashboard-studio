import React from 'react';
import type { ThemeTokens, WidgetSpec } from '@shared/index.js';

type StatusMatrixSpec = Extract<WidgetSpec, { type: 'status_matrix' }>;

interface StatusMatrixWidgetProps {
  widget: StatusMatrixSpec;
  theme: ThemeTokens;
}

function unitTone(status: string, theme: ThemeTokens) {
  switch (status) {
    case 'online':
      return { color: theme.colors.positive, bg: theme.colors.positiveSoft, label: 'Online' };
    case 'busy':
      return { color: theme.colors.info, bg: theme.colors.infoSoft, label: 'In Use' };
    case 'degraded':
      return { color: theme.colors.warning, bg: theme.colors.warningSoft, label: 'Degraded' };
    case 'offline':
      return { color: theme.colors.negative, bg: theme.colors.negativeSoft, label: 'Offline' };
    default:
      return { color: theme.colors.textMuted, bg: theme.colors.surfaceMuted, label: 'Idle' };
  }
}

export const StatusMatrixWidget: React.FC<StatusMatrixWidgetProps> = ({ widget, theme }) => {
  const counts = widget.units.reduce(
    (acc, u) => {
      acc[u.status] = (acc[u.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="flex h-full flex-col gap-2.5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
        {widget.groupLabel && (
          <span className="font-semibold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
            {widget.groupLabel}
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2.5">
          {Object.entries(counts).map(([status, count]) => {
            const tone = unitTone(status, theme);
            return (
              <span key={status} className="inline-flex items-center gap-1 font-medium" style={{ color: theme.colors.textSecondary }}>
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tone.color }} />
                {tone.label} ({count})
              </span>
            );
          })}
        </div>
      </div>

      <div
        className="grid flex-1 gap-2 overflow-y-auto pr-0.5"
        style={{ gridTemplateColumns: `repeat(${Math.min(6, Math.max(2, widget.columns))}, minmax(0, 1fr))` }}
      >
        {widget.units.map((unit) => {
          const tone = unitTone(unit.status, theme);
          return (
            <div
              key={unit.id}
              className="flex flex-col justify-between rounded-xl border p-2.5 transition hover:-translate-y-0.5"
              style={{
                borderColor: unit.status === 'offline' || unit.status === 'degraded' ? tone.color : theme.colors.border,
                backgroundColor: tone.bg,
              }}
              title={`${unit.label}${unit.subLabel ? ` · ${unit.subLabel}` : ''}${unit.metric ? ` · ${unit.metric}` : ''}`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate font-mono-num text-[11px] font-bold" style={{ color: theme.colors.text }}>
                  {unit.label}
                </span>
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: tone.color,
                    boxShadow: unit.status === 'online' || unit.status === 'degraded' ? `0 0 6px ${tone.color}` : 'none',
                  }}
                />
              </div>
              {unit.subLabel && (
                <div className="mt-0.5 truncate text-[10px]" style={{ color: theme.colors.textSecondary }}>
                  {unit.subLabel}
                </div>
              )}
              {unit.metric && (
                <div className="mt-1 font-mono-num text-[11px] font-semibold" style={{ color: tone.color }}>
                  {unit.metric}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
