import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  formatMetricValue,
  getDefaultWidgetSize,
  getOfficialTremorBlock,
  getVisualBandRank,
  OFFICIAL_TREMOR_BLOCKS,
  OFFICIAL_TREMOR_CATEGORIES,
  resolveTremorBlockData,
  resolveTremorBlockId,
  TREMOR_BLOCK_CATALOG,
  WidgetSpecSchema,
} from '@shared/index.js';

const PUBLIC_TREMOR_DIR = path.resolve(process.cwd(), 'public', 'tremor-blocks');

describe('Official Tremor UI block library (323 templates across 28 categories)', () => {
  it('exposes all 28 official categories and 323 unique templates', () => {
    expect(OFFICIAL_TREMOR_CATEGORIES.length).toBe(28);
    expect(OFFICIAL_TREMOR_BLOCKS.length).toBe(323);

    const uniqueIds = new Set(OFFICIAL_TREMOR_BLOCKS.map((b) => b.id));
    expect(uniqueIds.size).toBe(323);

    const sumCounts = OFFICIAL_TREMOR_CATEGORIES.reduce((acc, c) => acc + c.count, 0);
    expect(sumCounts).toBe(323);

    // Explicitly verify newly included categories that were previously missing
    const categoryIds = new Set(OFFICIAL_TREMOR_CATEGORIES.map((c) => c.id));
    expect(categoryIds.has('feature-sections')).toBe(true);
    expect(categoryIds.has('form-layouts')).toBe(true);
    expect(categoryIds.has('logins')).toBe(true);
  });

  it('ships non-empty verbatim JSX source for every single template plus MIT license', () => {
    const licensePath = path.join(PUBLIC_TREMOR_DIR, 'LICENSE.md');
    expect(fs.existsSync(licensePath)).toBe(true);
    expect(fs.readFileSync(licensePath, 'utf8')).toContain('MIT License');

    for (const cat of OFFICIAL_TREMOR_CATEGORIES) {
      const jsonPath = path.join(PUBLIC_TREMOR_DIR, `${cat.id}.json`);
      expect(fs.existsSync(jsonPath), `Missing JSON chunk for ${cat.id}`).toBe(true);
      const map = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as Record<string, string>;
      const catBlocks = OFFICIAL_TREMOR_BLOCKS.filter((b) => b.categoryId === cat.id);
      expect(Object.keys(map).length).toBe(cat.count);

      for (const block of catBlocks) {
        expect(typeof map[block.id]).toBe('string');
        expect(map[block.id].trim().length, `Empty JSX for ${block.id}`).toBeGreaterThan(20);
        const widget = {
          id: `w_${block.id}`,
          type: 'tremor_block' as const,
          title: block.name,
          subtitle: block.description,
          blockId: block.id,
          category: block.prismCategory,
        };
        expect(WidgetSpecSchema.safeParse(widget).success).toBe(true);
      }
    }
  });

  it('preserves exact official block IDs in resolveTremorBlockId and layoutOrganizer', () => {
    for (const id of ['kpi-card-01', 'area-chart-04', 'login-01', 'form-layout-02', 'feature-section-01']) {
      expect(resolveTremorBlockId(id, 'Custom Title')).toBe(id);
      const meta = getOfficialTremorBlock(id);
      expect(meta).toBeDefined();
      const size = getDefaultWidgetSize({ type: 'tremor_block', blockId: id });
      expect(size.w).toBe(meta?.defaultW);
      expect(size.h).toBe(meta?.defaultH);
    }
    expect(getVisualBandRank({ type: 'tremor_block', blockId: 'kpi-card-01' })).toBe(1);
    expect(getVisualBandRank({ type: 'tremor_block', blockId: 'table-01' })).toBe(5);
  });

  it('gives every block in multi-template categories a unique description and extracted variant metadata', () => {
    const byCategory = new Map<string, typeof OFFICIAL_TREMOR_BLOCKS>();
    for (const block of OFFICIAL_TREMOR_BLOCKS) {
      expect(block.variant).toBeDefined();
      const list = byCategory.get(block.categoryId) ?? [];
      list.push(block);
      byCategory.set(block.categoryId, list);
    }

    for (const [categoryId, blocks] of byCategory) {
      const descriptions = new Set(blocks.map((b) => b.description));
      expect(
        descriptions.size,
        `expected distinct descriptions in ${categoryId}`,
      ).toBe(blocks.length);
    }

    for (const block of OFFICIAL_TREMOR_BLOCKS) {
      expect(block.description).not.toMatch(/\{[^}]+\}/);
      expect(block.variant?.heading ?? '').not.toMatch(/\{[^}]+\}/);
      expect(block.variant?.subtext ?? '').not.toMatch(/\{[^}]+\}/);
      if (block.categoryId === 'badges') {
        expect(block.variant?.items?.length ?? 0).toBeGreaterThan(0);
      }
    }

    expect(getOfficialTremorBlock('kpi-card-01')?.previewBlockId).toBe('kpi_goal_card');
    expect(getOfficialTremorBlock('kpi-card-12')?.previewBlockId).toBe('progress_circle_goal');
    expect(getOfficialTremorBlock('kpi-card-14')?.previewBlockId).toBe('revenue_area_card');
    expect(getOfficialTremorBlock('kpi-card-15')?.previewBlockId).toBe('progress_bar_quota');
    expect(getOfficialTremorBlock('donut-chart-01')?.previewBlockId).toBe('donut_chart_legend');
    expect(getOfficialTremorBlock('donut-chart-02')?.previewBlockId).toBe('progress_circle_goal');
  });

  it('gives every official and core template a unique visual signature and diverse unit formats', () => {
    const byCategory = new Map<string, typeof OFFICIAL_TREMOR_BLOCKS>();
    for (const block of OFFICIAL_TREMOR_BLOCKS) {
      expect(block.unitSpec).toBeDefined();
      expect(block.unitSpec.label.length).toBeGreaterThan(0);
      expect(block.unitSpec.sampleDisplay.length).toBeGreaterThan(0);
      const list = byCategory.get(block.categoryId) ?? [];
      list.push(block);
      byCategory.set(block.categoryId, list);
    }

    for (const [categoryId, blocks] of byCategory) {
      const visualSigs = new Set(
        blocks.map((b) =>
          JSON.stringify({
            p: b.previewBlockId,
            u: b.unitSpec.kind,
            h: b.variant?.heading ?? '',
            s: b.variant?.subtext ?? '',
            t: [...(b.variant?.traits ?? [])].sort(),
            items: (b.variant?.items ?? []).map((i) => [i.label, i.value ?? '']),
          }),
        ),
      );
      expect(
        visualSigs.size,
        `expected 100% unique visual/unit signatures in ${categoryId}`,
      ).toBe(blocks.length);
    }

    expect(new Set(byCategory.get('kpi-cards')?.map((b) => b.unitSpec.kind)).size).toBeGreaterThanOrEqual(10);
    expect(new Set(byCategory.get('chart-tooltips')?.map((b) => b.unitSpec.kind)).size).toBeGreaterThanOrEqual(10);
    expect(new Set(byCategory.get('table-pagination')?.map((b) => b.unitSpec.kind)).size).toBe(8);

    // Core 32 blocks span diverse unit formats and resolve cleanly
    expect(TREMOR_BLOCK_CATALOG.length).toBe(32);
    const coreUnitKinds = new Set(TREMOR_BLOCK_CATALOG.map((b) => b.unitSpec.kind));
    expect(coreUnitKinds.size).toBeGreaterThanOrEqual(11);

    expect(formatMetricValue(142, 'duration', 'ms')).toBe('142 ms');
    expect(formatMetricValue(84200, 'currency', 'EUR')).toBe('€84.2K');
    expect(formatMetricValue(64500, 'currency', 'GBP')).toBe('£64.5K');
    expect(formatMetricValue(99.98, 'percent', 'sla')).toBe('99.98%');
    expect(formatMetricValue(3840, 'integer', 'req/s')).toBe('3,840 req/s');
    expect(formatMetricValue(3.4, 'number', 'x')).toBe('3.4x');

    const eurCard = resolveTremorBlockData({ blockId: 'revenue_area_card' }, []);
    expect(eurCard.revenueArea.formattedValue).toBe('€428.5K');
    const msLine = resolveTremorBlockData({ blockId: 'multi_line_chart' }, []);
    expect(msLine.kpi.formattedValue).toBe('142 ms');
  });
});
