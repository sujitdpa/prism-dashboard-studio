import type { GlobalFilter } from '@shared/index.js';

export type ActiveFilterValues = Record<string, string | string[]>;

export function applyFiltersToRows(
  rows: Record<string, unknown>[],
  filters: GlobalFilter[],
  activeValues: ActiveFilterValues
): Record<string, unknown>[] {
  if (!rows.length || !filters.length) return rows;

  return rows.filter((row) => {
    for (const flt of filters) {
      const value = activeValues[flt.id];
      if (!value || value === 'all' || (Array.isArray(value) && value.length === 0)) {
        continue;
      }

      if (flt.type === 'search' || flt.field === '__search__') {
        const needle = String(value).trim().toLowerCase();
        if (!needle) continue;
        const hit = Object.values(row).some((cell) =>
          String(cell ?? '').toLowerCase().includes(needle)
        );
        if (!hit) return false;
        continue;
      }

      if (!(flt.field in row)) {
        // Don't drop rows from datasets that don't carry this filter dimension
        continue;
      }

      const cell = String(row[flt.field] ?? '').toLowerCase();
      if (Array.isArray(value)) {
        if (!value.map((v) => v.toLowerCase()).includes(cell)) return false;
      } else {
        if (cell !== value.toLowerCase()) return false;
      }
    }
    return true;
  });
}
