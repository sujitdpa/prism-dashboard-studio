import React, { useEffect, useMemo, useRef, useState } from 'react';
import GridLayout, { type Layout } from 'react-grid-layout';
import type {
  DashboardSpec,
  DashboardTab,
  GridItem,
  ThemeTokens,
  WidgetSpec,
  WidgetType,
} from '@shared/index.js';
import { applyFiltersToRows, type ActiveFilterValues } from '@/lib/filterEngine.js';
import { WidgetCard } from './WidgetCard.js';

interface DashboardCanvasProps {
  spec: DashboardSpec;
  tab: DashboardTab;
  theme: ThemeTokens;
  editing: boolean;
  previewMode: 'desktop' | 'tablet' | 'mobile';
  filterValues: ActiveFilterValues;
  selectedWidgetId?: string | null;
  canvasRef?: React.RefObject<HTMLDivElement | null>;
  onLayoutChange: (layout: GridItem[]) => void;
  onSelectWidget?: (widgetId: string) => void;
  onInspectWidget?: (widgetId: string) => void;
  onResetFilters?: () => void;
  onEditWidget: (widget: WidgetSpec) => void;
  onDuplicateWidget: (widgetId: string) => void;
  onDeleteWidget: (widgetId: string) => void;
  onSwapWidgetType: (widgetId: string, nextType: WidgetType) => void;
}

export const DashboardCanvas: React.FC<DashboardCanvasProps> = ({
  spec,
  tab,
  theme,
  editing,
  previewMode,
  filterValues,
  selectedWidgetId = null,
  canvasRef,
  onLayoutChange,
  onSelectWidget,
  onInspectWidget,
  onResetFilters,
  onEditWidget,
  onDuplicateWidget,
  onDeleteWidget,
  onSwapWidgetType,
}) => {
  const measureRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(1120);

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    setWidth(Math.max(320, el.clientWidth));
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setWidth(Math.max(320, Math.floor(entry.contentRect.width)));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [previewMode]);

  const rowHeight = spec.density === 'compact' ? 48 : spec.density === 'spacious' ? 68 : 58;
  const margin: [number, number] =
    spec.density === 'compact' ? [12, 12] : spec.density === 'spacious' ? [20, 20] : [16, 16];

  const isMobileStack = previewMode === 'mobile' || width < 680;
  const cols = isMobileStack ? 1 : 12;

  const rglLayout = useMemo<Layout[]>(() => {
    if (isMobileStack) {
      let y = 0;
      return tab.widgets.map((w) => {
        const existing = tab.layout.find((l) => l.i === w.id);
        const h = existing?.h ?? (w.type === 'kpi_card' ? 3 : 5);
        const item = { i: w.id, x: 0, y, w: 1, h, static: true };
        y += h;
        return item;
      });
    }
    return tab.layout.map((l) => ({
      i: l.i,
      x: l.x,
      y: l.y,
      w: l.w,
      h: l.h,
      minW: l.minW ?? 2,
      minH: l.minH ?? 2,
      static: !editing,
    }));
  }, [tab.layout, tab.widgets, editing, isMobileStack]);

  const maxWidthStyle =
    previewMode === 'mobile' ? '400px' : previewMode === 'tablet' ? '820px' : '100%';

  return (
    <div
      className="mx-auto w-full transition-all duration-200"
      style={{ maxWidth: maxWidthStyle }}
    >
      <div
        ref={(node) => {
          measureRef.current = node;
          if (canvasRef) {
            (canvasRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
          }
        }}
        className={editing && !isMobileStack ? 'studio-editing' : ''}
      >
        <GridLayout
          className="layout"
          layout={rglLayout}
          cols={cols}
          rowHeight={rowHeight}
          width={width}
          margin={margin}
          containerPadding={[0, 0]}
          isDraggable={editing && !isMobileStack}
          isResizable={editing && !isMobileStack}
          draggableHandle=".widget-drag-handle"
          compactType="vertical"
          onLayoutChange={(next) => {
            if (!editing || isMobileStack) return;
            onLayoutChange(
              next.map((item) => ({
                i: item.i,
                x: item.x,
                y: item.y,
                w: item.w,
                h: item.h,
                minW: item.minW,
                minH: item.minH,
              }))
            );
          }}
        >
          {tab.widgets.map((widget) => {
            const rawRows =
              ('inlineData' in widget && widget.inlineData && widget.inlineData.length > 0
                ? widget.inlineData
                : undefined) ||
              (widget.datasetKey
                ? spec.datasets[widget.datasetKey] || []
                : widget.type === 'tremor_block'
                  ? spec.datasets.records || []
                  : []);
            const filteredRows = applyFiltersToRows(rawRows, spec.globalFilters, filterValues);
            return (
              <div key={widget.id}>
                <WidgetCard
                  widget={widget}
                  rows={filteredRows}
                  hasRawDataset={rawRows.length > 0}
                  theme={theme}
                  editing={editing && !isMobileStack}
                  selected={selectedWidgetId === widget.id}
                  onSelect={onSelectWidget ? () => onSelectWidget(widget.id) : undefined}
                  onInspect={onInspectWidget ? () => onInspectWidget(widget.id) : undefined}
                  onResetFilters={onResetFilters}
                  onEdit={() => onEditWidget(widget)}
                  onDuplicate={() => onDuplicateWidget(widget.id)}
                  onDelete={() => onDeleteWidget(widget.id)}
                  onSwapType={(nextType) => onSwapWidgetType(widget.id, nextType)}
                />
              </div>
            );
          })}
        </GridLayout>
      </div>
    </div>
  );
};
