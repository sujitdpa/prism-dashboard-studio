import React from 'react';
import { Copy, GripVertical, Pencil, Trash2 } from 'lucide-react';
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
  theme: ThemeTokens;
  editing: boolean;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onSwapType: (nextType: WidgetType) => void;
}

export const WidgetCard: React.FC<WidgetCardProps> = ({
  widget,
  rows,
  theme,
  editing,
  onEdit,
  onDuplicate,
  onDelete,
  onSwapType,
}) => {
  const swappable = WIDGET_REGISTRY[widget.type].swappableTo;

  return (
    <div
      className="widget-card-root group relative flex h-full min-h-0 w-full flex-col overflow-hidden border p-3.5 theme-transition"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
        borderRadius: theme.radius.card,
        boxShadow: theme.colors.shadow,
      }}
    >
      <div className="mb-2 flex shrink-0 items-start justify-between gap-2">
        <div className="flex items-start gap-1.5 min-w-0">
          {editing && (
            <span
              className="widget-drag-handle no-print mt-0.5 cursor-grab active:cursor-grabbing opacity-60 hover:opacity-100"
              style={{ color: theme.colors.textMuted }}
              title="Drag to reorder"
            >
              <GripVertical className="h-4 w-4" />
            </span>
          )}
          <div className="min-w-0">
            <h3
              className="text-[13px] font-semibold leading-tight truncate"
              style={{ color: theme.colors.text }}
            >
              {widget.title}
            </h3>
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

        <div className="no-print flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100 has-[[data-copied]]:opacity-100 has-[[data-failed]]:opacity-100">
          {swappable.length > 0 && (
            <select
              aria-label="Swap chart type"
              value={widget.type}
              onChange={(e) => onSwapType(e.target.value as WidgetType)}
              className="rounded-md border px-1.5 py-0.5 text-[10px] font-medium outline-none cursor-pointer"
              style={{
                borderColor: theme.colors.border,
                backgroundColor: theme.colors.surfaceMuted,
                color: theme.colors.textSecondary,
              }}
            >
              <option value={widget.type}>{WIDGET_REGISTRY[widget.type].label}</option>
              {swappable.map((t) => (
                <option key={t} value={t}>
                  {WIDGET_REGISTRY[t].label}
                </option>
              ))}
            </select>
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
          <button
            type="button"
            onClick={onEdit}
            className="rounded-md p-1 hover:opacity-80 cursor-pointer"
            style={{ color: theme.colors.textMuted }}
            title="Edit widget"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onDuplicate}
            className="rounded-md p-1 hover:opacity-80 cursor-pointer"
            style={{ color: theme.colors.textMuted }}
            title="Duplicate widget"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="rounded-md p-1 hover:opacity-80 cursor-pointer"
            style={{ color: theme.colors.negative }}
            title="Delete widget"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 min-h-0 w-full flex-col">
        {widget.type === 'kpi_card' ? (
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
