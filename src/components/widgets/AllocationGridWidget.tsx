import React, { useState } from 'react';
import { formatMetricValue, type ThemeTokens, type WidgetSpec } from '@shared/index.js';

type AllocationSpec = Extract<WidgetSpec, { type: 'allocation_grid' }>;

interface AllocationGridWidgetProps {
  widget: AllocationSpec;
  theme: ThemeTokens;
}

export const AllocationGridWidget: React.FC<AllocationGridWidgetProps> = ({ widget, theme }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const total = widget.segments.reduce((acc, s) => acc + Math.max(0, s.value), 0) || 1;

  const normalized = widget.segments.map((seg, idx) => ({
    ...seg,
    idx,
    pct: seg.percent ?? (Math.max(0, seg.value) / total) * 100,
    fill: seg.color || theme.chartPalette[idx % theme.chartPalette.length],
  }));

  // Distribute exactly 100 cells proportionally
  const cells: number[] = [];
  let assigned = 0;
  normalized.forEach((seg, idx) => {
    const isLast = idx === normalized.length - 1;
    const count = isLast ? Math.max(0, 100 - assigned) : Math.round(seg.pct);
    for (let i = 0; i < count && cells.length < 100; i++) cells.push(idx);
    assigned += count;
  });
  while (cells.length < 100) cells.push(normalized.length - 1);

  return (
    <div className="flex h-full w-full flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="grid shrink-0 grid-cols-10 gap-1 w-full max-w-[248px] mx-auto sm:mx-0" role="img" aria-label={widget.title}>
        {cells.map((segIdx, cellIdx) => {
          const seg = normalized[segIdx];
          const dimmed = hoveredIdx !== null && hoveredIdx !== segIdx;
          return (
            <span
              key={cellIdx}
              onMouseEnter={() => setHoveredIdx(segIdx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="aspect-square rounded-[3px] transition-opacity cursor-pointer"
              style={{
                backgroundColor: seg?.fill || theme.colors.surfaceMuted,
                opacity: dimmed ? 0.25 : 1,
              }}
              title={`${seg?.label}: ${seg?.pct.toFixed(1)}%`}
            />
          );
        })}
      </div>

      <div className="flex-1 min-w-0 space-y-2">
        {widget.headline && (
          <div className="text-xs font-semibold leading-snug" style={{ color: theme.colors.text }}>
            {widget.headline}
          </div>
        )}
        <div className="space-y-1.5">
          {normalized.map((seg) => (
            <div
              key={seg.label}
              onMouseEnter={() => setHoveredIdx(seg.idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 text-xs transition cursor-pointer"
              style={{
                backgroundColor: hoveredIdx === seg.idx ? theme.colors.surfaceMuted : 'transparent',
              }}
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: seg.fill }} />
                <span className="truncate font-medium" style={{ color: theme.colors.text }}>
                  {seg.label}
                </span>
              </span>
              <span className="shrink-0 font-mono-num text-[11px] font-semibold" style={{ color: theme.colors.textSecondary }}>
                {seg.pct.toFixed(1)}%
                {widget.format ? ` · ${formatMetricValue(seg.value, widget.format, widget.unit)}` : ''}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
