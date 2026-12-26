import React, { useMemo, useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, ChevronLeft, ChevronRight, Download, Search } from 'lucide-react';
import { formatMetricValue, type ThemeTokens, type WidgetSpec } from '@shared/index.js';
import { downloadRowsAsCsv } from '@/lib/exporters/jsonCsv.js';

type TableSpec = Extract<WidgetSpec, { type: 'data_table' }>;

interface DataTableWidgetProps {
  widget: TableSpec;
  rows: Record<string, unknown>[];
  theme: ThemeTokens;
}

function getBadgeStyle(val: string, theme: ThemeTokens) {
  const lower = val.toLowerCase();
  if (/optimal|growing|expanding|healthy|positive|active|on track|complete/.test(lower)) {
    return { bg: theme.colors.positiveSoft, color: theme.colors.positive };
  }
  if (/risk|critical|error|churn|overdue|down|failed|negative/.test(lower)) {
    return { bg: theme.colors.negativeSoft, color: theme.colors.negative };
  }
  if (/watch|warning|pending|paused|slow|moderate/.test(lower)) {
    return { bg: theme.colors.warningSoft, color: theme.colors.warning };
  }
  return { bg: theme.colors.infoSoft, color: theme.colors.info };
}

export const DataTableWidget: React.FC<DataTableWidgetProps> = ({ widget, rows, theme }) => {
  const [globalFilter, setGlobalFilter] = useState('');
  const [sorting, setSorting] = useState<SortingState>(
    widget.defaultSortKey
      ? [{ id: widget.defaultSortKey, desc: (widget.defaultSortDir ?? 'desc') === 'desc' }]
      : []
  );

  const columns = useMemo<ColumnDef<Record<string, unknown>>[]>(
    () =>
      widget.columns.map((col) => ({
        id: col.key,
        accessorKey: col.key,
        header: col.label,
        enableSorting: col.sortable,
        cell: (info) => {
          const raw = info.getValue();
          if (col.badge && raw !== null && raw !== undefined) {
            const text = String(raw);
            const st = getBadgeStyle(text, theme);
            return (
              <span
                className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
                style={{ backgroundColor: st.bg, color: st.color }}
              >
                {text}
              </span>
            );
          }
          return (
            <span className={col.align === 'right' ? 'font-mono-num' : ''}>
              {col.format ? formatMetricValue(raw, col.format) : String(raw ?? '—')}
            </span>
          );
        },
        meta: { align: col.align ?? 'left' },
      })),
    [widget.columns, theme]
  );

  const table = useReactTable({
    data: rows,
    columns,
    state: { globalFilter, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    initialState: { pagination: { pageSize: widget.pageSize || 8 } },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="flex h-full flex-col gap-2.5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        {widget.searchable ? (
          <div
            className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs flex-1 max-w-xs"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceMuted }}
          >
            <Search className="h-3.5 w-3.5 shrink-0" style={{ color: theme.colors.textMuted }} />
            <input
              type="text"
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search table…"
              className="w-full bg-transparent outline-none"
              style={{ color: theme.colors.text }}
            />
          </div>
        ) : (
          <div />
        )}
        <button
          type="button"
          onClick={() => downloadRowsAsCsv(rows, `${widget.title.toLowerCase().replace(/\W+/g, '_')}.csv`)}
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium hover:opacity-85 transition cursor-pointer"
          style={{
            borderColor: theme.colors.border,
            color: theme.colors.textSecondary,
            backgroundColor: theme.colors.surface,
          }}
        >
          <Download className="h-3.5 w-3.5" />
          CSV
        </button>
      </div>

      <div className="flex-1 overflow-auto rounded-lg border" style={{ borderColor: theme.colors.border }}>
        <table className="w-full border-collapse text-xs">
          <thead
            className="sticky top-0 z-10"
            style={{ backgroundColor: theme.colors.surfaceMuted, borderBottom: `1px solid ${theme.colors.border}` }}
          >
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => {
                  const align = (header.column.columnDef.meta as { align?: string } | undefined)?.align;
                  const canSort = header.column.getCanSort();
                  return (
                    <th
                      key={header.id}
                      onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                      className={`px-3 py-2.5 font-semibold whitespace-nowrap select-none ${
                        canSort ? 'cursor-pointer' : ''
                      } ${align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left'}`}
                      style={{ color: theme.colors.textSecondary }}
                    >
                      <span className="inline-flex items-center gap-1">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {canSort && <ArrowUpDown className="h-3 w-3 opacity-50" />}
                      </span>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-3 py-8 text-center text-xs"
                  style={{ color: theme.colors.textMuted }}
                >
                  No matching records found.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors"
                  style={{ borderBottom: `1px solid ${theme.colors.border}` }}
                >
                  {row.getVisibleCells().map((cell) => {
                    const align = (cell.column.columnDef.meta as { align?: string } | undefined)?.align;
                    return (
                      <td
                        key={cell.id}
                        className={`px-3 py-2.5 whitespace-nowrap ${
                          align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left'
                        }`}
                        style={{ color: theme.colors.text }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-[11px] no-print" style={{ color: theme.colors.textMuted }}>
        <span>
          {table.getFilteredRowModel().rows.length.toLocaleString()} row(s) · Page{' '}
          {table.getState().pagination.pageIndex + 1} of {Math.max(1, table.getPageCount())}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            className="rounded-md border p-1 disabled:opacity-35 cursor-pointer"
            style={{ borderColor: theme.colors.border }}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            className="rounded-md border p-1 disabled:opacity-35 cursor-pointer"
            style={{ borderColor: theme.colors.border }}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
