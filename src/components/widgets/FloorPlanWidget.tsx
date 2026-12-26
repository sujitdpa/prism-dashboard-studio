import React, { useState } from 'react';
import type { ThemeTokens, WidgetSpec } from '@shared/index.js';

type FloorPlanSpec = Extract<WidgetSpec, { type: 'floor_plan' }>;

interface FloorPlanWidgetProps {
  widget: FloorPlanSpec;
  theme: ThemeTokens;
}

function statusColors(status: string, theme: ThemeTokens) {
  switch (status) {
    case 'optimal':
      return { fill: theme.colors.positiveSoft, stroke: theme.colors.positive, dot: theme.colors.positive, label: 'Optimal' };
    case 'watch':
      return { fill: theme.colors.warningSoft, stroke: theme.colors.warning, dot: theme.colors.warning, label: 'Busy' };
    case 'critical':
      return { fill: theme.colors.negativeSoft, stroke: theme.colors.negative, dot: theme.colors.negative, label: 'At Capacity' };
    default:
      return { fill: theme.colors.infoSoft, stroke: theme.colors.info, dot: theme.colors.info, label: 'Healthy' };
  }
}

export const FloorPlanWidget: React.FC<FloorPlanWidgetProps> = ({ widget, theme }) => {
  const [selectedId, setSelectedId] = useState<string>(widget.zones[0]?.id ?? '');
  const activeZone = widget.zones.find((z) => z.id === selectedId) ?? widget.zones[0];

  return (
    <div className="flex h-full flex-col gap-2.5">
      <div
        className="relative flex-1 min-h-[170px] overflow-hidden rounded-xl border"
        style={{
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.canvas,
          backgroundImage: `radial-gradient(circle, ${theme.colors.border} 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
        }}
      >
        {widget.floorLabel && (
          <div
            className="absolute left-3 top-2.5 z-10 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.surface,
              color: theme.colors.textMuted,
            }}
          >
            {widget.floorLabel}
          </div>
        )}

        <svg viewBox="0 0 100 62" className="h-full w-full p-2" preserveAspectRatio="xMidYMid meet" role="img" aria-label={widget.title}>
          {/* Outer architectural wall frame */}
          <rect
            x="2"
            y="2"
            width="96"
            height="58"
            rx="2.5"
            fill="none"
            stroke={theme.colors.borderStrong}
            strokeWidth="0.6"
            strokeDasharray="1.5 1.2"
          />

          {widget.zones.map((zone) => {
            const st = statusColors(zone.status, theme);
            const isSelected = activeZone?.id === zone.id;
            return (
              <g
                key={zone.id}
                onClick={() => setSelectedId(zone.id)}
                onMouseEnter={() => setSelectedId(zone.id)}
                className="cursor-pointer transition-opacity"
              >
                <rect
                  x={zone.x}
                  y={zone.y}
                  width={zone.w}
                  height={zone.h}
                  rx="2"
                  fill={st.fill}
                  stroke={isSelected ? theme.colors.primary : st.stroke}
                  strokeWidth={isSelected ? 1.1 : 0.6}
                />
                {/* Utilization progress strip inside bottom of zone */}
                <rect
                  x={zone.x + 2}
                  y={zone.y + zone.h - 3}
                  width={Math.max(0, zone.w - 4)}
                  height={1.4}
                  rx="0.7"
                  fill={theme.colors.surface}
                  opacity={0.75}
                />
                <rect
                  x={zone.x + 2}
                  y={zone.y + zone.h - 3}
                  width={Math.max(0, ((zone.w - 4) * Math.min(100, zone.utilization)) / 100)}
                  height={1.4}
                  rx="0.7"
                  fill={st.dot}
                />
                {zone.code && (
                  <text
                    x={zone.x + 2.5}
                    y={zone.y + 4.8}
                    fontSize="2.7"
                    fontWeight="700"
                    fill={st.dot}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {zone.code}
                  </text>
                )}
                <text
                  x={zone.x + zone.w / 2}
                  y={zone.y + zone.h / 2 - 0.5}
                  textAnchor="middle"
                  fontSize="3.3"
                  fontWeight="700"
                  fill={theme.colors.text}
                  fontFamily="Inter, sans-serif"
                >
                  {zone.label}
                </text>
                <text
                  x={zone.x + zone.w / 2}
                  y={zone.y + zone.h / 2 + 3.8}
                  textAnchor="middle"
                  fontSize="2.8"
                  fontWeight="600"
                  fill={theme.colors.textSecondary}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {zone.metric}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activeZone && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs"
          style={{
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surfaceMuted,
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: statusColors(activeZone.status, theme).dot }}
            />
            <span className="font-semibold truncate" style={{ color: theme.colors.text }}>
              {activeZone.label}
            </span>
            {activeZone.detail && (
              <span className="hidden sm:inline truncate text-[11px]" style={{ color: theme.colors.textMuted }}>
                · {activeZone.detail}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 font-mono-num text-[11px] font-semibold">
            <span style={{ color: theme.colors.textSecondary }}>{activeZone.metric}</span>
            <span style={{ color: statusColors(activeZone.status, theme).dot }}>
              {activeZone.utilization}% util
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
