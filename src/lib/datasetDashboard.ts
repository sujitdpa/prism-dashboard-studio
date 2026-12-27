import {
  DashboardSpecSchema,
  organizeDashboardTab,
  type ColumnProfile,
  type DashboardBrief,
  type DashboardSpec,
  type DashboardTab,
  type DatasetProfile,
  type Density,
  type GlobalFilter,
  type GridItem,
  type PrecomputedAggregation,
  type TableColumn,
  type ThemeId,
  type ValueFormat,
  type WidgetSpec,
} from '@shared/index.js';

export const SUPPORTED_UPLOAD_ACCEPT =
  '.json,.xls,.xlsx,.xlsm,.xlsb,.ods,.csv,.tsv,.jsonl,.ndjson,.xml';

export interface InstantDashboardOptions {
  themeId?: ThemeId;
  density?: Density;
}

const KNOWN_US_STATES = new Set([
  'alabama', 'alaska', 'arizona', 'arkansas', 'california', 'colorado', 'connecticut',
  'delaware', 'florida', 'georgia', 'hawaii', 'idaho', 'illinois', 'indiana', 'iowa',
  'kansas', 'kentucky', 'louisiana', 'maine', 'maryland', 'massachusetts', 'michigan',
  'minnesota', 'mississippi', 'missouri', 'montana', 'nebraska', 'nevada', 'new hampshire',
  'new jersey', 'new mexico', 'new york', 'north carolina', 'north dakota', 'ohio',
  'oklahoma', 'oregon', 'pennsylvania', 'rhode island', 'south carolina', 'south dakota',
  'tennessee', 'texas', 'utah', 'vermont', 'virginia', 'washington', 'west virginia',
  'wisconsin', 'wyoming',
]);

const KNOWN_COUNTRIES = new Set([
  'united states', 'united states of america', 'usa', 'us', 'united kingdom', 'uk',
  'canada', 'germany', 'france', 'japan', 'china', 'india', 'australia', 'brazil',
  'mexico', 'spain', 'italy', 'netherlands', 'sweden', 'singapore', 'south korea',
  'nepal', 'norway', 'denmark', 'finland', 'switzerland', 'ireland', 'poland',
  'argentina', 'chile', 'colombia', 'south africa', 'nigeria', 'indonesia', 'vietnam',
  'thailand', 'malaysia', 'philippines', 'new zealand', 'uae', 'united arab emirates',
  'saudi arabia', 'turkey', 'portugal', 'belgium', 'austria', 'czech republic',
]);

function coerceNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value !== 'string') return null;
  const cleaned = value.trim().replace(/^[+$€£¥]\s*/, '').replace(/%$/, '').replace(/,/g, '');
  if (!cleaned || cleaned === '-' || cleaned === '—') return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

function humanizeName(raw: string): string {
  return raw
    .replace(/\.(csv|tsv|json)$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function columnFormat(col: ColumnProfile): ValueFormat {
  if (col.inferredType === 'currency') return 'currency';
  if (col.inferredType === 'percent') return 'percent';
  if (col.inferredType === 'number') {
    const absMax = Math.max(
      Math.abs(typeof col.max === 'number' ? col.max : 0),
      Math.abs(typeof col.min === 'number' ? col.min : 0)
    );
    if (absMax >= 10000) return 'compact';
    if (Number.isInteger(col.median ?? 0) && Number.isInteger(col.min ?? 0) && Number.isInteger(col.max ?? 0)) {
      return 'integer';
    }
    return 'number';
  }
  return 'number';
}

function isNumericCol(col: ColumnProfile): boolean {
  return col.inferredType === 'currency' || col.inferredType === 'number' || col.inferredType === 'percent';
}

function normalizeRecords(
  sampleRows: Record<string, unknown>[],
  columns: ColumnProfile[]
): Record<string, unknown>[] {
  const numericCols = columns.filter(isNumericCol).map((c) => c.name);
  return sampleRows.slice(0, 200).map((row) => {
    const next: Record<string, unknown> = { ...row };
    for (const colName of numericCols) {
      const coerced = coerceNumber(next[colName]);
      if (coerced !== null) next[colName] = coerced;
    }
    return next;
  });
}

function extractSparkline(rows: Record<string, unknown>[], colName: string): number[] | undefined {
  const nums = rows
    .map((r) => coerceNumber(r[colName]))
    .filter((n): n is number => n !== null);
  if (nums.length < 3) return undefined;
  const maxPoints = 18;
  if (nums.length <= maxPoints) return nums.map(round);
  const step = nums.length / maxPoints;
  const sampled: number[] = [];
  for (let i = 0; i < maxPoints; i++) {
    sampled.push(round(nums[Math.min(nums.length - 1, Math.floor(i * step))]));
  }
  return sampled;
}

function normalizeDateBucket(raw: unknown): string {
  const s = String(raw ?? '').trim();
  if (/^\d{4}-\d{2}/.test(s)) return s.slice(0, 7);
  const ts = Date.parse(s);
  if (Number.isFinite(ts)) {
    return new Date(ts).toISOString().slice(0, 7);
  }
  return s || 'Unknown';
}

function computeCategorySeries(
  rows: Record<string, unknown>[],
  groupCol: ColumnProfile,
  metricCol: ColumnProfile | undefined,
  aggregations: PrecomputedAggregation[]
): Array<{ name: string; value: number; count: number }> {
  if (metricCol) {
    const pre = aggregations.find(
      (a) => a.groupBy === groupCol.name && a.metric === metricCol.name && a.rows.length > 0
    );
    if (pre) {
      return pre.rows.slice(0, 12).map((r) => ({
        name: r.key,
        value: round(r.value),
        count: r.count ?? 0,
      }));
    }

    const buckets = new Map<string, { sum: number; count: number }>();
    for (const row of rows) {
      const key = String(row[groupCol.name] ?? 'Unknown').trim() || 'Unknown';
      const val = coerceNumber(row[metricCol.name]);
      if (val === null) continue;
      const cur = buckets.get(key) || { sum: 0, count: 0 };
      cur.sum += val;
      cur.count += 1;
      buckets.set(key, cur);
    }
    if (buckets.size > 0) {
      const useAvg = metricCol.inferredType === 'percent';
      return Array.from(buckets.entries())
        .map(([name, b]) => ({
          name,
          value: round(useAvg ? b.sum / b.count : b.sum),
          count: b.count,
        }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 12);
    }
  }

  return groupCol.topValues.slice(0, 12).map((tv) => ({
    name: tv.value,
    value: tv.count,
    count: tv.count,
  }));
}

function computeTimeSeries(
  rows: Record<string, unknown>[],
  dateCol: ColumnProfile,
  metricCol: ColumnProfile | undefined,
  aggregations: PrecomputedAggregation[]
): Array<{ period: string; value: number; count: number }> {
  if (metricCol) {
    const pre = aggregations.find(
      (a) => a.id.startsWith('time_') && a.groupBy === dateCol.name && a.metric === metricCol.name && a.rows.length > 1
    );
    if (pre) {
      return pre.rows.map((r) => ({
        period: r.key,
        value: round(r.value),
        count: r.count ?? 0,
      }));
    }
  }

  const buckets = new Map<string, { sum: number; count: number }>();
  for (const row of rows) {
    const rawDate = row[dateCol.name];
    if (rawDate === null || rawDate === undefined || String(rawDate).trim() === '') continue;
    const key = normalizeDateBucket(rawDate);
    const cur = buckets.get(key) || { sum: 0, count: 0 };
    if (metricCol) {
      const v = coerceNumber(row[metricCol.name]);
      if (v !== null) {
        cur.sum += v;
        cur.count += 1;
      }
    } else {
      cur.count += 1;
    }
    buckets.set(key, cur);
  }

  const useAvg = metricCol?.inferredType === 'percent';
  return Array.from(buckets.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-24)
    .map(([period, b]) => ({
      period,
      value: metricCol && b.count > 0 ? round(useAvg ? b.sum / b.count : b.sum) : b.count,
      count: b.count,
    }));
}

function detectGeoScope(geoCol: ColumnProfile): 'us' | 'world' | null {
  const vals = geoCol.topValues.map((v) => v.value.toLowerCase().trim());
  if (vals.length === 0) return null;
  const usHits = vals.filter((v) => KNOWN_US_STATES.has(v)).length;
  const worldHits = vals.filter((v) => KNOWN_COUNTRIES.has(v)).length;
  if (usHits >= 2 && usHits >= worldHits) return 'us';
  if (worldHits >= 2) return 'world';
  return null;
}

function normalizeGeoName(raw: string, scope: 'us' | 'world'): string {
  const lower = raw.toLowerCase().trim();
  if (scope === 'world') {
    if (lower === 'us' || lower === 'usa') return 'United States of America';
    if (lower === 'united states') return 'United States of America';
    if (lower === 'uk') return 'United Kingdom';
  }
  return raw.trim();
}

function layoutGrid(items: Array<{ id: string; w: number; h: number }>): GridItem[] {
  const layout: GridItem[] = [];
  let x = 0;
  let y = 0;
  let rowHeight = 0;

  for (const item of items) {
    const w = Math.min(12, Math.max(2, item.w));
    const h = Math.max(2, item.h);
    if (x + w > 12) {
      x = 0;
      y += rowHeight;
      rowHeight = 0;
    }
    layout.push({ i: item.id, x, y, w, h, minW: 2, minH: 2 });
    x += w;
    rowHeight = Math.max(rowHeight, h);
  }
  return layout;
}

function makeTableColumns(columns: ColumnProfile[]): TableColumn[] {
  return columns.slice(0, 12).map((col) => {
    const isNum = isNumericCol(col);
    const isBadge =
      (col.inferredType === 'category' || col.inferredType === 'boolean') &&
      col.uniqueCount >= 2 &&
      col.uniqueCount <= 8;
    return {
      key: col.name,
      label: humanizeName(col.name),
      format: isNum ? columnFormat(col) : undefined,
      align: isNum ? 'right' : 'left',
      sortable: true,
      badge: isBadge || undefined,
    };
  });
}

function buildInsightsWidget(
  id: string,
  profile: DatasetProfile,
  numericCols: ColumnProfile[],
  categoryCols: ColumnProfile[],
  dateCol: ColumnProfile | undefined
): WidgetSpec {
  const highlights: string[] = [
    `${profile.rowCount.toLocaleString()} total rows across ${profile.columnCount} detected columns (${numericCols.length} numeric, ${categoryCols.length} categorical${dateCol ? ', 1 date' : ''}).`,
  ];

  if (profile.dateRange) {
    highlights.push(
      `Date coverage spans ${profile.dateRange.min} to ${profile.dateRange.max} (${humanizeName(profile.dateRange.column)}).`
    );
  }

  const primaryCat = categoryCols[0];
  if (primaryCat && primaryCat.topValues[0]) {
    const top = primaryCat.topValues[0];
    const pct = profile.rowCount > 0 ? Math.round((top.count / profile.rowCount) * 100) : 0;
    highlights.push(
      `Top ${humanizeName(primaryCat.name)}: "${top.value}" (${top.count.toLocaleString()} rows, ${pct}% share).`
    );
  }

  const primaryNum = numericCols[0];
  if (primaryNum && primaryNum.min !== undefined && primaryNum.max !== undefined) {
    highlights.push(
      `${humanizeName(primaryNum.name)} ranges from ${primaryNum.min.toLocaleString()} to ${primaryNum.max.toLocaleString()}${primaryNum.median !== undefined ? ` (median ${primaryNum.median.toLocaleString()})` : ''}.`
    );
  }

  const nullHeavy = profile.columns.filter((c) => c.nullRate >= 0.1).sort((a, b) => b.nullRate - a.nullRate)[0];
  const recommendedActions: string[] = [
    'Use the global filter bar above to slice records in real time across the table and scatter views.',
    'Click any card’s edit icon or toggle Editing to drag, resize, swap chart types, or copy Tremor JSX.',
    'Click Save to Library to keep this dashboard, or ask Prism Copilot to add custom views and KPIs.',
  ];
  if (nullHeavy) {
    recommendedActions.unshift(
      `Review missing values in "${humanizeName(nullHeavy.name)}" (${Math.round(nullHeavy.nullRate * 100)}% null).`
    );
  }

  return {
    id,
    type: 'insight_card',
    title: 'Dataset Summary & Takeaways',
    subtitle: `Auto-profiled from ${profile.filename}`,
    headline: `${humanizeName(profile.filename)} is ready to explore`,
    summary: `Prism instantly built this interactive workspace directly from your uploaded ${profile.mode === 'raw' ? 'full dataset' : 'profiled dataset'} without requiring a planning step.`,
    tone: nullHeavy && nullHeavy.nullRate >= 0.25 ? 'warning' : 'positive',
    highlights,
    recommendedActions,
  };
}

/**
 * Synthesizes a rich DashboardBrief directly from a profiled raw dataset so Gemini
 * can analyze the columns, distributions, and date range and recommend tailored
 * dashboard sections and widgets without requiring manual brief entry.
 */
export function buildBriefFromDatasetProfile(
  profile: DatasetProfile,
  options: InstantDashboardOptions = {}
): DashboardBrief {
  const numericCols = profile.columns.filter(isNumericCol);
  const categoryCols = profile.columns.filter(
    (c) => (c.inferredType === 'category' || c.inferredType === 'geo') && c.uniqueCount >= 2
  );
  const dateCol = profile.columns.find((c) => c.inferredType === 'date');
  const geoCol = profile.columns.find((c) => c.inferredType === 'geo');

  const colList = profile.columns
    .slice(0, 14)
    .map((c) => `${c.name} (${c.inferredType})`)
    .join(', ');

  const parts = [
    `Uploaded structured dataset "${profile.filename}" containing ${profile.rowCount.toLocaleString()} rows and ${profile.columnCount} columns.`,
    `Detected fields: ${colList}${profile.columns.length > 14 ? `, and ${profile.columns.length - 14} more` : ''}.`,
  ];
  if (profile.dateRange) {
    parts.push(
      `Time coverage spans ${profile.dateRange.min} to ${profile.dateRange.max} on "${profile.dateRange.column}".`
    );
  }
  if (geoCol) {
    parts.push(`Contains geographic column "${geoCol.name}" (${geoCol.uniqueCount} unique locations).`);
  }

  const intentParts = [
    `Analyze the dataset structure and recommend domain-native dashboard sections and widgets anchored strictly to the real columns in "${profile.filename}".`,
  ];
  if (numericCols.length > 0) {
    intentParts.push(`Track key metrics (${numericCols.slice(0, 5).map((c) => c.name).join(', ')}).`);
  }
  if (dateCol) {
    intentParts.push(`Surface trends and pacing over "${dateCol.name}".`);
  }
  if (categoryCols.length > 0) {
    intentParts.push(`Compare segments across ${categoryCols.slice(0, 4).map((c) => c.name).join(', ')}.`);
  }

  return {
    context: parts.join(' ').slice(0, 1950),
    intent: intentParts.join(' ').slice(0, 1950),
    outcome: `Highlight top drivers, anomalies, and actionable decisions directly from ${profile.filename}.`,
    purpose: dateCol ? 'Operational Tracking' : 'Executive Monitoring',
    audience: 'Data Owners & Decision Makers',
    keyMetrics: numericCols.slice(0, 8).map((c) => c.name),
    preferredTheme: options.themeId ?? 'auto',
    density: options.density ?? 'comfortable',
    datasetId: profile.id,
    datasetName: profile.filename,
  };
}

/**
 * Deterministically builds a schema-valid, multi-tab interactive DashboardSpec
 * directly from an uploaded DatasetProfile so the user lands straight in Studio
 * ready to edit, refine with AI, or save to Library.
 */
export function buildDashboardFromDataset(
  profile: DatasetProfile,
  options: InstantDashboardOptions = {}
): DashboardSpec {
  const now = new Date().toISOString();
  const title = humanizeName(profile.filename) || 'Uploaded Dataset';
  const themeId: ThemeId = options.themeId ?? 'minimal_light';
  const density: Density = options.density ?? 'comfortable';

  const records = normalizeRecords(profile.sampleRows, profile.columns);
  const numericCols = profile.columns.filter(isNumericCol);
  const categoryCols = profile.columns.filter(
    (c) => (c.inferredType === 'category' || c.inferredType === 'geo') && c.uniqueCount >= 2 && c.uniqueCount <= 30
  );
  const dateCol = profile.columns.find((c) => c.inferredType === 'date');
  const geoCol = profile.columns.find((c) => c.inferredType === 'geo' && detectGeoScope(c) !== null);

  const primaryNum = numericCols[0];
  const primaryCat = categoryCols[0];

  const subtitleParts = [
    `${profile.rowCount.toLocaleString()} rows`,
    `${profile.columnCount} columns`,
  ];
  if (profile.dateRange) {
    subtitleParts.push(`${profile.dateRange.min} – ${profile.dateRange.max}`);
  }
  const subtitle = subtitleParts.join(' · ');

  // Global filters derived from real dataset columns
  const globalFilters: GlobalFilter[] = [
    {
      id: 'flt_search',
      label: 'Search rows',
      type: 'search',
      field: '__search__',
      datasetKey: 'records',
    },
    ...categoryCols
      .filter((c) => c.uniqueCount <= 25 && c.topValues.length >= 2)
      .slice(0, 3)
      .map((col, idx) => ({
        id: `flt_cat_${idx}`,
        label: humanizeName(col.name),
        type: 'select' as const,
        field: col.name,
        datasetKey: 'records',
        options: col.topValues.slice(0, 20).map((tv) => tv.value),
      })),
  ];

  const tabs: DashboardTab[] = [];

  // 1. Overview Tab
  const overviewWidgets: WidgetSpec[] = [];
  const overviewSizes: Array<{ id: string; w: number; h: number }> = [];

  // Row count KPI
  overviewWidgets.push({
    id: 'ov_kpi_rows',
    type: 'kpi_card',
    title: 'Total Records',
    subtitle: profile.filename,
    value: profile.rowCount,
    format: 'integer',
    deltaDirection: 'neutral',
    goodDirection: 'up',
    comparisonLabel: `${profile.columnCount} columns detected`,
    status: 'neutral',
  });
  overviewSizes.push({ id: 'ov_kpi_rows', w: 3, h: 3 });

  // Top 3 numeric KPIs
  numericCols.slice(0, 3).forEach((col, i) => {
    const id = `ov_kpi_num_${i}`;
    const useAvg = col.inferredType === 'percent';
    const rawVal = useAvg ? (col.mean ?? 0) : (col.sum ?? col.mean ?? 0);
    const labelPrefix = useAvg ? 'Avg' : 'Total';
    const rangeLabel =
      col.min !== undefined && col.max !== undefined
        ? `Range ${col.min.toLocaleString()} – ${col.max.toLocaleString()}`
        : col.median !== undefined
          ? `Median ${col.median.toLocaleString()}`
          : undefined;
    overviewWidgets.push({
      id,
      type: 'kpi_card',
      title: `${labelPrefix} ${humanizeName(col.name)}`,
      subtitle: useAvg ? 'Column average' : 'Sum across dataset',
      value: round(rawVal),
      format: columnFormat(col),
      deltaDirection: 'neutral',
      goodDirection: 'up',
      comparisonLabel: rangeLabel,
      sparkline: extractSparkline(records, col.name),
      status: 'positive',
    });
    overviewSizes.push({ id, w: 3, h: 3 });
  });

  // Pad KPI row cleanly when fewer than 3 numeric columns exist
  if (numericCols.length < 3 && primaryCat) {
    const id = 'ov_kpi_cat';
    overviewWidgets.push({
      id,
      type: 'kpi_card',
      title: `Unique ${humanizeName(primaryCat.name)}`,
      subtitle: primaryCat.topValues[0] ? `Top: ${primaryCat.topValues[0].value}` : 'Distinct values',
      value: primaryCat.uniqueCount,
      format: 'integer',
      deltaDirection: 'neutral',
      goodDirection: 'up',
      comparisonLabel: `${Math.round((1 - primaryCat.nullRate) * 100)}% populated`,
      status: 'neutral',
    });
    overviewSizes.push({ id, w: 3, h: 3 });
  }
  if (numericCols.length < 2 && dateCol && profile.dateRange) {
    const id = 'ov_kpi_date';
    overviewWidgets.push({
      id,
      type: 'kpi_card',
      title: 'Date Coverage',
      subtitle: humanizeName(dateCol.name),
      value: `${profile.dateRange.min}`,
      deltaDirection: 'neutral',
      goodDirection: 'up',
      comparisonLabel: `Through ${profile.dateRange.max}`,
      status: 'neutral',
    });
    overviewSizes.push({ id, w: 3, h: 3 });
  }

  // Primary chart: time series if available, else category bar, else sample numeric chart
  let hasPrimaryTrend = false;
  if (dateCol) {
    const seriesRows = computeTimeSeries(records, dateCol, primaryNum, profile.precomputedAggregations);
    if (seriesRows.length > 1) {
      hasPrimaryTrend = true;
      overviewWidgets.push({
        id: 'ov_primary_trend',
        type: 'area',
        title: primaryNum
          ? `${humanizeName(primaryNum.name)} Over Time`
          : `Record Volume Over Time`,
        subtitle: `Grouped by ${humanizeName(dateCol.name)}`,
        xKey: 'period',
        format: primaryNum ? columnFormat(primaryNum) : 'integer',
        series: [
          {
            key: 'value',
            label: primaryNum ? humanizeName(primaryNum.name) : 'Records',
          },
        ],
        smooth: true,
        inlineData: seriesRows,
      });
      overviewSizes.push({ id: 'ov_primary_trend', w: primaryCat ? 8 : 12, h: 6 });
    }
  }

  if (!hasPrimaryTrend && primaryCat) {
    const catRows = computeCategorySeries(records, primaryCat, primaryNum, profile.precomputedAggregations);
    if (catRows.length > 0) {
      overviewWidgets.push({
        id: 'ov_primary_cat',
        type: 'bar',
        title: primaryNum
          ? `${humanizeName(primaryNum.name)} by ${humanizeName(primaryCat.name)}`
          : `Records by ${humanizeName(primaryCat.name)}`,
        subtitle: `Top ${catRows.length} segments`,
        xKey: 'name',
        format: primaryNum ? columnFormat(primaryNum) : 'integer',
        series: [
          {
            key: 'value',
            label: primaryNum ? humanizeName(primaryNum.name) : 'Count',
          },
        ],
        inlineData: catRows,
      });
      overviewSizes.push({ id: 'ov_primary_cat', w: 8, h: 6 });
    }
  } else if (!hasPrimaryTrend && primaryNum && records.length > 0) {
    const labelCol = profile.columns.find((c) => !isNumericCol(c));
    const chartRows = records.slice(0, 20).map((r, idx) => ({
      label: labelCol ? String(r[labelCol.name] ?? `Row ${idx + 1}`).slice(0, 18) : `Row ${idx + 1}`,
      value: coerceNumber(r[primaryNum.name]) ?? 0,
    }));
    overviewWidgets.push({
      id: 'ov_primary_sample',
      type: 'bar',
      title: `${humanizeName(primaryNum.name)} Snapshot`,
      subtitle: 'First 20 records',
      xKey: 'label',
      format: columnFormat(primaryNum),
      series: [{ key: 'value', label: humanizeName(primaryNum.name) }],
      inlineData: chartRows,
    });
    overviewSizes.push({ id: 'ov_primary_sample', w: 12, h: 6 });
  }

  // Secondary chart on Overview: donut breakdown or summary card
  if (primaryCat) {
    const catRows = computeCategorySeries(records, primaryCat, primaryNum, profile.precomputedAggregations).slice(0, 7);
    if (catRows.length > 1) {
      overviewWidgets.push({
        id: 'ov_donut',
        type: 'donut',
        title: `${humanizeName(primaryCat.name)} Share`,
        subtitle: primaryNum ? `By ${humanizeName(primaryNum.name)}` : 'By record count',
        nameKey: 'name',
        valueKey: 'value',
        centerLabel: primaryNum ? humanizeName(primaryNum.name) : 'Total',
        format: primaryNum ? columnFormat(primaryNum) : 'integer',
        inlineData: catRows,
      });
      overviewSizes.push({ id: 'ov_donut', w: 4, h: 6 });
    }
  }

  overviewWidgets.push(buildInsightsWidget('ov_insights', profile, numericCols, categoryCols, dateCol));
  overviewSizes.push({ id: 'ov_insights', w: 12, h: 5 });

  tabs.push({
    id: 'overview',
    label: 'Overview',
    icon: 'layout-dashboard',
    description: `Instant executive snapshot of ${profile.filename}`,
    widgets: overviewWidgets,
    layout: layoutGrid(overviewSizes),
  });

  // 2. Trends Tab (when date column exists)
  if (dateCol) {
    const trendWidgets: WidgetSpec[] = [];
    const trendSizes: Array<{ id: string; w: number; h: number }> = [];
    const metricsForTrends = numericCols.length > 0 ? numericCols.slice(0, 3) : [undefined];

    metricsForTrends.forEach((metric, idx) => {
      const seriesRows = computeTimeSeries(records, dateCol, metric, profile.precomputedAggregations);
      if (seriesRows.length <= 1) return;
      const id = `tr_chart_${idx}`;
      trendWidgets.push({
        id,
        type: idx === 0 ? 'area' : 'line',
        title: metric
          ? `${humanizeName(metric.name)} Trend`
          : 'Record Count Trend',
        subtitle: `${seriesRows.length} time buckets from ${humanizeName(dateCol.name)}`,
        xKey: 'period',
        format: metric ? columnFormat(metric) : 'integer',
        series: [{ key: 'value', label: metric ? humanizeName(metric.name) : 'Records' }],
        smooth: true,
        inlineData: seriesRows,
      });
      trendSizes.push({ id, w: idx === 0 ? 12 : 6, h: 6 });
    });

    if (trendWidgets.length > 0) {
      tabs.push({
        id: 'trends',
        label: 'Trends',
        icon: 'activity',
        description: `Time-series progression using ${humanizeName(dateCol.name)}`,
        widgets: trendWidgets,
        layout: layoutGrid(trendSizes),
      });
    }
  }

  // 3. Breakdowns Tab (when categorical or geo columns exist)
  if (categoryCols.length > 0) {
    const bdWidgets: WidgetSpec[] = [];
    const bdSizes: Array<{ id: string; w: number; h: number }> = [];

    categoryCols.slice(0, 3).forEach((cat, idx) => {
      const rows = computeCategorySeries(records, cat, primaryNum, profile.precomputedAggregations);
      if (rows.length < 2) return;
      const id = `bd_cat_${idx}`;
      const isHoriz = idx === 0 || rows.length > 6;
      bdWidgets.push({
        id,
        type: isHoriz ? 'horizontal_bar' : 'bar',
        title: primaryNum
          ? `${humanizeName(primaryNum.name)} by ${humanizeName(cat.name)}`
          : `Distribution by ${humanizeName(cat.name)}`,
        subtitle: `${cat.uniqueCount} unique values`,
        xKey: 'name',
        format: primaryNum ? columnFormat(primaryNum) : 'integer',
        series: [{ key: 'value', label: primaryNum ? humanizeName(primaryNum.name) : 'Count' }],
        inlineData: rows,
      });
      bdSizes.push({ id, w: 6, h: 6 });
    });

    if (geoCol) {
      const scope = detectGeoScope(geoCol);
      if (scope) {
        const geoRows = computeCategorySeries(records, geoCol, primaryNum, profile.precomputedAggregations);
        if (geoRows.length > 0) {
          bdWidgets.push({
            id: 'bd_geo_map',
            type: 'geo_map',
            title: `${humanizeName(geoCol.name)} Map`,
            subtitle: primaryNum ? `Mapped by ${humanizeName(primaryNum.name)}` : 'Mapped by record count',
            mapScope: scope,
            mode: 'choropleth',
            format: primaryNum ? columnFormat(primaryNum) : 'integer',
            regions: geoRows.map((r) => ({
              name: normalizeGeoName(r.name, scope),
              value: r.value,
            })),
          });
          bdSizes.push({ id: 'bd_geo_map', w: 12, h: 7 });
        }
      }
    }

    if (bdWidgets.length > 0) {
      tabs.push({
        id: 'breakdowns',
        label: 'Breakdowns',
        icon: geoCol ? 'globe' : 'bar-chart-3',
        description: 'Segment comparisons across categorical and geographic fields',
        widgets: bdWidgets,
        layout: layoutGrid(bdSizes),
      });
    }
  }

  // 4. Correlations Tab (when >= 2 numeric columns exist and we have records)
  if (numericCols.length >= 2 && records.length >= 2) {
    const corrWidgets: WidgetSpec[] = [];
    const corrSizes: Array<{ id: string; w: number; h: number }> = [];
    const labelCol = profile.columns.find((c) => c.inferredType === 'string' || c.inferredType === 'category');

    const xCol = numericCols[0];
    const yCol = numericCols[1];
    corrWidgets.push({
      id: 'corr_scatter_primary',
      type: 'scatter',
      title: `${humanizeName(xCol.name)} vs ${humanizeName(yCol.name)}`,
      subtitle: primaryCat ? `Grouped by ${humanizeName(primaryCat.name)}` : 'Live-filtered sample records',
      datasetKey: 'records',
      xKey: xCol.name,
      yKey: yCol.name,
      xLabel: humanizeName(xCol.name),
      yLabel: humanizeName(yCol.name),
      groupKey: primaryCat?.name,
      labelKey: labelCol?.name,
    });
    corrSizes.push({ id: 'corr_scatter_primary', w: numericCols.length >= 3 ? 6 : 12, h: 7 });

    if (numericCols.length >= 3) {
      const zCol = numericCols[2];
      corrWidgets.push({
        id: 'corr_scatter_secondary',
        type: 'scatter',
        title: `${humanizeName(yCol.name)} vs ${humanizeName(zCol.name)}`,
        subtitle: primaryCat ? `Grouped by ${humanizeName(primaryCat.name)}` : 'Live-filtered sample records',
        datasetKey: 'records',
        xKey: yCol.name,
        yKey: zCol.name,
        xLabel: humanizeName(yCol.name),
        yLabel: humanizeName(zCol.name),
        groupKey: primaryCat?.name,
        labelKey: labelCol?.name,
      });
      corrSizes.push({ id: 'corr_scatter_secondary', w: 6, h: 7 });
    }

    tabs.push({
      id: 'correlations',
      label: 'Correlations',
      icon: 'bar-chart-3',
      description: 'Compare numeric relationships directly across uploaded rows',
      widgets: corrWidgets,
      layout: layoutGrid(corrSizes),
    });
  }

  // 5. Data Explorer Tab (always present)
  const tableColumns = makeTableColumns(profile.columns);
  const tableWidget: WidgetSpec = {
    id: 'data_explorer_table',
    type: 'data_table',
    title: `${title} Records`,
    subtitle:
      profile.rowCount > records.length
        ? `Showing ${records.length.toLocaleString()} sampled rows of ${profile.rowCount.toLocaleString()} total`
        : `${records.length.toLocaleString()} rows · searchable, sortable & CSV-exportable`,
    datasetKey: 'records',
    columns: tableColumns.length > 0 ? tableColumns : [{ key: 'value', label: 'Value', sortable: true }],
    pageSize: 12,
    searchable: true,
    defaultSortKey: primaryNum?.name,
    defaultSortDir: 'desc',
  };

  tabs.push({
    id: 'data',
    label: 'Data Explorer',
    icon: 'table-2',
    description: 'Inspect, search, sort, and export rows from your uploaded file',
    widgets: [tableWidget],
    layout: layoutGrid([{ id: 'data_explorer_table', w: 12, h: 10 }]),
  });

  // Consolidate all relevant widgets into ONE single unified page view
  const sizeByWidgetId = new Map<string, { w: number; h: number }>();
  for (const tab of tabs) {
    for (const item of tab.layout) {
      sizeByWidgetId.set(item.i, { w: item.w, h: item.h });
    }
  }
  const seenTitles = new Set<string>();
  const allWidgets: WidgetSpec[] = [];
  for (const tab of tabs) {
    for (const w of tab.widgets) {
      const key = w.title.trim().toLowerCase();
      if (seenTitles.has(key)) continue;
      seenTitles.add(key);
      allWidgets.push(w);
    }
  }
  // Keep clean reading order: KPIs -> Charts/Maps/Scatter -> Insights -> Data Table
  const rank = (w: WidgetSpec) => {
    if (w.type === 'kpi_card') return 0;
    if (w.type === 'insight_card') return 2;
    if (w.type === 'data_table') return 3;
    return 1;
  };
  allWidgets.sort((a, b) => rank(a) - rank(b));
  const unifiedHints = allWidgets.map((w) => {
    const s = sizeByWidgetId.get(w.id);
    return {
      i: w.id,
      x: 0,
      y: 0,
      w: s?.w ?? 6,
      h: s?.h ?? 5,
    };
  });
  const organized = organizeDashboardTab(allWidgets, unifiedHints);
  const unifiedTab: DashboardTab = {
    id: 'overview',
    label: title,
    icon: 'layout-dashboard',
    description: `${subtitle} · All widgets organized on a single page`,
    widgets: organized.widgets,
    layout: organized.layout,
  };

  const spec: DashboardSpec = {
    schemaVersion: '1.0',
    id: `ds_dash_${profile.id}`,
    createdAt: now,
    updatedAt: now,
    title,
    subtitle,
    themeId,
    density,
    brief: {
      context: `Instant dashboard generated directly from uploaded file ${profile.filename} (${profile.rowCount.toLocaleString()} rows, ${profile.columnCount} columns).`,
      intent: `Explore trends, breakdowns, correlations, and individual records inside ${profile.filename}.`,
      purpose: 'Operational Tracking',
      audience: 'Data Owners & Stakeholders',
      keyMetrics: numericCols.slice(0, 6).map((c) => c.name),
      preferredTheme: themeId,
      density,
      datasetId: profile.id,
      datasetName: profile.filename,
    },
    dataSource: {
      type: 'dataset',
      datasetId: profile.id,
      datasetName: profile.filename,
      rowCount: profile.rowCount,
      mode: profile.mode,
    },
    datasets: {
      records,
    },
    globalFilters,
    tabs: [unifiedTab],
    generatedBy: 'demo',
    model: 'instant-dataset-profiler',
  };

  return DashboardSpecSchema.parse(spec);
}
