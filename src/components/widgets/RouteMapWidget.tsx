import React, { useState } from 'react';
import type { ThemeTokens, WidgetSpec } from '@shared/index.js';

type RouteMapSpec = Extract<WidgetSpec, { type: 'route_map' }>;

interface RouteMapWidgetProps {
  widget: RouteMapSpec;
  theme: ThemeTokens;
}

function getTone(status: string, theme: ThemeTokens) {
  switch (status) {
    case 'optimal':
      return theme.colors.positive;
    case 'watch':
      return theme.colors.warning;
    case 'critical':
      return theme.colors.negative;
    default:
      return theme.colors.primary;
  }
}

export const RouteMapWidget: React.FC<RouteMapWidgetProps> = ({ widget, theme }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const hubMap = new Map(widget.hubs.map((h) => [h.id, h]));
  const maxVol = Math.max(...widget.hubs.map((h) => h.volume), 1);
  const activeRoute = widget.routes[hoveredIdx] ?? widget.routes[0];

  return (
    <div className="flex h-full flex-col gap-2.5">
      <div
        className="relative flex-1 min-h-[165px] overflow-hidden rounded-xl border"
        style={{
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.canvas,
          backgroundImage: `linear-gradient(to right, ${theme.colors.border} 1px, transparent 1px), linear-gradient(to bottom, ${theme.colors.border} 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      >
        <svg viewBox="0 0 100 62" className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={widget.title}>
          <defs>
            <style>{`
              @keyframes prism-dash {
                to { stroke-dashoffset: -12; }
              }
              .prism-route-flow {
                animation: prism-dash 2.2s linear infinite;
              }
            `}</style>
          </defs>

          {/* Curved corridor routes */}
          {widget.routes.map((route, idx) => {
            const from = hubMap.get(route.from);
            const to = hubMap.get(route.to);
            if (!from || !to) return null;
            const x1 = from.x;
            const y1 = (from.y / 100) * 60 + 1;
            const x2 = to.x;
            const y2 = (to.y / 100) * 60 + 1;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2 - Math.max(5, Math.abs(x2 - x1) * 0.16);
            const color = getTone(route.status, theme);
            const isActive = idx === hoveredIdx;
            return (
              <g
                key={`${route.from}-${route.to}-${idx}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
                className="cursor-pointer"
              >
                <path
                  d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                  fill="none"
                  stroke={color}
                  strokeWidth={isActive ? 1.5 : 0.85}
                  strokeOpacity={isActive ? 0.95 : 0.45}
                  strokeDasharray={isActive ? '2.4 1.4' : 'none'}
                  className={isActive ? 'prism-route-flow' : undefined}
                />
                {/* Invisible wider hit target */}
                <path
                  d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="5"
                />
              </g>
            );
          })}

          {/* Hub nodes */}
          {widget.hubs.map((hub) => {
            const cx = hub.x;
            const cy = (hub.y / 100) * 60 + 1;
            const r = 2.4 + (hub.volume / maxVol) * 2.4;
            const color = getTone(hub.status, theme);
            return (
              <g key={hub.id}>
                <circle cx={cx} cy={cy} r={r + 1.8} fill={color} opacity={0.16} />
                <circle cx={cx} cy={cy} r={r} fill={theme.colors.surface} stroke={color} strokeWidth="0.95" />
                <text
                  x={cx}
                  y={cy + 0.85}
                  textAnchor="middle"
                  fontSize="2.2"
                  fontWeight="700"
                  fill={color}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {hub.code}
                </text>
                <text
                  x={cx}
                  y={cy + r + 3.4}
                  textAnchor="middle"
                  fontSize="2.5"
                  fontWeight="600"
                  fill={theme.colors.textSecondary}
                  fontFamily="Inter, sans-serif"
                >
                  {hub.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activeRoute && (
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
              style={{ backgroundColor: getTone(activeRoute.status, theme) }}
            />
            <span className="font-semibold truncate" style={{ color: theme.colors.text }}>
              {activeRoute.label}
            </span>
          </div>
          <span className="font-mono-num text-[11px] font-semibold" style={{ color: getTone(activeRoute.status, theme) }}>
            {activeRoute.metric}
          </span>
        </div>
      )}
    </div>
  );
};
