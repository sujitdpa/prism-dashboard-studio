import React from 'react';
import { getWidgetsForDemo } from '@shared/index.js';

interface TemplateWireframeProps {
  demoId: string;
  selected?: boolean;
}

export const TemplateWireframe: React.FC<TemplateWireframeProps> = ({ demoId, selected = false }) => {
  const widgets = getWidgetsForDemo(demoId);
  const kpiCount = Math.min(
    3,
    Math.max(2, widgets.filter((w) => w.widget.type === 'kpi_card' || w.kind.toLowerCase().includes('kpi')).length || 3)
  );
  const hasLine = widgets.some((w) => w.widget.type === 'line' || w.widget.type === 'area');
  const hasDonut = widgets.some((w) => w.widget.type === 'donut' || w.widget.type === 'pie' || w.widget.type === 'gauge');
  const hasTable = widgets.some((w) => w.widget.type === 'data_table');
  const hasMatrix = widgets.some((w) => w.widget.type === 'status_matrix' || w.widget.type === 'heatmap' || w.widget.type === 'allocation_grid');

  // Deterministic bar heights per demoId so cards feel authentically distinct
  const seed = demoId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const barHeights = [0, 1, 2, 3, 4, 5, 6].map((idx) => 30 + ((seed * (idx + 3) + idx * 19) % 64));

  const accent = selected ? 'var(--d-primary)' : 'color-mix(in srgb, var(--d-primary) 72%, var(--d-border-strong))';
  const mutedBlock = 'var(--d-surface-muted)';

  return (
    <div
      className="mt-2.5 overflow-hidden rounded-lg border p-2"
      style={{
        borderColor: selected ? 'color-mix(in srgb, var(--d-primary) 45%, var(--d-border))' : 'var(--d-border)',
        backgroundColor: 'var(--d-surface)',
      }}
      aria-hidden="true"
    >
      {/* Top KPI strip */}
      <div className={`grid gap-1.5 ${kpiCount === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {Array.from({ length: kpiCount }).map((_, i) => (
          <div key={i} className="rounded px-1.5 py-1" style={{ backgroundColor: mutedBlock }}>
            <div className="h-1 w-7 rounded-full opacity-50" style={{ backgroundColor: 'var(--d-text-muted)' }} />
            <div
              className="mt-1 h-1.5 w-10 rounded-full"
              style={{ backgroundColor: i === 0 ? accent : 'var(--d-border-strong)' }}
            />
          </div>
        ))}
      </div>

      {/* Main visualization + secondary panel wireframe */}
      <div className="mt-1.5 grid grid-cols-12 gap-1.5">
        <div className="col-span-7 flex h-9 items-end gap-1 rounded px-1.5 py-1" style={{ backgroundColor: mutedBlock }}>
          {hasLine && seed % 2 === 0 ? (
            <svg viewBox="0 0 100 32" className="h-full w-full overflow-visible">
              <path
                d={`M2,${28 - (barHeights[0] % 18)} L18,${26 - (barHeights[1] % 20)} L36,${24 - (barHeights[2] % 16)} L54,${25 - (barHeights[3] % 22)} L72,${22 - (barHeights[4] % 18)} L96,${20 - (barHeights[5] % 18)}`}
                fill="none"
                stroke={accent}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            barHeights.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${h}%`,
                  backgroundColor:
                    i >= 5 ? accent : 'color-mix(in srgb, var(--d-primary) 38%, var(--d-border-strong))',
                }}
              />
            ))
          )}
        </div>

        <div className="col-span-5 flex h-9 flex-col justify-center gap-1 rounded px-1.5 py-1" style={{ backgroundColor: mutedBlock }}>
          {hasDonut && seed % 3 === 0 ? (
            <div className="flex items-center justify-center gap-1.5">
              <div
                className="h-5 w-5 rounded-full border-[3px]"
                style={{ borderColor: accent, borderTopColor: 'var(--d-border-strong)' }}
              />
              <div className="space-y-1 flex-1">
                <div className="h-1 w-full rounded-full" style={{ backgroundColor: accent }} />
                <div className="h-1 w-3/4 rounded-full opacity-55" style={{ backgroundColor: 'var(--d-text-muted)' }} />
              </div>
            </div>
          ) : hasMatrix ? (
            <div className="grid grid-cols-4 gap-0.5">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-2.5 rounded-[2px]"
                  style={{
                    backgroundColor: (idx + seed) % 3 === 0 ? accent : 'var(--d-border-strong)',
                    opacity: (idx + seed) % 2 === 0 ? 0.9 : 0.45,
                  }}
                />
              ))}
            </div>
          ) : hasTable ? (
            <>
              <div className="h-1 w-full rounded-full opacity-75" style={{ backgroundColor: accent }} />
              <div className="h-1 w-4/5 rounded-full opacity-45" style={{ backgroundColor: 'var(--d-text-muted)' }} />
              <div className="h-1 w-3/4 rounded-full opacity-45" style={{ backgroundColor: 'var(--d-text-muted)' }} />
            </>
          ) : (
            <>
              <div className="h-1.5 w-11/12 rounded-full" style={{ backgroundColor: accent }} />
              <div className="h-1.5 w-8/12 rounded-full opacity-60" style={{ backgroundColor: accent }} />
              <div className="h-1.5 w-5/12 rounded-full opacity-40" style={{ backgroundColor: accent }} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
