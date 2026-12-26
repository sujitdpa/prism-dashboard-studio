import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { ThemeTokens, WidgetSpec } from '@shared/index.js';
import { ensureMapRegistered } from '@/lib/topoMaps.js';
import { buildEChartOption } from './optionBuilders.js';

interface EChartWidgetProps {
  widget: WidgetSpec;
  rows: Record<string, unknown>[];
  theme: ThemeTokens;
}

export const EChartWidget: React.FC<EChartWidgetProps> = ({ widget, rows, theme }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chart = echarts.init(el, undefined, { renderer: 'canvas' });
    instanceRef.current = chart;

    const observer = new ResizeObserver(() => {
      chart.resize();
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      chart.dispose();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = instanceRef.current;
    if (!chart) return;

    let mapName: string | undefined;
    if (widget.type === 'geo_map') {
      mapName = ensureMapRegistered(widget.mapScope);
    }

    const option = buildEChartOption(widget, rows, theme, mapName);
    chart.setOption(option, { notMerge: true });
    chart.resize();
  }, [widget, rows, theme]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full min-h-[160px]"
      aria-label={`${widget.title} chart`}
    />
  );
};
