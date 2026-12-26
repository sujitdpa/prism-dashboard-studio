import React from 'react';
import { Filter, RotateCcw, Search } from 'lucide-react';
import type { GlobalFilter, ThemeTokens } from '@shared/index.js';
import type { ActiveFilterValues } from '@/lib/filterEngine.js';

interface FilterBarProps {
  filters: GlobalFilter[];
  values: ActiveFilterValues;
  onChange: (next: ActiveFilterValues) => void;
  theme: ThemeTokens;
}

export const FilterBar: React.FC<FilterBarProps> = ({ filters, values, onChange, theme }) => {
  if (filters.length === 0) return null;

  const hasActive = Object.values(values).some(
    (v) => v && v !== 'all' && (!Array.isArray(v) || v.length > 0)
  );

  return (
    <div
      className="no-print mb-4 flex flex-wrap items-center gap-2.5 rounded-xl border px-3.5 py-2.5"
      style={{
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
      }}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider mr-1" style={{ color: theme.colors.textMuted }}>
        <Filter className="h-3.5 w-3.5" />
        Filters
      </div>
      {filters.map((flt) => {
        if (flt.type === 'search') {
          return (
            <div
              key={flt.id}
              className="flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceMuted }}
            >
              <Search className="h-3 w-3" style={{ color: theme.colors.textMuted }} />
              <input
                type="text"
                value={String(values[flt.id] ?? '')}
                onChange={(e) => onChange({ ...values, [flt.id]: e.target.value })}
                placeholder={`${flt.label}…`}
                className="w-36 bg-transparent outline-none"
                style={{ color: theme.colors.text }}
              />
            </div>
          );
        }
        return (
          <select
            key={flt.id}
            value={String(values[flt.id] ?? 'all')}
            onChange={(e) => onChange({ ...values, [flt.id]: e.target.value })}
            className="rounded-lg border px-2.5 py-1 text-xs font-medium outline-none cursor-pointer"
            style={{
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.surfaceMuted,
              color: theme.colors.text,
            }}
          >
            <option value="all">All {flt.label}</option>
            {(flt.options ?? []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      })}
      {hasActive && (
        <button
          type="button"
          onClick={() => onChange({})}
          className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium hover:opacity-80 cursor-pointer"
          style={{ color: theme.colors.primary }}
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      )}
    </div>
  );
};
