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

  const activeCount = Object.values(values).filter(
    (v) => v && v !== 'all' && (!Array.isArray(v) || v.length > 0)
  ).length;
  const hasActive = activeCount > 0;

  return (
    <div
      className="no-print mb-4 flex flex-wrap items-center gap-2 rounded-2xl border px-3.5 py-2.5"
      style={{
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
        boxShadow: 'var(--d-shadow)',
      }}
    >
      <div className="mr-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
        <Filter className="h-3.5 w-3.5" />
        <span>Filters</span>
        {hasActive && (
          <span
            className="rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums"
            style={{ backgroundColor: theme.colors.primarySoft, color: theme.colors.primary }}
          >
            {activeCount}
          </span>
        )}
      </div>
      {filters.map((flt) => {
        if (flt.type === 'search') {
          return (
            <div
              key={flt.id}
              className="flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
            >
              <Search className="h-3 w-3 shrink-0" style={{ color: theme.colors.textMuted }} />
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
        const selectedVal = String(values[flt.id] ?? 'all');
        const isFiltered = selectedVal !== 'all';
        return (
          <select
            key={flt.id}
            value={selectedVal}
            onChange={(e) => onChange({ ...values, [flt.id]: e.target.value })}
            className="h-8 rounded-full border px-3 text-xs font-medium outline-none cursor-pointer transition"
            style={{
              borderColor: isFiltered ? theme.colors.primary : theme.colors.border,
              backgroundColor: isFiltered ? theme.colors.primarySoft : theme.colors.canvas,
              color: isFiltered ? theme.colors.primary : theme.colors.text,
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
          className="ml-auto inline-flex h-8 items-center gap-1 rounded-full border px-3 text-xs font-semibold hover:opacity-85 cursor-pointer"
          style={{
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.canvas,
            color: theme.colors.primary,
          }}
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      )}
    </div>
  );
};
