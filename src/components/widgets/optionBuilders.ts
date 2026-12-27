import type { EChartsOption } from 'echarts';
import {
  formatMetricValue,
  type ThemeTokens,
  type WidgetSpec,
} from '@shared/index.js';

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildEChartOption(
  widget: WidgetSpec,
  rows: Record<string, unknown>[],
  theme: ThemeTokens,
  registeredMapName?: string
): EChartsOption {
  const baseTooltip = {
    backgroundColor: theme.colors.tooltipBg,
    borderColor: theme.colors.tooltipBorder,
    borderWidth: 1,
    textStyle: {
      color: theme.colors.tooltipText,
      fontFamily: 'Inter, sans-serif',
      fontSize: 12,
    },
    padding: [10, 12],
    extraCssText: 'border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.22);',
  };

  const palette = theme.chartPalette;
  const axisLabelStyle = {
    color: theme.colors.textMuted,
    fontSize: 11,
    fontFamily: 'Inter, sans-serif',
  };

  switch (widget.type) {
    case 'line':
    case 'area':
    case 'bar': {
      const xVals = rows.map((r) => String(r[widget.xKey] ?? ''));
      const showLegend = widget.showLegend ?? widget.series.length > 1;
      return {
        color: palette,
        animationDuration: 450,
        tooltip: {
          ...baseTooltip,
          trigger: 'axis',
          axisPointer: {
            type: widget.type === 'bar' ? 'shadow' : 'line',
            lineStyle: { color: theme.colors.borderStrong, type: 'dashed' },
          },
          valueFormatter: (v) => formatMetricValue(v, widget.format, widget.unit),
        },
        legend: showLegend
          ? {
              bottom: 0,
              icon: 'circle',
              itemWidth: 8,
              itemHeight: 8,
              textStyle: { color: theme.colors.textSecondary, fontSize: 11 },
            }
          : { show: false },
        grid: {
          left: 6,
          right: 10,
          top: 12,
          bottom: showLegend ? 28 : 8,
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: xVals,
          boundaryGap: widget.type === 'bar',
          axisLine: { lineStyle: { color: theme.colors.gridLine } },
          axisTick: { show: false },
          axisLabel: axisLabelStyle,
        },
        yAxis: {
          type: 'value',
          splitLine: { lineStyle: { color: theme.colors.gridLine, type: 'dashed' } },
          axisLabel: {
            ...axisLabelStyle,
            formatter: (v: number) => formatMetricValue(v, widget.format, widget.unit),
          },
        },
        series: widget.series.map((s, idx) => {
          const seriesColor = s.color || palette[idx % palette.length];
          const seriesType = s.type === 'area' ? 'line' : s.type || (widget.type === 'area' ? 'line' : widget.type);
          const isArea = s.type === 'area' || (widget.type === 'area' && s.type !== 'line' && s.type !== 'bar');
          return {
            name: s.label,
            type: seriesType,
            data: rows.map((r) => Number(r[s.key] ?? 0)),
            stack: widget.stacked ? 'total' : undefined,
            smooth: widget.smooth ?? true,
            symbol: 'circle',
            symbolSize: 6,
            showSymbol: rows.length <= 12,
            barMaxWidth: 48,
            itemStyle: {
              color: seriesColor,
              borderRadius: seriesType === 'bar' ? [6, 6, 0, 0] : 0,
            },
            lineStyle:
              seriesType === 'line'
                ? { width: 2.5, color: seriesColor }
                : undefined,
            areaStyle: isArea
              ? {
                  color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                      { offset: 0, color: hexToRgba(seriesColor, 0.28) },
                      { offset: 1, color: hexToRgba(seriesColor, 0.02) },
                    ],
                  },
                }
              : undefined,
            markLine:
              idx === 0 && widget.referenceLine
                ? {
                    symbol: 'none',
                    lineStyle: { color: theme.colors.warning, type: 'dashed', width: 1.5 },
                    label: {
                      formatter: widget.referenceLine.label || String(widget.referenceLine.value),
                      color: theme.colors.warning,
                      fontSize: 10,
                    },
                    data: [{ yAxis: widget.referenceLine.value }],
                  }
                : undefined,
          };
        }),
      };
    }

    case 'horizontal_bar': {
      const sortedRows = [...rows].reverse();
      const labels = sortedRows.map((r) => String(r[widget.xKey] ?? ''));
      const primarySeries = widget.series[0];
      return {
        color: palette,
        animationDuration: 450,
        tooltip: {
          ...baseTooltip,
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          valueFormatter: (v) => formatMetricValue(v, widget.format, widget.unit),
        },
        grid: { left: 6, right: 42, top: 6, bottom: 6, containLabel: true },
        xAxis: {
          type: 'value',
          splitLine: { lineStyle: { color: theme.colors.gridLine, type: 'dashed' } },
          axisLabel: {
            ...axisLabelStyle,
            formatter: (v: number) => formatMetricValue(v, widget.format, widget.unit),
          },
        },
        yAxis: {
          type: 'category',
          data: labels,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { ...axisLabelStyle, color: theme.colors.textSecondary },
        },
        series: [
          {
            name: primarySeries.label,
            type: 'bar',
            barMaxWidth: 22,
            data: sortedRows.map((r, i) => ({
              value: Number(r[primarySeries.key] ?? 0),
              itemStyle: {
                color: primarySeries.color || palette[i % Math.min(3, palette.length)],
                borderRadius: [0, 6, 6, 0],
              },
            })),
            label: {
              show: true,
              position: 'right',
              color: theme.colors.textSecondary,
              fontSize: 11,
              formatter: (p) => formatMetricValue(p.value, widget.format, widget.unit),
            },
          },
        ],
      };
    }

    case 'donut':
    case 'pie': {
      const data = rows.map((r) => ({
        name: String(r[widget.nameKey] ?? 'Other'),
        value: Number(r[widget.valueKey] ?? 0),
      }));
      const total = data.reduce((acc, d) => acc + d.value, 0);
      const isDonut = widget.type === 'donut';
      const showLegend = widget.showLegend ?? true;
      return {
        color: palette,
        animationDuration: 500,
        tooltip: {
          ...baseTooltip,
          trigger: 'item',
          formatter: (params: unknown) => {
            const p = params as { name: string; value: number; percent: number };
            return `<strong>${p.name}</strong><br/>${formatMetricValue(p.value, widget.format, widget.unit)} (${p.percent}%)`;
          },
        },
        legend: showLegend
          ? {
              bottom: 0,
              icon: 'circle',
              itemWidth: 8,
              itemHeight: 8,
              textStyle: { color: theme.colors.textSecondary, fontSize: 11 },
            }
          : { show: false },
        graphic: isDonut
          ? [
              {
                type: 'text',
                left: 'center',
                top: showLegend ? '39%' : '44%',
                style: {
                  text: formatMetricValue(total, widget.format, widget.unit),
                  fill: theme.colors.text,
                  fontSize: 18,
                  fontWeight: 700,
                  fontFamily: 'Inter, sans-serif',
                },
              },
              {
                type: 'text',
                left: 'center',
                top: showLegend ? '49%' : '54%',
                style: {
                  text: widget.centerLabel || 'Total',
                  fill: theme.colors.textMuted,
                  fontSize: 11,
                  fontFamily: 'Inter, sans-serif',
                },
              },
            ]
          : undefined,
        series: [
          {
            type: 'pie',
            radius: isDonut ? ['58%', '86%'] : '84%',
            center: ['50%', showLegend ? '45%' : '50%'],
            avoidLabelOverlap: true,
            itemStyle: {
              borderRadius: isDonut ? 6 : 3,
              borderColor: theme.colors.surface,
              borderWidth: 2,
            },
            label: { show: false },
            emphasis: { scale: true, scaleSize: 5 },
            data,
          },
        ],
      };
    }

    case 'funnel': {
      const data = rows.map((r) => ({
        name: String(r[widget.nameKey] ?? ''),
        value: Number(r[widget.valueKey] ?? 0),
      }));
      const topVal = data[0]?.value || 1;
      return {
        color: palette,
        animationDuration: 500,
        tooltip: {
          ...baseTooltip,
          trigger: 'item',
          formatter: (params: unknown) => {
            const p = params as { name: string; value: number };
            const pct = ((p.value / topVal) * 100).toFixed(1);
            return `<strong>${p.name}</strong><br/>${formatMetricValue(p.value, widget.format, widget.unit)} · ${pct}% of top stage`;
          },
        },
        series: [
          {
            type: 'funnel',
            left: '2%',
            top: 8,
            bottom: 8,
            width: '96%',
            minSize: '18%',
            maxSize: '100%',
            sort: 'descending',
            gap: 4,
            itemStyle: {
              borderColor: theme.colors.surface,
              borderWidth: 2,
              borderRadius: 4,
            },
            label: {
              show: true,
              position: 'inside',
              color: '#FFFFFF',
              fontWeight: 600,
              fontSize: 11,
              formatter: (p) => `${p.name}: ${formatMetricValue(p.value, widget.format, widget.unit)}`,
            },
            data,
          },
        ],
      };
    }

    case 'scatter': {
      const groupKey = widget.groupKey;
      const groups = new Map<string, Record<string, unknown>[]>();
      for (const row of rows) {
        const g = groupKey ? String(row[groupKey] ?? 'Series') : 'Data';
        const list = groups.get(g) || [];
        list.push(row);
        groups.set(g, list);
      }
      return {
        color: palette,
        animationDuration: 450,
        tooltip: {
          ...baseTooltip,
          trigger: 'item',
          formatter: (params: unknown) => {
            const p = params as { seriesName: string; name?: string; data: { value: number[]; name?: string } };
            const pointName = p.data.name || p.name;
            const heading = pointName ? `<strong>${pointName}</strong> (${p.seriesName})` : `<strong>${p.seriesName}</strong>`;
            return `${heading}<br/>${widget.xLabel || widget.xKey}: ${p.data.value[0]}<br/>${widget.yLabel || widget.yKey}: ${p.data.value[1]}`;
          },
        },
        legend:
          groups.size > 1
            ? {
                bottom: 0,
                icon: 'circle',
                itemWidth: 8,
                itemHeight: 8,
                textStyle: { color: theme.colors.textSecondary, fontSize: 11 },
              }
            : { show: false },
        grid: { left: 8, right: 12, top: 14, bottom: groups.size > 1 ? 36 : 22, containLabel: true },
        xAxis: {
          type: 'value',
          name: widget.xLabel || widget.xKey,
          nameLocation: 'middle',
          nameGap: 22,
          nameTextStyle: { color: theme.colors.textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: theme.colors.gridLine, type: 'dashed' } },
          axisLabel: axisLabelStyle,
        },
        yAxis: {
          type: 'value',
          name: widget.yLabel || widget.yKey,
          nameTextStyle: { color: theme.colors.textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: theme.colors.gridLine, type: 'dashed' } },
          axisLabel: axisLabelStyle,
        },
        series: Array.from(groups.entries()).map(([groupName, items]) => ({
          name: groupName,
          type: 'scatter' as const,
          data: items.map((r) => ({
            value: [
              Number(r[widget.xKey] ?? 0),
              Number(r[widget.yKey] ?? 0),
              widget.sizeKey ? Number(r[widget.sizeKey] ?? 20) : 18,
            ],
            name: widget.labelKey ? String(r[widget.labelKey] ?? '') : undefined,
          })),
          symbolSize: (val: number[]) => Math.max(10, Math.min(34, (val[2] || 18) * 0.65)),
          itemStyle: { opacity: 0.85 },
        })),
      };
    }

    case 'heatmap': {
      const vals = widget.matrix.map((m) => m[2]);
      const min = widget.min ?? (vals.length ? Math.min(...vals) : 0);
      const max = widget.max ?? (vals.length ? Math.max(...vals) : 100);
      return {
        animationDuration: 450,
        tooltip: {
          ...baseTooltip,
          position: 'top',
          formatter: (params: unknown) => {
            const p = params as { data: [number, number, number] };
            const [x, y, v] = p.data;
            return `<strong>${widget.yLabels[y] ?? y} · ${widget.xLabels[x] ?? x}</strong><br/>Value: ${formatMetricValue(v, widget.format, widget.unit)}`;
          },
        },
        grid: { left: 4, right: 8, top: 6, bottom: 38, containLabel: true },
        xAxis: {
          type: 'category',
          data: widget.xLabels,
          splitArea: { show: false },
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: axisLabelStyle,
        },
        yAxis: {
          type: 'category',
          data: widget.yLabels,
          splitArea: { show: false },
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: axisLabelStyle,
        },
        visualMap: {
          min,
          max,
          orient: 'horizontal',
          left: 'center',
          bottom: 0,
          itemWidth: 10,
          itemHeight: 110,
          textStyle: { color: theme.colors.textMuted, fontSize: 10 },
          inRange: {
            color: theme.isDark
              ? ['#172033', '#0C4A6E', '#0284C7', '#38BDF8', '#A78BFA']
              : [theme.colors.surfaceMuted, hexToRgba(theme.colors.primary, 0.35), hexToRgba(theme.colors.primary, 0.7), theme.colors.primary],
          },
        },
        series: [
          {
            type: 'heatmap',
            data: widget.matrix,
            itemStyle: {
              borderRadius: 4,
              borderColor: theme.colors.surface,
              borderWidth: 2,
            },
            label: { show: false },
          },
        ],
      };
    }

    case 'radar':
      return {
        color: palette,
        animationDuration: 500,
        tooltip: { ...baseTooltip, trigger: 'item' },
        legend: {
          bottom: 0,
          icon: 'circle',
          itemWidth: 8,
          itemHeight: 8,
          textStyle: { color: theme.colors.textSecondary, fontSize: 11 },
        },
        radar: {
          radius: '74%',
          center: ['50%', '46%'],
          indicator: widget.indicators,
          axisName: { color: theme.colors.textSecondary, fontSize: 11 },
          splitLine: { lineStyle: { color: theme.colors.gridLine } },
          splitArea: { areaStyle: { color: ['transparent', hexToRgba(theme.colors.border, 0.16)] } },
          axisLine: { lineStyle: { color: theme.colors.gridLine } },
        },
        series: [
          {
            type: 'radar',
            data: widget.series.map((s, idx) => ({
              name: s.name,
              value: s.values,
              areaStyle: { color: hexToRgba(palette[idx % palette.length], idx === 0 ? 0.24 : 0.1) },
              lineStyle: { width: 2, type: idx === 1 ? 'dashed' : 'solid' },
              symbolSize: 5,
            })),
          },
        ],
      };

    case 'gauge': {
      const pctColor =
        widget.target !== undefined && widget.value >= widget.target
          ? theme.colors.positive
          : theme.colors.primary;
      return {
        animationDuration: 600,
        tooltip: {
          ...baseTooltip,
          formatter: () =>
            `<strong>${widget.title}</strong><br/>${formatMetricValue(widget.value, widget.format, widget.unit)}${widget.target !== undefined ? ` / Target: ${formatMetricValue(widget.target, widget.format, widget.unit)}` : ''}`,
        },
        series: [
          {
            type: 'gauge',
            min: widget.min,
            max: widget.max,
            startAngle: 205,
            endAngle: -25,
            radius: '98%',
            center: ['50%', '62%'],
            progress: {
              show: true,
              roundCap: true,
              width: 14,
              itemStyle: { color: pctColor },
            },
            axisLine: {
              roundCap: true,
              lineStyle: { width: 14, color: [[1, theme.colors.surfaceMuted]] },
            },
            pointer: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: { show: false },
            title: {
              offsetCenter: [0, '26%'],
              color: theme.colors.textMuted,
              fontSize: 12,
              fontFamily: 'Inter, sans-serif',
            },
            detail: {
              valueAnimation: true,
              offsetCenter: [0, '-4%'],
              fontSize: 28,
              fontWeight: 700,
              fontFamily: 'JetBrains Mono, monospace',
              color: theme.colors.text,
              formatter: (v: number) => formatMetricValue(v, widget.format || 'percent', widget.unit),
            },
            data: [{ value: widget.value, name: widget.label || (widget.target !== undefined ? `Target ${widget.target}%` : 'Progress') }],
          },
        ],
      };
    }

    case 'geo_map': {
      const vals = widget.regions.map((r) => r.value);
      const min = vals.length ? Math.min(...vals) : 0;
      const max = vals.length ? Math.max(...vals) : 100;
      const mapName = registeredMapName || (widget.mapScope === 'us' ? 'prism_us' : 'prism_world');
      return {
        animationDuration: 450,
        tooltip: {
          ...baseTooltip,
          trigger: 'item',
          formatter: (params: unknown) => {
            const p = params as { name: string; value?: number };
            const val = Number.isFinite(p.value) ? formatMetricValue(p.value, widget.format, widget.unit) : 'No data';
            return `<strong>${p.name}</strong><br/>${val}`;
          },
        },
        visualMap: {
          min,
          max: max === min ? min + 1 : max,
          left: 8,
          bottom: 4,
          calculable: false,
          itemWidth: 10,
          itemHeight: 80,
          text: ['High', 'Low'],
          textStyle: { color: theme.colors.textMuted, fontSize: 10 },
          inRange: {
            color: theme.isDark
              ? ['#1E293B', '#0369A1', '#38BDF8', '#A78BFA']
              : [hexToRgba(theme.colors.primary, 0.16), hexToRgba(theme.colors.primary, 0.48), theme.colors.primary],
          },
        },
        series: [
          {
            name: widget.title,
            type: 'map',
            map: mapName,
            roam: true,
            layoutCenter: ['52%', '50%'],
            layoutSize: widget.mapScope === 'us' ? '115%' : '120%',
            scaleLimit: { min: 0.9, max: 6 },
            itemStyle: {
              areaColor: theme.colors.mapEmpty,
              borderColor: theme.colors.mapBorder,
              borderWidth: 0.7,
            },
            emphasis: {
              label: { show: false },
              itemStyle: {
                areaColor: theme.colors.accent,
              },
            },
            select: { disabled: true },
            data: widget.regions.map((r) => ({ name: r.name, value: r.value })),
          },
        ],
      };
    }

    default:
      return {};
  }
}
