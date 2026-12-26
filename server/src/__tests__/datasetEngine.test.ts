import { describe, expect, it } from 'vitest';
import { parseAndProfileDataset, queryDatasetRows } from '../services/datasetEngine.js';

describe('datasetEngine', () => {
  it('profiles small CSV files in raw mode with inferred types and aggregations', () => {
    const csv = [
      'date,region,revenue,churn_rate,active',
      '2026-01-15,United States,$12000,2.5%,true',
      '2026-02-15,Germany,$15000,1.8%,true',
      '2026-03-15,United States,$18000,2.1%,false',
      '2026-03-20,Canada,$9500,1.2%,true',
    ].join('\n');

    const parsed = parseAndProfileDataset(Buffer.from(csv, 'utf8'), 'saas_metrics.csv');
    expect(parsed.profile.rowCount).toBe(4);
    expect(parsed.profile.columnCount).toBe(5);
    expect(parsed.profile.mode).toBe('raw');

    const typeMap = Object.fromEntries(parsed.profile.columns.map((c) => [c.name, c.inferredType]));
    expect(typeMap.date).toBe('date');
    expect(typeMap.region).toBe('geo');
    expect(typeMap.revenue).toBe('currency');
    expect(typeMap.churn_rate).toBe('percent');
    expect(typeMap.active).toBe('boolean');
    expect(parsed.profile.precomputedAggregations.length).toBeGreaterThanOrEqual(2);
  });

  it('switches to hybrid mode for datasets over 500 rows and samples rows', () => {
    const lines = ['date,category,amount'];
    for (let i = 0; i < 650; i++) {
      const m = String((i % 12) + 1).padStart(2, '0');
      lines.push(`2026-${m}-01,Cat_${i % 5},${(i + 1) * 10}`);
    }
    const parsed = parseAndProfileDataset(Buffer.from(lines.join('\n'), 'utf8'), 'large.csv');
    expect(parsed.profile.rowCount).toBe(650);
    expect(parsed.profile.mode).toBe('hybrid');
    expect(parsed.profile.sampleRows.length).toBeLessThanOrEqual(60);
  });

  it('parses JSON array payloads and runs dynamic filter + groupBy queries', () => {
    const data = JSON.stringify([
      { segment: 'Enterprise', region: 'US', revenue: 100 },
      { segment: 'Enterprise', region: 'EU', revenue: 200 },
      { segment: 'SMB', region: 'US', revenue: 50 },
    ]);
    const parsed = parseAndProfileDataset(Buffer.from(data, 'utf8'), 'deals.json');
    expect(parsed.profile.rowCount).toBe(3);

    const res = queryDatasetRows(parsed.rows, {
      filters: { region: 'US' },
      groupBy: 'segment',
      metric: 'revenue',
      agg: 'sum',
      limit: 10,
    });
    expect(res.totalMatched).toBe(2);
    expect(res.aggregated).toEqual([
      { key: 'Enterprise', value: 100, count: 1 },
      { key: 'SMB', value: 50, count: 1 },
    ]);
  });

  it('rejects unsupported file extensions cleanly', () => {
    expect(() => parseAndProfileDataset(Buffer.from('hello'), 'notes.txt')).toThrow(/unsupported/i);
  });
});
