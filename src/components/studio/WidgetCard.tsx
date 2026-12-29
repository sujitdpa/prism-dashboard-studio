import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  Check,
  ChevronDown,
  Copy,
  Layers,
  LineChart,
  MoreHorizontal,
  Pencil,
  PieChart,
  RotateCcw,
  SlidersHorizontal,
  Table2,
  Trash2,
} from 'lucide-react';
import { getOfficialTremorBlock, WIDGET_REGISTRY, type ThemeTokens, type WidgetSpec, type WidgetType } from '@shared/index.js';
import { EChartWidget } from '../widgets/EChartWidget.js';
import { KpiCardWidget } from '../widgets/KpiCardWidget.js';
import { DataTableWidget } from '../widgets/DataTableWidget.js';
import { InsightCardWidget } from '../widgets/InsightCardWidget.js';
import { FloorPlanWidget } from '../widgets/FloorPlanWidget.js';
import { RouteMapWidget } from '../widgets/RouteMapWidget.js';
import { PipelineFlowWidget } from '../widgets/PipelineFlowWidget.js';
import { TimelineRoadmapWidget } from '../widgets/TimelineRoadmapWidget.js';
import { StatusMatrixWidget } from '../widgets/StatusMatrixWidget.js';
import { AllocationGridWidget } from '../widgets/AllocationGridWidget.js';
import { TremorBlockWidget } from '../widgets/TremorBlockWidget.js';
import { generateTremorWidgetJsx } from '@/lib/exporters/tremorJsx.js';
import { fetchOfficialTremorSource } from '@/lib/tremorOfficialSource.js';
import { CopyButton } from './CopyButton.js';

interface WidgetCardProps {
  widget: WidgetSpec;
  rows: Record<string, unknown>[];
  hasRawDataset?: boolean;
  theme: ThemeTokens;
  editing: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onInspect?: () => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onSwapType: (nextType: WidgetType) => void;
  onResetFilters?: () => void;
}

function getWidgetIcon(type: WidgetType) {
  switch (type) {
    case 'line':
    case 'area':
      return LineChart;
    case 'donut':
    case 'pie':
    case 'gauge':
      return PieChart;
    case 'data_table':
      return Table2;
    case 'kpi_card':
      return Activity;
    case 'tremor_block':
      return Layers;
    default:
      return BarChart3;
  }
}

export const WidgetCard: React.FC<WidgetCardProps> = ({
  widget,
  rows,
  hasRawDataset = false,
  theme,
  editing,
  selected = false,
  onSelect,
  onInspect,
  onEdit,
  onDuplicate,
  onDelete,
  onSwapType,
  onResetFilters,
}) => {
  const swappable = WIDGET_REGISTRY[widget.type].swappableTo;
  const [swapOpen, setSwapOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!swapOpen && !menuOpen) return;
    const onDocDown = (e: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setSwapOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocDown);
    return () => document.removeEventListener('mousedown', onDocDown);
  }, [swapOpen, menuOpen]);

  const ActiveTypeIcon = getWidgetIcon(widget.type);
  const unitLabel = 'unit' in widget && typeof widget.unit === 'string' && widget.unit.trim() ? widget.unit.trim() : null;
  const showEmptyFiltered = hasRawDataset && rows.length === 0 && widget.type !== 'kpi_card' && widget.type !== 'insight_card';

  return (
    <div
      ref={cardRef}
      onClick={() => {
        if (editing && onSelect) onSelect();
      }}
      className="widget-card-root group relative flex h-full min-h-0 w-full flex-col overflow-hidden border p-3.5 theme-transition"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: selected ? theme.colors.primary : theme.colors.border,
        borderRadius: theme.radius.card,
        boxShadow: selected
          ? `0 0 0 1px ${theme.colors.primary}, ${theme.colors.shadow}`
          : theme.colors.shadow,
      }}
    >
      <div className="mb-2 flex shrink-0 items-start justify-between gap-2">
        <div className="flex items-start gap-1.5 min-w-0">
          {editing && (
            <span
              className="widget-drag-handle no-print mt-0.5 cursor-grab active:cursor-grabbing opacity-35 transition-opacity group-hover:opacity-90"
              style={{ color: theme.colors.textMuted }}
              title="Drag to reorder"
            >
              <span className="sr-only">Drag widget</span>
              <svg viewBox="0 0 16 16" className="h-4 w-4 fill-current" aria-hidden="true">
                <circle cx="5.5" cy="4" r="1.2" />
                <circle cx="10.5" cy="4" r="1.2" />
                <circle cx="5.5" cy="8" r="1.2" />
                <circle cx="10.5" cy="8" r="1.2" />
                <circle cx="5.5" cy="12" r="1.2" />
                <circle cx="10.5" cy="12" r="1.2" />
              </svg>
            </span>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3
                className="text-[13px] font-semibold leading-tight truncate"
                style={{ color: theme.colors.text }}
              >
                {widget.title}
              </h3>
              {unitLabel && (
                <span
                  className="hidden sm:inline-block shrink-0 rounded px-1.5 py-0.5 font-mono-num text-[9px] font-semibold uppercase"
                  style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}
                >
                  {unitLabel}
                </span>
              )}
            </div>
            {widget.subtitle && (
              <p
                className="mt-0.5 text-[11px] leading-snug line-clamp-2"
                style={{ color: theme.colors.textMuted }}
                title={widget.subtitle}
              >
                {widget.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Quiet always-discoverable card controls */}
        <div
          className="no-print relative flex shrink-0 items-center gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          {swappable.length > 0 && (
            <div className="relative">
              <button
                type="button"
                aria-label="Swap chart type"
                aria-expanded={swapOpen}
                onClick={() => {
                  setMenuOpen(false);
                  setSwapOpen((v) => !v);
                }}
                className="inline-flex h-6 items-center gap-1 rounded-md border px-1.5 text-[10px] font-medium transition opacity-70 hover:opacity-100 group-hover:opacity-100 cursor-pointer"
                style={{
                  borderColor: swapOpen ? theme.colors.primary : theme.colors.border,
                  backgroundColor: swapOpen ? theme.colors.primarySoft : theme.colors.surfaceMuted,
                  color: swapOpen ? theme.colors.primary : theme.colors.textSecondary,
                }}
                title="Swap chart type"
              >
                <ActiveTypeIcon className="h-3 w-3" />
                <span className="hidden xl:inline">{WIDGET_REGISTRY[widget.type].label.split(' ')[0]}</span>
                <ChevronDown className="h-2.5 w-2.5 opacity-70" />
              </button>

              {swapOpen && (
                <div
                  className="prism-animate-in absolute right-0 top-7 z-30 w-44 rounded-xl border p-1.5"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.surface,
                    boxShadow: 'var(--d-shadow-elevated)',
                  }}
                >
                  <div className="px-2 py-1 text-[9px] font-bold uppercase tracking-wider" style={{ color: theme.colors.textMuted }}>
                    Visualization Type
                  </div>
                  {[widget.type, ...swappable].map((wt) => {
                    const Icon = getWidgetIcon(wt);
                    const isCurrent = wt === widget.type;
                    return (
                      <button
                        key={wt}
                        type="button"
                        onClick={() => {
                          setSwapOpen(false);
                          if (!isCurrent) onSwapType(wt);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-[11px] font-medium transition"
                        style={{
                          backgroundColor: isCurrent ? theme.colors.primarySoft : 'transparent',
                          color: isCurrent ? theme.colors.primary : theme.colors.text,
                        }}
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <Icon className="h-3 w-3 shrink-0" />
                          <span className="truncate">{WIDGET_REGISTRY[wt].label}</span>
                        </span>
                        {isCurrent && <Check className="h-3 w-3 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <CopyButton
            getText={async () => {
              const hasBoundData =
                widget.type === 'tremor_block' &&
                (rows.length > 0 ||
                  Boolean(widget.inlineData?.length) ||
                  widget.value !== undefined ||
                  Boolean(widget.segments?.length));
              if (widget.type === 'tremor_block' && getOfficialTremorBlock(widget.blockId) && !hasBoundData) {
                return fetchOfficialTremorSource(widget.blockId);
              }
              return generateTremorWidgetJsx(widget, rows);
            }}
            label={`Copy Tremor JSX for ${widget.title}`}
            iconOnly
            compact
            theme={theme}
          />

          <div className="relative">
            <button
              type="button"
              aria-label={`More actions for ${widget.title}`}
              aria-expanded={menuOpen}
              onClick={() => {
                setSwapOpen(false);
                setMenuOpen((v) => !v);
              }}
              className="flex h-6 w-6 items-center justify-center rounded-md border transition opacity-65 hover:opacity-100 group-hover:opacity-100 cursor-pointer"
              style={{
                borderColor: menuOpen ? theme.colors.primary : 'transparent',
                backgroundColor: menuOpen ? theme.colors.primarySoft : 'transparent',
                color: menuOpen ? theme.colors.primary : theme.colors.textMuted,
              }}
              title="Widget actions"
            >
              <MoreHorizontal className="h-3.5 w-3.5" />
            </button>

            {menuOpen && (
              <div
                className="prism-animate-in absolute right-0 top-7 z-30 w-40 rounded-xl border p-1"
                style={{
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                  boxShadow: 'var(--d-shadow-elevated)',
                }}
              >
                {(onInspect || onSelect) && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      (onInspect ?? onSelect)?.();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-medium hover:opacity-85"
                    style={{ color: theme.colors.text }}
                  >
                    <SlidersHorizontal className="h-3 w-3" style={{ color: theme.colors.primary }} />
                    Inspect Widget
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-medium hover:opacity-85"
                  style={{ color: theme.colors.text }}
                >
                  <Pencil className="h-3 w-3" />
                  Edit Properties
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDuplicate();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-medium hover:opacity-85"
                  style={{ color: theme.colors.text }}
                >
                  <Copy className="h-3 w-3" />
                  Duplicate
                </button>
                <div className="my-1 border-t" style={{ borderColor: theme.colors.border }} />
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-medium hover:opacity-85"
                  style={{ color: theme.colors.negative }}
                >
                  <Trash2 className="h-3 w-3" />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-1 min-h-0 w-full flex-col">
        {showEmptyFiltered ? (
          <div
            className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed p-4 text-center"
            style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
          >
            <p className="text-xs font-semibold" style={{ color: theme.colors.textSecondary }}>
              No rows match active filters
            </p>
            <p className="mt-0.5 text-[11px]" style={{ color: theme.colors.textMuted }}>
              Adjust filters above or reset to view all records.
            </p>
            {onResetFilters && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onResetFilters();
                }}
                className="mt-2.5 inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.primary,
                }}
              >
                <RotateCcw className="h-3 w-3" />
                Reset filters
              </button>
            )}
          </div>
        ) : widget.type === 'kpi_card' ? (
          <KpiCardWidget widget={widget} theme={theme} />
        ) : widget.type === 'data_table' ? (
          <DataTableWidget widget={widget} rows={rows} theme={theme} />
        ) : widget.type === 'insight_card' ? (
          <InsightCardWidget widget={widget} theme={theme} />
        ) : widget.type === 'floor_plan' ? (
          <FloorPlanWidget widget={widget} theme={theme} />
        ) : widget.type === 'route_map' ? (
          <RouteMapWidget widget={widget} theme={theme} />
        ) : widget.type === 'pipeline_flow' ? (
          <PipelineFlowWidget widget={widget} theme={theme} />
        ) : widget.type === 'timeline_roadmap' ? (
          <TimelineRoadmapWidget widget={widget} theme={theme} />
        ) : widget.type === 'status_matrix' ? (
          <StatusMatrixWidget widget={widget} theme={theme} />
        ) : widget.type === 'allocation_grid' ? (
          <AllocationGridWidget widget={widget} theme={theme} />
        ) : widget.type === 'tremor_block' ? (
          <TremorBlockWidget widget={widget} rows={rows} theme={theme} />
        ) : (
          <EChartWidget widget={widget} rows={rows} theme={theme} />
        )}
      </div>
    </div>
  );
};

