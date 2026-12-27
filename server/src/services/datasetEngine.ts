import Papa from 'papaparse';
import * as XLSX from '@e965/xlsx';
import crypto from 'node:crypto';
import type {
  ColumnProfile,
  ColumnType,
  DatasetProfile,
  DatasetQueryRequest,
  PrecomputedAggregation,
} from '../../../shared/src/index.js';
import { config } from '../config.js';

export interface ParsedDataset {
  profile: DatasetProfile;
  rows: Record<string, unknown>[];
}

const GEO_NAME_HINTS = /\b(country|nation|state|province|region|territory|iso|location|market|geo)\b/i;
const CURRENCY_NAME_HINTS = /\b(revenue|mrr|arr|gmv|sales|price|cost|spend|budget|profit|fee|ltv|cac|arpu|aov|amount|income|expense|margin_usd)\b/i;
const PERCENT_NAME_HINTS = /\b(rate|pct|percent|percentage|ratio|margin|churn|conversion|retention|utilization|share|score_pct)\b/i;
const DATE_NAME_HINTS = /\b(date|time|month|week|year|quarter|day|created|updated|timestamp|period|cohort)\b/i;

const KNOWN_GEO_VALUES = new Set([
  'united states', 'usa', 'us', 'united kingdom', 'uk', 'canada', 'germany', 'france', 'japan',
  'china', 'india', 'australia', 'brazil', 'mexico', 'spain', 'italy', 'netherlands', 'sweden',
  'singapore', 'south korea', 'california', 'texas', 'new york', 'florida', 'illinois', 'washington',
  'massachusetts', 'colorado', 'georgia', 'north carolina', 'virginia', 'ohio', 'pennsylvania',
]);

function coerceNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value !== 'string') return null;
  const cleaned = value.trim().replace(/^[+$€£¥]\s*/, '').replace(/%$/, '').replace(/,/g, '');
  if (!cleaned || cleaned === '-' || cleaned === '—') return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function isDateLike(value: unknown): boolean {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return true;
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length < 4 || trimmed.length > 32) return false;
  // Exclude plain numbers
  if (/^\d+(\.\d+)?$/.test(trimmed)) return false;
  if (/^\d{4}-\d{2}(-\d{2})?/.test(trimmed) || /^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(trimmed) || /^Q[1-4]\s*\d{4}$/i.test(trimmed) || /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{2,4}$/i.test(trimmed)) {
    return true;
  }
  const parsed = Date.parse(trimmed);
  return Number.isFinite(parsed) && trimmed.includes('-') || (Number.isFinite(parsed) && trimmed.includes('/'));
}

function inferColumnType(name: string, values: unknown[]): ColumnType {
  const nonEmpty = values.filter((v) => v !== null && v !== undefined && String(v).trim() !== '');
  if (nonEmpty.length === 0) return 'string';

  const sample = nonEmpty.slice(0, 200);
  const boolCount = sample.filter((v) => {
    const s = String(v).toLowerCase().trim();
    return s === 'true' || s === 'false' || s === 'yes' || s === 'no' || typeof v === 'boolean';
  }).length;
  if (boolCount / sample.length >= 0.85) return 'boolean';

  const dateCount = sample.filter(isDateLike).length;
  if (dateCount / sample.length >= 0.7 || (DATE_NAME_HINTS.test(name) && dateCount / sample.length >= 0.4)) {
    return 'date';
  }

  const numCount = sample.filter((v) => coerceNumber(v) !== null).length;
  const hasCurrencySymbol = sample.some((v) => typeof v === 'string' && /[$€£¥]/.test(v));
  const hasPercentSymbol = sample.some((v) => typeof v === 'string' && /%\s*$/.test(v.trim()));
  if (numCount / sample.length >= 0.8) {
    if (hasCurrencySymbol || CURRENCY_NAME_HINTS.test(name)) return 'currency';
    if (hasPercentSymbol || PERCENT_NAME_HINTS.test(name)) return 'percent';
    return 'number';
  }

  const geoMatches = sample.filter((v) => KNOWN_GEO_VALUES.has(String(v).toLowerCase().trim())).length;
  if (GEO_NAME_HINTS.test(name) || geoMatches / sample.length >= 0.45) {
    return 'geo';
  }

  const unique = new Set(nonEmpty.map((v) => String(v).trim())).size;
  if (unique <= Math.min(35, Math.max(8, nonEmpty.length * 0.4))) return 'category';

  return 'string';
}

function median(sorted: number[]): number {
  if (sorted.length === 0) return 0;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

function profileColumn(name: string, rows: Record<string, unknown>[]): ColumnProfile {
  const values = rows.map((r) => r[name]);
  const nonEmpty = values.filter((v) => v !== null && v !== undefined && String(v).trim() !== '');
  const nullCount = rows.length - nonEmpty.length;
  const nullRate = rows.length > 0 ? round(nullCount / rows.length) : 0;
  const inferredType = inferColumnType(name, values);

  const freq = new Map<string, number>();
  for (const v of nonEmpty) {
    const key = String(v).trim();
    freq.set(key, (freq.get(key) || 0) + 1);
  }
  const uniqueCount = freq.size;
  const topValues = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([value, count]) => ({ value, count }));
  const sampleValues = Array.from(freq.keys()).slice(0, 6);

  const base: ColumnProfile = {
    name,
    inferredType,
    nullCount,
    nullRate,
    uniqueCount,
    topValues,
    sampleValues,
  };

  if (inferredType === 'number' || inferredType === 'currency' || inferredType === 'percent') {
    const nums = nonEmpty
      .map(coerceNumber)
      .filter((n): n is number => n !== null)
      .sort((a, b) => a - b);
    if (nums.length > 0) {
      const sum = nums.reduce((acc, v) => acc + v, 0);
      base.min = round(nums[0]);
      base.max = round(nums[nums.length - 1]);
      base.mean = round(sum / nums.length);
      base.median = round(median(nums));
      base.sum = round(sum);
    }
  } else if (inferredType === 'date') {
    const dated = nonEmpty
      .map((v) => ({ raw: String(v).trim(), ts: Date.parse(String(v).trim()) }))
      .filter((d) => Number.isFinite(d.ts))
      .sort((a, b) => a.ts - b.ts);
    if (dated.length > 0) {
      base.min = dated[0].raw;
      base.max = dated[dated.length - 1].raw;
    } else {
      const sortedStr = nonEmpty.map((v) => String(v).trim()).sort();
      if (sortedStr.length > 0) {
        base.min = sortedStr[0];
        base.max = sortedStr[sortedStr.length - 1];
      }
    }
  }

  return base;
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

function computeAggregations(
  rows: Record<string, unknown>[],
  columns: ColumnProfile[]
): PrecomputedAggregation[] {
  const numericCols = columns.filter((c) =>
    ['currency', 'number', 'percent'].includes(c.inferredType)
  );
  const categoryCols = columns.filter(
    (c) => (c.inferredType === 'category' || c.inferredType === 'geo') && c.uniqueCount >= 2 && c.uniqueCount <= 30
  );
  const dateCol = columns.find((c) => c.inferredType === 'date');

  const aggregations: PrecomputedAggregation[] = [];

  if (dateCol && numericCols.length > 0) {
    for (const metric of numericCols.slice(0, 2)) {
      const buckets = new Map<string, { sum: number; count: number }>();
      for (const row of rows) {
        const key = normalizeDateBucket(row[dateCol.name]);
        const val = coerceNumber(row[metric.name]);
        if (val === null) continue;
        const curr = buckets.get(key) || { sum: 0, count: 0 };
        curr.sum += val;
        curr.count += 1;
        buckets.set(key, curr);
      }
      const agg = metric.inferredType === 'percent' ? 'avg' : 'sum';
      const aggRows = Array.from(buckets.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .slice(-24)
        .map(([key, b]) => ({
          key,
          value: round(agg === 'avg' ? b.sum / b.count : b.sum),
          count: b.count,
        }));
      if (aggRows.length > 1) {
        aggregations.push({
          id: `time_${dateCol.name}_${metric.name}`,
          label: `${metric.name} by ${dateCol.name}`,
          groupBy: dateCol.name,
          metric: metric.name,
          agg,
          rows: aggRows,
        });
      }
    }
  }

  for (const cat of categoryCols.slice(0, 3)) {
    const metric = numericCols[0];
    if (!metric) break;
    const buckets = new Map<string, { sum: number; count: number }>();
    for (const row of rows) {
      const key = String(row[cat.name] ?? 'Unknown').trim() || 'Unknown';
      const val = coerceNumber(row[metric.name]);
      if (val === null) continue;
      const curr = buckets.get(key) || { sum: 0, count: 0 };
      curr.sum += val;
      curr.count += 1;
      buckets.set(key, curr);
    }
    const agg = metric.inferredType === 'percent' ? 'avg' : 'sum';
    const aggRows = Array.from(buckets.entries())
      .map(([key, b]) => ({
        key,
        value: round(agg === 'avg' ? b.sum / b.count : b.sum),
        count: b.count,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 15);
    if (aggRows.length > 0) {
      aggregations.push({
        id: `cat_${cat.name}_${metric.name}`,
        label: `${metric.name} by ${cat.name}`,
        groupBy: cat.name,
        metric: metric.name,
        agg,
        rows: aggRows,
      });
    }
  }

  return aggregations;
}

function sampleRows(rows: Record<string, unknown>[], mode: 'raw' | 'hybrid'): Record<string, unknown>[] {
  if (mode === 'raw') {
    return rows.slice(0, config.rawModeMaxRows);
  }
  const target = 60;
  if (rows.length <= target) return rows;
  const step = rows.length / target;
  const result: Record<string, unknown>[] = [];
  for (let i = 0; i < target; i++) {
    result.push(rows[Math.min(rows.length - 1, Math.floor(i * step))]);
  }
  return result;
}

const MAX_PARSED_ROWS = 50_000;

function sanitizeRowObject(raw: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!k || k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    if (v instanceof Date && !Number.isNaN(v.getTime())) {
      out[k] = v.toISOString().slice(0, 10);
    } else if (v === undefined) {
      out[k] = null;
    } else {
      out[k] = v;
    }
  }
  return out;
}

function parseSpreadsheetBuffer(buffer: Buffer): Record<string, unknown>[] {
  const wb = XLSX.read(buffer, {
    type: 'buffer',
    cellDates: true,
    raw: false,
    sheetRows: MAX_PARSED_ROWS + 1,
  });
  if (!wb.SheetNames.length) {
    throw new Error('Spreadsheet contains no sheets.');
  }

  let bestRows: Record<string, unknown>[] = [];
  for (const sheetName of wb.SheetNames) {
    const sheet = wb.Sheets[sheetName];
    if (!sheet) continue;
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
      defval: null,
      raw: true,
      blankrows: false,
    });
    if (rows.length > bestRows.length) {
      bestRows = rows;
    }
  }

  if (bestRows.length === 0) {
    throw new Error('Spreadsheet appears to be empty (no data rows detected).');
  }
  return bestRows.slice(0, MAX_PARSED_ROWS).map(sanitizeRowObject);
}

function parseXmlRecords(text: string): Record<string, unknown>[] {
  if (/<!DOCTYPE|<!ENTITY/i.test(text)) {
    throw new Error('XML files with DOCTYPE or ENTITY declarations are not allowed for security reasons.');
  }
  const body = text.replace(/<\?xml[\s\S]*?\?>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  // Find the most common repeated element that contains nested leaf elements
  const tagCounts = new Map<string, string[]>();
  const recordRe = /<([A-Za-z_][\w.-]*)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g;
  let match: RegExpExecArray | null;

  // Step inside outer wrapper if there's a single root element
  let searchSpace = body.trim();
  const rootMatch = /^<([A-Za-z_][\w.-]*)(?:\s[^>]*)?>([\s\S]*)<\/\1>\s*$/.exec(searchSpace);
  if (rootMatch) searchSpace = rootMatch[2];

  while ((match = recordRe.exec(searchSpace)) !== null) {
    const tag = match[1];
    const inner = match[2];
    const list = tagCounts.get(tag) ?? [];
    list.push(inner);
    tagCounts.set(tag, list);
  }

  const bestEntry = Array.from(tagCounts.entries()).sort((a, b) => b[1].length - a[1].length)[0];
  if (!bestEntry || bestEntry[1].length === 0) {
    throw new Error('No structured repeating record elements found in XML file.');
  }

  const leafRe = /<([A-Za-z_][\w.-]*)(?:\s[^>]*)?>([^<]*)<\/\1>/g;
  const rows: Record<string, unknown>[] = [];
  for (const snippet of bestEntry[1].slice(0, MAX_PARSED_ROWS)) {
    const row: Record<string, unknown> = {};
    let lm: RegExpExecArray | null;
    leafRe.lastIndex = 0;
    while ((lm = leafRe.exec(snippet)) !== null) {
      const key = lm[1];
      const val = lm[2].trim();
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
      const num = val !== '' && /^-?\d+(\.\d+)?$/.test(val) ? Number(val) : NaN;
      row[key] = Number.isFinite(num) ? num : val;
    }
    if (Object.keys(row).length > 0) rows.push(row);
  }

  if (rows.length === 0) {
    throw new Error('XML record elements did not contain readable key/value fields.');
  }
  return rows;
}

function parseRawBuffer(buffer: Buffer, filename: string): Record<string, unknown>[] {
  const lower = filename.toLowerCase();

  if (/\.(xls|xlsx|xlsm|xlsb|ods)$/.test(lower)) {
    return parseSpreadsheetBuffer(buffer);
  }

  const text = buffer.toString('utf8').replace(/^\uFEFF/, '');

  if (lower.endsWith('.jsonl') || lower.endsWith('.ndjson')) {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, MAX_PARSED_ROWS);
    if (lines.length === 0) {
      throw new Error('JSONL/NDJSON file appears to be empty.');
    }
    return lines.map((line, i) => {
      try {
        const item = JSON.parse(line);
        return typeof item === 'object' && item !== null && !Array.isArray(item)
          ? sanitizeRowObject(item as Record<string, unknown>)
          : { value: item };
      } catch {
        throw new Error(`Invalid JSON on line ${i + 1} of ${filename}.`);
      }
    });
  }

  if (lower.endsWith('.json')) {
    const parsed = JSON.parse(text);
    let list: unknown[];
    if (Array.isArray(parsed)) {
      list = parsed;
    } else if (parsed && typeof parsed === 'object') {
      const obj = parsed as Record<string, unknown>;
      const known =
        (Array.isArray(obj.data) && obj.data) ||
        (Array.isArray(obj.rows) && obj.rows) ||
        (Array.isArray(obj.records) && obj.records) ||
        (Array.isArray(obj.items) && obj.items) ||
        (Array.isArray(obj.results) && obj.results);
      if (known) {
        list = known;
      } else {
        const firstArray = Object.values(obj).find(
          (v): v is unknown[] =>
            Array.isArray(v) && v.length > 0 && typeof v[0] === 'object' && v[0] !== null
        );
        list = firstArray ?? [parsed];
      }
    } else {
      list = [parsed];
    }

    if (!Array.isArray(list) || list.length === 0) {
      throw new Error('JSON file must contain an array of objects or a { data: [...] } payload.');
    }
    return list.slice(0, MAX_PARSED_ROWS).map((item) =>
      typeof item === 'object' && item !== null && !Array.isArray(item)
        ? sanitizeRowObject(item as Record<string, unknown>)
        : { value: item }
    );
  }

  if (lower.endsWith('.xml')) {
    return parseXmlRecords(text);
  }

  if (lower.endsWith('.csv') || lower.endsWith('.tsv')) {
    const result = Papa.parse<Record<string, unknown>>(text, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: 'greedy',
    });
    if (result.errors.length > 0 && result.data.length === 0) {
      throw new Error(`Unable to parse CSV: ${result.errors[0].message}`);
    }
    if (result.data.length === 0) {
      throw new Error('CSV file appears to be empty.');
    }
    return result.data.slice(0, MAX_PARSED_ROWS).map(sanitizeRowObject);
  }

  throw new Error(
    'Unsupported file format. Please upload a .json (Prism export or data), .xls, .xlsx, .ods, .csv, .tsv, .jsonl, .ndjson, or .xml file.'
  );
}

export function parseAndProfileDataset(buffer: Buffer, filename: string): ParsedDataset {
  if (buffer.byteLength === 0) {
    throw new Error('Uploaded file is empty.');
  }
  if (buffer.byteLength > config.maxUploadBytes) {
    throw new Error(`File exceeds maximum size of ${Math.round(config.maxUploadBytes / (1024 * 1024))} MB.`);
  }

  const rows = parseRawBuffer(buffer, filename);
  // Collect union of keys from first 500 rows
  const keySet = new Set<string>();
  for (const row of rows.slice(0, 500)) {
    for (const k of Object.keys(row)) {
      if (k && k.trim()) keySet.add(k);
    }
  }
  const colNames = Array.from(keySet).slice(0, 60);
  if (colNames.length === 0) {
    throw new Error('No columns detected in uploaded file.');
  }

  const columns = colNames.map((name) => profileColumn(name, rows));
  const dateCol = columns.find((c) => c.inferredType === 'date' && c.min && c.max);
  const mode: 'raw' | 'hybrid' =
    buffer.byteLength <= config.rawModeMaxBytes && rows.length <= config.rawModeMaxRows
      ? 'raw'
      : 'hybrid';

  const now = new Date();
  const expires = new Date(now.getTime() + config.datasetTtlMs);
  const id = `ds_${crypto.createHash('sha256').update(filename + now.toISOString() + crypto.randomUUID()).digest('hex').slice(0, 12)}`;

  const profile: DatasetProfile = {
    id,
    filename: filename.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120),
    rowCount: rows.length,
    columnCount: colNames.length,
    sizeBytes: buffer.byteLength,
    mode,
    columns,
    dateRange:
      dateCol && dateCol.min && dateCol.max
        ? { column: dateCol.name, min: String(dateCol.min), max: String(dateCol.max) }
        : undefined,
    sampleRows: sampleRows(rows, mode),
    precomputedAggregations: computeAggregations(rows, columns),
    createdAt: now.toISOString(),
    expiresAt: expires.toISOString(),
  };

  return { profile, rows };
}

export function queryDatasetRows(
  rows: Record<string, unknown>[],
  req: DatasetQueryRequest
): {
  totalMatched: number;
  rows: Record<string, unknown>[];
  aggregated?: Array<{ key: string; value: number; count: number }>;
} {
  const filtered = rows.filter((row) => {
    for (const [field, filterVal] of Object.entries(req.filters)) {
      if (filterVal === undefined || filterVal === null || filterVal === '' || filterVal === 'all') {
        continue;
      }
      const cell = row[field];
      if (typeof filterVal === 'string') {
        if (!String(cell ?? '').toLowerCase().includes(filterVal.toLowerCase())) {
          return false;
        }
      } else if (Array.isArray(filterVal)) {
        if (filterVal.length > 0 && !filterVal.map((s) => s.toLowerCase()).includes(String(cell ?? '').toLowerCase())) {
          return false;
        }
      } else if (typeof filterVal === 'object') {
        const cellTs = Date.parse(String(cell ?? ''));
        if (filterVal.from) {
          const fromTs = Date.parse(filterVal.from);
          if (Number.isFinite(fromTs) && Number.isFinite(cellTs) && cellTs < fromTs) return false;
        }
        if (filterVal.to) {
          const toTs = Date.parse(filterVal.to);
          if (Number.isFinite(toTs) && Number.isFinite(cellTs) && cellTs > toTs) return false;
        }
      }
    }
    return true;
  });

  if (!req.groupBy) {
    return {
      totalMatched: filtered.length,
      rows: filtered.slice(0, req.limit),
    };
  }

  const groups = new Map<string, { sum: number; min: number; max: number; count: number }>();
  for (const row of filtered) {
    const key = String(row[req.groupBy] ?? 'Unknown').trim() || 'Unknown';
    const curr = groups.get(key) || { sum: 0, min: Infinity, max: -Infinity, count: 0 };
    if (req.metric) {
      const val = coerceNumber(row[req.metric]);
      if (val !== null) {
        curr.sum += val;
        curr.min = Math.min(curr.min, val);
        curr.max = Math.max(curr.max, val);
        curr.count += 1;
      }
    } else {
      curr.count += 1;
    }
    groups.set(key, curr);
  }

  const aggregated = Array.from(groups.entries())
    .map(([key, g]) => {
      let value = g.count;
      if (req.metric && g.count > 0) {
        if (req.agg === 'sum') value = g.sum;
        else if (req.agg === 'avg') value = g.sum / g.count;
        else if (req.agg === 'min') value = g.min;
        else if (req.agg === 'max') value = g.max;
      }
      return { key, value: round(value), count: g.count };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, req.limit);

  return {
    totalMatched: filtered.length,
    rows: filtered.slice(0, Math.min(req.limit, 50)),
    aggregated,
  };
}
