import React, { useState } from 'react';
import type { ThemeTokens } from '@shared/index.js';

export interface TrackerDatum {
  key: string;
  label: string;
  status: 'operational' | 'degraded' | 'downtime';
}

export const TremorTracker: React.FC<{
  data: TrackerDatum[];
  theme: ThemeTokens;
}> = ({ data, theme }) => {
  const [active, setActive] = useState<TrackerDatum | null>(null);

  const colorFor = (status: TrackerDatum['status']) => {
    if (status === 'downtime') return theme.colors.negative;
    if (status === 'degraded') return theme.colors.warning;
    return theme.colors.positive;
  };

  return (
    <div className="space-y-2">
      <div className="flex h-8 w-full items-stretch gap-0.5" role="group" aria-label="Service uptime tracker">
        {data.map((d) => (
          <button
            key={d.key}
            type="button"
            onMouseEnter={() => setActive(d)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(d)}
            onBlur={() => setActive(null)}
            aria-label={`${d.label}: ${d.status}`}
            className="flex-1 min-w-[3px] rounded-[2px] transition-transform duration-100 hover:scale-y-110 focus-visible:outline-2 focus-visible:outline-offset-1 cursor-pointer"
            style={{ backgroundColor: colorFor(d.status), outlineColor: theme.colors.primary }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px] tabular-nums" style={{ color: theme.colors.textMuted }}>
        <span>{data[0]?.label}</span>
        <span className="font-medium truncate px-2" style={{ color: active ? colorFor(active.status) : theme.colors.textSecondary }}>
          {active ? `${active.label} · ${active.status}` : 'Hover any bar for status'}
        </span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
};
