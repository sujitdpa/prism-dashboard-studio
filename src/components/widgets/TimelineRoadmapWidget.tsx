import React from 'react';
import type { ThemeTokens, WidgetSpec } from '@shared/index.js';

type TimelineSpec = Extract<WidgetSpec, { type: 'timeline_roadmap' }>;

interface TimelineRoadmapWidgetProps {
  widget: TimelineSpec;
  theme: ThemeTokens;
}

function phaseColor(status: string, theme: ThemeTokens) {
  switch (status) {
    case 'complete':
      return theme.colors.positive;
    case 'at_risk':
      return theme.colors.negative;
    case 'upcoming':
      return theme.colors.textMuted;
    default:
      return theme.colors.primary;
  }
}

export const TimelineRoadmapWidget: React.FC<TimelineRoadmapWidgetProps> = ({ widget, theme }) => {
  return (
    <div className="flex h-full flex-col justify-between gap-2 overflow-y-auto pr-1">
      {widget.rangeLabel && (
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
          <span>{widget.rangeLabel}</span>
          {widget.todayPct !== undefined && (
            <span style={{ color: theme.colors.warning }}>Today Marker</span>
          )}
        </div>
      )}

      <div className="relative flex flex-1 flex-col justify-evenly gap-2.5 py-1">
        {widget.todayPct !== undefined && (
          <div
            className="pointer-events-none absolute top-0 bottom-0 z-10 border-l border-dashed"
            style={{
              left: `${widget.todayPct}%`,
              borderColor: theme.colors.warning,
            }}
          />
        )}

        {widget.phases.map((phase) => {
          const color = phaseColor(phase.status, theme);
          const left = Math.max(0, Math.min(96, phase.startPct));
          const width = Math.max(6, Math.min(100 - left, phase.endPct - phase.startPct));
          return (
            <div key={phase.id} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="truncate font-semibold" style={{ color: theme.colors.text }}>
                    {phase.label}
                  </span>
                  {phase.owner && (
                    <span className="hidden sm:inline text-[10px] truncate" style={{ color: theme.colors.textMuted }}>
                      · {phase.owner}
                    </span>
                  )}
                </div>
                <span className="shrink-0 font-mono-num text-[11px] font-semibold" style={{ color }}>
                  {phase.milestone || `${phase.progress}%`}
                </span>
              </div>

              <div
                className="relative h-5 w-full overflow-hidden rounded-md"
                style={{ backgroundColor: theme.colors.surfaceMuted }}
              >
                <div
                  className="absolute top-0 bottom-0 rounded-md overflow-hidden"
                  style={{
                    left: `${left}%`,
                    width: `${width}%`,
                    backgroundColor: `color-mix(in srgb, ${color} 22%, transparent)`,
                    border: `1px solid ${color}`,
                  }}
                >
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${Math.min(100, Math.max(0, phase.progress))}%`,
                      backgroundColor: color,
                      opacity: 0.78,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
