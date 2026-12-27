import type { TableColumn, ValueFormat, WidgetSpec } from './schema.js';
import { getTremorBlockMeta, resolveTremorBlockId } from './tremorCatalog.js';
import { getOfficialTremorBlock } from './tremorOfficialCatalog.js';
import { formatMetricValue } from './widgetRegistry.js';

export type TremorBlockSpec = Extract<WidgetSpec, { type: 'tremor_block' }>;

export interface ResolvedTremorData {
  previewId: string;
  hasLiveData: boolean;
  effectiveRows: Record<string, unknown>[];
  kpi: {
    formattedValue: string;
    rawValue: number | string;
    delta: number;
    deltaText: string;
    isPositiveDelta: boolean;
    progressPct: number;
    targetText: string;
    sparkline: number[];
    comparisonLabel: string;
  };
  deltaBar: {
    valuePct: number;
    isIncreasePositive: boolean;
    label: string;
    formattedValue: string;
    deltaText: string;
  };
  markerBar: {
    valuePct: number;
    minPct: number;
    maxPct: number;
    label: string;
    badgeText: string;
    formattedValue: string;
  };
  progressCircle: {
    pct: number;
    title: string;
    subtitle: string;
  };
  revenueArea: {
    formattedValue: string;
    deltaText: string;
    isPositiveDelta: boolean;
    series: number[];
  };
  sparkTrio: {
    labels: [string, string, string];
    values: [number[], number[], number[]];
  };
  combo: {
    bars: number[];
    line: number[];
    labels: string[];
    barLabel: string;
    lineLabel: string;
  };
  seriesChart: {
    labels: string[];
    series: Array<{ key: string; label: string; values: number[] }>;
  };
  donut: {
    items: Array<{ label: string; value: number; display: string }>;
    totalLabel: string;
  };
  barList: Array<{ name: string; value: number; displayValue: string }>;
  categoryBar: {
    segments: Array<{ label: string; value: number; rawValue: number; color?: string }>;
    markerPct: number;
    markerLabel: string;
  };
  progressQuota: Array<{
    label: string;
    valuePct: number;
    valueLabel: string;
    tone: 'primary' | 'warning' | 'positive' | 'negative';
  }>;
  gridList: Array<{ title: string; meta: string; status: string; positive: boolean }>;
  table: {
    columns: Array<{
      key: string;
      label: string;
      format?: ValueFormat;
      align?: 'left' | 'right' | 'center';
      badge?: boolean;
    }>;
    rows: Record<string, unknown>[];
    totalRows: number;
  };
  tooltipCard: {
    heading: string;
    entries: Array<{ label: string; value: string; positive?: boolean }>;
  };
  tracker: {
    items: Array<{ key: string; label: string; status: 'operational' | 'degraded' | 'downtime' }>;
    summaryPct: string;
  };
  incidents: Array<{ name: string; metric: string; status: string; ok: boolean }>;
  accounts: Array<{ initials: string; name: string; role: string }>;
  billingMeter: {
    planTitle: string;
    costLabel: string;
    pct: number;
    usageLabel: string;
    meterLabel: string;
  };
}

export function resolvePreviewBlockId(blockId: string | undefined): string {
  if (!blockId) return 'kpi_goal_card';
  if (getTremorBlockMeta(blockId)) return blockId;
  const official = getOfficialTremorBlock(blockId);
  if (official) return official.previewBlockId;
  return resolveTremorBlockId(blockId) ?? 'kpi_goal_card';
}

export function coerceNumericValue(raw: unknown): number | null {
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '-' || trimmed === '—') return null;
  const cleaned = trimmed.replace(/^[+$€£¥]\s*/, '').replace(/%$/, '').replace(/,/g, '');
  if (!/^[+-]?\d+(?:\.\d+)?$/.test(cleaned)) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function humanizeColumnLabel(key: string): string {
  return key
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function inferRowSchema(
  rows: Record<string, unknown>[],
  widget: Partial<TremorBlockSpec>
): {
  labelKey: string;
  numericKeys: string[];
  statusKey?: string;
} {
  if (rows.length === 0) {
    return {
      labelKey: widget.xKey || widget.nameKey || 'label',
      numericKeys: widget.series?.map((s) => s.key) ?? (widget.valueKey ? [widget.valueKey] : ['value']),
    };
  }

  const keys = Array.from(
    rows.slice(0, 20).reduce((set, r) => {
      Object.keys(r).forEach((k) => set.add(k));
      return set;
    }, new Set<string>())
  );

  const numericKeys: string[] = [];
  const stringKeys: string[] = [];

  for (const key of keys) {
    const sample = rows.slice(0, 20).map((r) => r[key]).filter((v) => v !== null && v !== undefined && v !== '');
    if (sample.length === 0) continue;
    const numHits = sample.filter((v) => coerceNumericValue(v) !== null).length;
    if (numHits / sample.length >= 0.7) {
      numericKeys.push(key);
    } else {
      stringKeys.push(key);
    }
  }

  const explicitLabel =
    (widget.xKey && keys.includes(widget.xKey) ? widget.xKey : undefined) ||
    (widget.nameKey && keys.includes(widget.nameKey) ? widget.nameKey : undefined);

  const preferredLabel =
    explicitLabel ||
    stringKeys.find((k) => !/status|state|tier|plan|badge|role|id$/i.test(k)) ||
    stringKeys[0] ||
    keys[0] ||
    'label';

  const explicitSeries = (widget.series ?? [])
    .map((s) => s.key)
    .filter((k) => keys.includes(k));
  const explicitValue = widget.valueKey && keys.includes(widget.valueKey) ? [widget.valueKey] : [];

  const finalNumericKeys =
    explicitSeries.length > 0
      ? explicitSeries
      : explicitValue.length > 0
        ? explicitValue
        : numericKeys.length > 0
          ? numericKeys
          : ['value'];

  const statusKey = stringKeys.find((k) => /status|state|health|tier|severity|role/i.test(k));

  return {
    labelKey: preferredLabel,
    numericKeys: finalNumericKeys,
    statusKey,
  };
}

function inferColumnFormat(key: string, rows: Record<string, unknown>[], fallback?: ValueFormat): ValueFormat | undefined {
  if (fallback) return fallback;
  const lower = key.toLowerCase();
  if (/revenue|mrr|arr|gmv|sales|price|cost|spend|budget|profit|fee|amount|income|expense|salary|arr|noi/.test(lower)) {
    return 'currency';
  }
  if (/rate|pct|percent|margin|churn|conversion|retention|utilization|share|growth|progress|uptime/.test(lower)) {
    return 'percent';
  }
  const hasDollar = rows.slice(0, 10).some((r) => typeof r[key] === 'string' && /[$€£¥]/.test(String(r[key])));
  if (hasDollar) return 'currency';
  const hasPct = rows.slice(0, 10).some((r) => typeof r[key] === 'string' && /%\s*$/.test(String(r[key])));
  if (hasPct) return 'percent';
  const nums = rows.slice(0, 20).map((r) => coerceNumericValue(r[key])).filter((n): n is number => n !== null);
  if (nums.some((n) => Math.abs(n) >= 10_000)) return 'compact';
  if (nums.length > 0 && nums.every((n) => Number.isInteger(n))) return 'integer';
  return 'number';
}

function pickFormatByTitle(title: string | undefined, explicit?: ValueFormat): ValueFormat | undefined {
  if (explicit) return explicit;
  if (!title) return undefined;
  const lower = title.toLowerCase();
  if (/revenue|mrr|arr|gmv|cost|spend|budget|profit|sales|burn|runway|cash|price|income/.test(lower)) return 'currency';
  if (/rate|pct|percent|margin|churn|retention|utilization|share|uptime|nps|attainment|quota/.test(lower)) return 'percent';
  return undefined;
}

function computeSeriesFromRows(
  rows: Record<string, unknown>[],
  labelKey: string,
  numericKeys: string[],
  seriesMeta?: TremorBlockSpec['series']
): { labels: string[]; series: Array<{ key: string; label: string; values: number[] }> } {
  const slice = rows.slice(0, 16);
  const labels = slice.map((r, i) => String(r[labelKey] ?? `#${i + 1}`));
  const activeKeys = numericKeys.slice(0, 4);
  const series = activeKeys.map((key) => {
    const meta = seriesMeta?.find((s) => s.key === key);
    return {
      key,
      label: meta?.label || humanizeColumnLabel(key),
      values: slice.map((r) => coerceNumericValue(r[key]) ?? 0),
    };
  });
  return { labels, series };
}

function aggregateByCategory(
  rows: Record<string, unknown>[],
  labelKey: string,
  valueKey: string
): Array<{ label: string; value: number }> {
  const isRateMetric = /rate|pct|percent|margin|score|uptime|utilization|nps|health/i.test(valueKey);
  const buckets = new Map<string, { sum: number; count: number }>();

  for (const r of rows) {
    const label = String(r[labelKey] ?? '').trim();
    if (!label) continue;
    const val = coerceNumericValue(r[valueKey]);
    const prev = buckets.get(label) || { sum: 0, count: 0 };
    if (val !== null) {
      prev.sum += val;
      prev.count += 1;
    } else {
      prev.count += 1;
    }
    buckets.set(label, prev);
  }

  return Array.from(buckets.entries())
    .map(([label, b]) => ({
      label,
      value: b.count > 0 && b.sum !== 0 ? (isRateMetric ? Math.round((b.sum / b.count) * 100) / 100 : Math.round(b.sum * 100) / 100) : b.count,
    }))
    .sort((a, b) => b.value - a.value);
}

const DEFAULT_TRACKER = Array.from({ length: 30 }, (_, i) => ({
  key: `d_${i}`,
  label: `Dec ${i + 1}`,
  status: i === 18 || i === 24 ? ('degraded' as const) : ('operational' as const),
}));

export function resolveTremorBlockData(
  widget: Partial<TremorBlockSpec> & { blockId?: string; title?: string; subtitle?: string },
  rows: Record<string, unknown>[] = []
): ResolvedTremorData {
  const previewId = resolvePreviewBlockId(widget.blockId);
  const unitSpec =
    getOfficialTremorBlock(widget.blockId)?.unitSpec ??
    getTremorBlockMeta(widget.blockId)?.unitSpec;
  const effectiveRows = widget.inlineData && widget.inlineData.length > 0 ? widget.inlineData : rows;
  const hasExplicitMetric =
    widget.value !== undefined ||
    widget.delta !== undefined ||
    widget.target !== undefined ||
    (widget.sparkline && widget.sparkline.length > 0) ||
    (widget.segments && widget.segments.length > 0);
  const hasLiveData = effectiveRows.length > 0 || Boolean(hasExplicitMetric);

  const schema = inferRowSchema(effectiveRows, widget);
  const primaryNumKey = schema.numericKeys[0] || 'value';
  const secondaryNumKey = schema.numericKeys[1];
  const inferredColFormat =
    effectiveRows.length > 0 ? inferColumnFormat(primaryNumKey, effectiveRows, undefined) : undefined;
  const resolvedFormat =
    widget.format ||
    inferredColFormat ||
    (effectiveRows.length > 0 ? pickFormatByTitle(widget.title) : unitSpec?.valueFormat || pickFormatByTitle(widget.title));
  const resolvedUnit =
    widget.unit !== undefined
      ? widget.unit
      : effectiveRows.length > 0
        ? undefined
        : unitSpec?.unit;

  // Extract primary numeric series from rows
  const rowNumericSeries = effectiveRows
    .map((r) => coerceNumericValue(r[primaryNumKey]))
    .filter((n): n is number => n !== null);

  // Compute KPI value
  let rawKpiValue: number | string = widget.value ?? unitSpec?.sampleDisplay ?? '$4.86M';
  if (widget.value === undefined && rowNumericSeries.length > 0) {
    const isRate =
      resolvedFormat === 'percent' ||
      /rate|pct|percent|margin|avg|score|nps|uptime|utilization|health/i.test(primaryNumKey);
    const total = rowNumericSeries.reduce((a, b) => a + b, 0);
    rawKpiValue = isRate
      ? Math.round((total / rowNumericSeries.length) * 100) / 100
      : Math.round(total * 100) / 100;
  }

  const numericKpiVal = typeof rawKpiValue === 'number' ? rawKpiValue : coerceNumericValue(rawKpiValue);
  const formattedKpiValue =
    typeof rawKpiValue === 'number'
      ? formatMetricValue(rawKpiValue, resolvedFormat, resolvedUnit)
      : hasLiveData
        ? String(rawKpiValue)
        : unitSpec?.sampleDisplay ?? '$4.86M';

  // Compute delta
  let delta = widget.delta ?? 18.4;
  if (widget.delta === undefined && rowNumericSeries.length >= 2) {
    const first = rowNumericSeries[0];
    const last = rowNumericSeries[rowNumericSeries.length - 1];
    if (first !== 0) {
      delta = Math.round(((last - first) / Math.abs(first)) * 1000) / 10;
    } else {
      delta = 0;
    }
  } else if (widget.delta === undefined && !hasLiveData) {
    delta = 18.4;
  } else if (widget.delta === undefined && hasLiveData) {
    delta = 0;
  }

  const deltaText =
    widget.deltaLabel ||
    (hasLiveData || widget.delta !== undefined
      ? `${delta > 0 ? '+' : ''}${delta.toFixed(1)}%`
      : '+18.4%');
  const isPositiveDelta = delta >= 0;

  // Target & Progress
  let progressPct = 97;
  let targetText = widget.subtitle || 'Target $5.0M';
  if (widget.target && numericKpiVal !== null && widget.target > 0) {
    progressPct = Math.max(0, Math.min(100, Math.round((numericKpiVal / widget.target) * 100)));
    targetText = widget.comparisonLabel || `Target ${formatMetricValue(widget.target, resolvedFormat, resolvedUnit)}`;
  } else if (numericKpiVal !== null && resolvedFormat === 'percent' && numericKpiVal >= 0 && numericKpiVal <= 100) {
    progressPct = Math.round(numericKpiVal);
    targetText = widget.comparisonLabel || widget.subtitle || 'Attainment vs 100% benchmark';
  } else if (hasLiveData && numericKpiVal !== null) {
    const maxVal = rowNumericSeries.length > 0 ? Math.max(...rowNumericSeries, 1) : numericKpiVal * 1.15;
    const estTarget = widget.target ?? Math.round((numericKpiVal > maxVal ? numericKpiVal * 1.1 : maxVal * Math.max(1, rowNumericSeries.length * 0.25)) * 100) / 100;
    progressPct = estTarget > 0 ? Math.max(8, Math.min(100, Math.round((numericKpiVal / estTarget) * 100))) : 84;
    targetText = widget.comparisonLabel || `${effectiveRows.length} records · ${humanizeColumnLabel(primaryNumKey)}`;
  }

  const sparkline =
    widget.sparkline && widget.sparkline.length >= 2
      ? widget.sparkline
      : rowNumericSeries.length >= 2
        ? rowNumericSeries.slice(0, 18)
        : [28, 34, 31, 42, 39, 48, 54, 59];

  // Series chart data
  const seriesChart =
    effectiveRows.length > 0
      ? computeSeriesFromRows(effectiveRows, schema.labelKey, schema.numericKeys, widget.series)
      : {
          labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          series: [
            { key: 'core', label: 'Core', values: [294, 306, 318, 331, 342, 356] },
            { key: 'expansion', label: 'Expansion', values: [120, 134, 148, 162, 178, 196] },
          ],
        };

  // Combo bar + line
  const combo =
    effectiveRows.length > 0
      ? {
          bars: seriesChart.series[0]?.values.slice(0, 8) ?? [310, 342, 368, 394, 428, 462],
          line:
            seriesChart.series[1]?.values.slice(0, 8) ??
            (seriesChart.series[0]?.values.slice(0, 8).map((v, i, arr) => {
              const slice = arr.slice(0, i + 1);
              return Math.round(slice.reduce((a, b) => a + b, 0) / slice.length);
            }) || [64, 67, 66, 71, 73, 76]),
          labels: seriesChart.labels.slice(0, 8),
          barLabel: seriesChart.series[0]?.label || 'Primary',
          lineLabel: seriesChart.series[1]?.label || 'Rolling Avg',
        }
      : {
          bars: [310, 342, 368, 394, 428, 462],
          line: [64, 67, 66, 71, 73, 76],
          labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          barLabel: 'Revenue',
          lineLabel: 'Margin %',
        };

  // Category aggregation for Donut, BarList, CategoryBar
  const aggregatedCats =
    effectiveRows.length > 0 ? aggregateByCategory(effectiveRows, schema.labelKey, primaryNumKey) : [];

  const barList =
    aggregatedCats.length > 0
      ? aggregatedCats.slice(0, 6).map((c) => ({
          name: c.label,
          value: Math.max(0, c.value),
          displayValue: formatMetricValue(c.value, resolvedFormat, resolvedUnit),
        }))
      : [
          { name: 'Organic Search', value: 184000, displayValue: '$184K' },
          { name: 'Direct / Brand', value: 142000, displayValue: '$142K' },
          { name: 'Partner Referrals', value: 96000, displayValue: '$96K' },
          { name: 'LinkedIn Ads', value: 68000, displayValue: '$68K' },
        ];

  const donutTotal = aggregatedCats.slice(0, 6).reduce((s, c) => s + Math.max(0, c.value), 0);
  const donut =
    aggregatedCats.length > 0 && donutTotal > 0
      ? {
          items: aggregatedCats.slice(0, 6).map((c) => ({
            label: c.label,
            value: Math.max(0, c.value),
            display: `${Math.round((Math.max(0, c.value) / donutTotal) * 100)}%`,
          })),
          totalLabel: formatMetricValue(donutTotal, resolvedFormat, resolvedUnit),
        }
      : {
          items: [
            { label: 'Organic Search', value: 47, display: '47%' },
            { label: 'Direct', value: 29, display: '29%' },
            { label: 'Referral', value: 16, display: '16%' },
            { label: 'Social', value: 8, display: '8%' },
          ],
          totalLabel: '300K',
        };

  const rawSegments: Array<{ label: string; value: number; color?: string }> =
    widget.segments && widget.segments.length > 0
      ? widget.segments
      : aggregatedCats.length > 0
        ? aggregatedCats.slice(0, 5)
        : [
            { label: 'Compute', value: 52 },
            { label: 'Database', value: 25 },
            { label: 'Storage', value: 13 },
            { label: 'Network', value: 10 },
          ];
  const segTotal = rawSegments.reduce((s, seg) => s + Math.max(0, seg.value), 0) || 1;
  const categoryBar = {
    segments: rawSegments.map((s) => ({
      label: s.label,
      rawValue: s.value,
      value: Math.round((Math.max(0, s.value) / segTotal) * 100),
      color: s.color,
    })),
    markerPct: widget.target !== undefined ? Math.max(0, Math.min(100, widget.target)) : 75,
    markerLabel: widget.target !== undefined ? `Target: ${widget.target}%` : 'Target: 75%',
  };

  // Progress bar quota stack
  const progressQuota =
    effectiveRows.length > 0
      ? effectiveRows.slice(0, 4).map((r, idx) => {
          const val = coerceNumericValue(r[primaryNumKey]) ?? 0;
          const maxRef = Math.max(...rowNumericSeries, 100);
          const pct =
            resolvedFormat === 'percent' && val >= 0 && val <= 100
              ? Math.round(val)
              : Math.max(5, Math.min(100, Math.round((val / (maxRef || 1)) * 100)));
          const tone: 'primary' | 'warning' | 'positive' | 'negative' =
            pct >= 85 ? 'warning' : idx === 0 ? 'primary' : 'positive';
          return {
            label: String(r[schema.labelKey] ?? `Item ${idx + 1}`),
            valuePct: pct,
            valueLabel: formatMetricValue(val, resolvedFormat, resolvedUnit),
            tone,
          };
        })
      : [
          { label: 'CPU Usage', valuePct: 64, valueLabel: '64%', tone: 'primary' as const },
          { label: 'Memory Pool', valuePct: 82, valueLabel: '82%', tone: 'warning' as const },
          { label: 'NVMe Storage', valuePct: 41, valueLabel: '41%', tone: 'positive' as const },
        ];

  // Grid list workspaces
  const gridList =
    effectiveRows.length > 0
      ? effectiveRows.slice(0, 6).map((r, idx) => {
          const title = String(r[schema.labelKey] ?? `Record ${idx + 1}`);
          const numVal = coerceNumericValue(r[primaryNumKey]);
          const metaParts: string[] = [];
          const secondStrKey = Object.keys(r).find(
            (k) => k !== schema.labelKey && k !== schema.statusKey && typeof r[k] === 'string'
          );
          if (secondStrKey) metaParts.push(String(r[secondStrKey]));
          if (numVal !== null) metaParts.push(formatMetricValue(numVal, resolvedFormat, resolvedUnit));
          const rawStatus = schema.statusKey ? String(r[schema.statusKey] ?? '') : '';
          const status = rawStatus || (numVal !== null && numVal >= 0 ? 'Active' : 'Tracked');
          const isPositive = !/risk|critical|down|fail|degraded|offline|pending|churn/i.test(status);
          return {
            title,
            meta: metaParts.join(' · ') || `${humanizeColumnLabel(primaryNumKey)}`,
            status,
            positive: isPositive,
          };
        })
      : [
          { title: 'Northstar', meta: 'us-east · 142', status: 'Active', positive: true },
          { title: 'Helios', meta: 'eu-west · 88', status: 'Active', positive: true },
          { title: 'Kestrel', meta: 'ap-south · 54', status: 'Trial', positive: false },
        ];

  // Table
  const inferredColumns: TableColumn[] =
    widget.columns && widget.columns.length > 0
      ? widget.columns
      : effectiveRows.length > 0
        ? Object.keys(effectiveRows[0])
            .slice(0, 5)
            .map((k) => {
              const sampleNum = effectiveRows.slice(0, 10).filter((r) => coerceNumericValue(r[k]) !== null).length;
              const isNum = sampleNum >= Math.ceil(Math.min(effectiveRows.length, 10) * 0.6);
              return {
                key: k,
                label: humanizeColumnLabel(k),
                format: isNum ? inferColumnFormat(k, effectiveRows) : undefined,
                align: isNum ? ('right' as const) : ('left' as const),
                sortable: true,
                badge: k === schema.statusKey || undefined,
              };
            })
        : [
            { key: 'workspace', label: 'Workspace', sortable: true },
            { key: 'amount', label: 'Amount', format: 'currency', align: 'right', sortable: true },
            { key: 'status', label: 'Status', badge: true, sortable: true },
          ];

  const tableRows =
    effectiveRows.length > 0
      ? effectiveRows.slice(0, 8)
      : [
          { workspace: 'Northstar Logistics', amount: '$18,500', status: 'Paid' },
          { workspace: 'Helios Cloud', amount: '$14,200', status: 'Paid' },
          { workspace: 'Kestrel Robotics', amount: '$6,400', status: 'Pending' },
        ];

  // Tooltip card
  const firstRow = effectiveRows[0];
  const tooltipCard =
    firstRow
      ? {
          heading: String(firstRow[schema.labelKey] ?? widget.title ?? 'Latest Snapshot'),
          entries: schema.numericKeys.slice(0, 3).map((k, idx) => {
            const val = coerceNumericValue(firstRow[k]);
            const fmt = inferColumnFormat(k, effectiveRows);
            return {
              label: humanizeColumnLabel(k),
              value: val !== null ? formatMetricValue(val, fmt) : String(firstRow[k] ?? '—'),
              positive: idx > 0,
            };
          }),
        }
      : {
          heading: 'Dec 18, 2026',
          entries: [
            { label: 'MRR', value: '$428,400', positive: false },
            { label: 'Expansion', value: '+$62,100', positive: true },
          ],
        };

  // Tracker & Incident SLA
  const trackerItems =
    effectiveRows.length >= 4
      ? effectiveRows.slice(0, 36).map((r, idx) => {
          const lbl = String(r[schema.labelKey] ?? `Item ${idx + 1}`);
          const rawSt = schema.statusKey ? String(r[schema.statusKey] ?? '').toLowerCase() : '';
          const numVal = coerceNumericValue(r[primaryNumKey]);
          const status: 'operational' | 'degraded' | 'downtime' =
            /down|fail|critical|offline|breach/.test(rawSt)
              ? 'downtime'
              : /degraded|warn|risk|watch|pending|lag/.test(rawSt)
                ? 'degraded'
                : numVal !== null && /uptime|sla|health|avail/.test(primaryNumKey.toLowerCase()) && numVal < 95
                  ? numVal < 80
                    ? 'downtime'
                    : 'degraded'
                  : 'operational';
          return { key: `tr_${idx}`, label: lbl, status };
        })
      : DEFAULT_TRACKER;

  const operationalCount = trackerItems.filter((i) => i.status === 'operational').length;
  const summaryPct =
    effectiveRows.length > 0 && /uptime|sla|avail/i.test(primaryNumKey) && numericKpiVal !== null
      ? formatMetricValue(numericKpiVal, 'percent')
      : `${((operationalCount / Math.max(1, trackerItems.length)) * 100).toFixed(2)}%`;

  const incidents =
    effectiveRows.length > 0
      ? effectiveRows.slice(0, 4).map((r, idx) => {
          const name = String(r[schema.labelKey] ?? `Service ${idx + 1}`);
          const numVal = coerceNumericValue(r[primaryNumKey]);
          const rawStatus = schema.statusKey ? String(r[schema.statusKey] ?? '') : '';
          const ok = !/degraded|risk|warn|critical|offline|fail|pending/i.test(rawStatus);
          return {
            name,
            metric: numVal !== null ? formatMetricValue(numVal, resolvedFormat, resolvedUnit) : '—',
            status: rawStatus || (ok ? 'Operational' : 'Degraded'),
            ok,
          };
        })
      : unitSpec?.kind === 'duration_ms'
        ? [
            { name: 'Payments API', metric: '42 ms', status: 'Operational', ok: true },
            { name: 'Auth Gateway', metric: '68 ms', status: 'Operational', ok: true },
            { name: 'Webhooks Queue', metric: '186 ms', status: 'Degraded', ok: false },
          ]
        : [
            { name: 'Payments API', metric: '99.99%', status: 'Operational', ok: true },
            { name: 'Auth Gateway', metric: '99.98%', status: 'Operational', ok: true },
            { name: 'Webhooks Queue', metric: '99.71%', status: 'Degraded', ok: false },
          ];

  const accounts =
    effectiveRows.length > 0
      ? effectiveRows.slice(0, 4).map((r, idx) => {
          const name = String(r[schema.labelKey] ?? `Member ${idx + 1}`);
          const initials = name
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase() ?? '')
            .join('') || 'U';
          const role = schema.statusKey
            ? String(r[schema.statusKey] ?? 'Member')
            : secondaryNumKey && coerceNumericValue(r[secondaryNumKey]) !== null
              ? formatMetricValue(coerceNumericValue(r[secondaryNumKey])!, inferColumnFormat(secondaryNumKey, effectiveRows))
              : 'Active';
          return { initials, name, role };
        })
      : [
          { initials: 'MP', name: 'Maya Patel', role: 'Admin' },
          { initials: 'LC', name: 'Lucas Chen', role: 'Editor' },
          { initials: 'NR', name: 'Nadia Rossi', role: 'Viewer' },
        ];

  const deltaBarVal =
    widget.delta !== undefined
      ? Math.max(-100, Math.min(100, Math.round(widget.delta * 4)))
      : hasLiveData
        ? Math.max(-100, Math.min(100, Math.round(delta)))
        : 44;

  const markerValPct =
    numericKpiVal !== null && resolvedFormat === 'percent'
      ? Math.max(0, Math.min(100, Math.round(numericKpiVal)))
      : progressPct;

  return {
    previewId,
    hasLiveData,
    effectiveRows,
    kpi: {
      formattedValue: formattedKpiValue,
      rawValue: rawKpiValue,
      delta,
      deltaText,
      isPositiveDelta,
      progressPct,
      targetText,
      sparkline,
      comparisonLabel: widget.comparisonLabel || targetText,
    },
    deltaBar: {
      valuePct: deltaBarVal,
      isIncreasePositive: true,
      label: widget.subtitle || (hasLiveData ? `${humanizeColumnLabel(primaryNumKey)} variance` : 'Net Margin Variance'),
      formattedValue: hasLiveData ? formattedKpiValue : unitSpec?.sampleDisplay ?? '24.8%',
      deltaText: hasLiveData ? deltaText : '+2.8 pts vs plan',
    },
    markerBar: {
      valuePct: hasLiveData ? markerValPct : 68,
      minPct: 55,
      maxPct: 80,
      label: widget.subtitle || (hasLiveData ? `${humanizeColumnLabel(primaryNumKey)} band` : 'Target Range'),
      badgeText: (hasLiveData ? markerValPct : 68) >= 55 ? 'In target band' : 'Below band',
      formattedValue: hasLiveData ? formattedKpiValue : unitSpec?.sampleDisplay ?? '68 pts',
    },
    progressCircle: {
      pct: hasLiveData ? progressPct : 84,
      title: widget.title || 'Annual Quota',
      subtitle: widget.subtitle || targetText || '$4.2M closed of $5.0M target',
    },
    revenueArea: {
      formattedValue: hasLiveData ? formattedKpiValue : unitSpec?.sampleDisplay ?? '$397K',
      deltaText: hasLiveData ? deltaText : '+14.2%',
      isPositiveDelta,
      series: rowNumericSeries.length >= 2 ? rowNumericSeries.slice(0, 18) : [236, 266, 297, 332, 364, 397],
    },
    sparkTrio: {
      labels: [
        seriesChart.series[0]?.label || 'SparkArea',
        seriesChart.series[1]?.label || 'SparkLine',
        seriesChart.series[2]?.label || 'SparkBar',
      ],
      values: [
        seriesChart.series[0]?.values.length ? seriesChart.series[0].values : sparkline,
        seriesChart.series[1]?.values.length ? seriesChart.series[1].values : sparkline,
        seriesChart.series[2]?.values.length ? seriesChart.series[2].values : sparkline,
      ],
    },
    combo,
    seriesChart,
    donut,
    barList,
    categoryBar,
    progressQuota,
    gridList,
    table: {
      columns: inferredColumns,
      rows: tableRows,
      totalRows: effectiveRows.length || 248,
    },
    tooltipCard,
    tracker: {
      items: trackerItems,
      summaryPct,
    },
    incidents,
    accounts,
    billingMeter: {
      planTitle: widget.title || 'Growth Plan · API Quota',
      costLabel: hasLiveData ? formattedKpiValue : '$299/mo',
      pct: hasLiveData ? progressPct : 78,
      usageLabel: hasLiveData ? `${progressPct}%` : '784K / 1M',
      meterLabel: widget.subtitle || (hasLiveData ? humanizeColumnLabel(primaryNumKey) : 'API Events'),
    },
  };
}
