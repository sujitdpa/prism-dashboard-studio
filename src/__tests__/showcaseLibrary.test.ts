import { describe, expect, it } from 'vitest';
import {
  buildShowcaseDashboardSpec,
  DashboardSpecSchema,
  getShowcaseTemplateIds,
  OFFICIAL_TREMOR_BLOCK_ID_SET,
  SHOWCASE_DASHBOARDS,
  SHOWCASE_SECTORS,
} from '@shared/index.js';
import { buildReactExportZip } from '@/lib/exporters/reactZip.js';
import { buildVercelDropInTsx } from '@/lib/exporters/vercelBundle.js';

function gridsOverlap(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number }
): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

describe('100 Best Industry Dashboards Showcase & Vercel / React Exporters', () => {
  it('contains exactly 100 unique deeply researched dashboards across 10 industry sectors (10 each)', () => {
    expect(SHOWCASE_SECTORS.length).toBe(10);
    expect(SHOWCASE_DASHBOARDS.length).toBe(100);

    const ids = new Set(SHOWCASE_DASHBOARDS.map((d) => d.id));
    const titles = new Set(SHOWCASE_DASHBOARDS.map((d) => d.title));
    const ranks = new Set(SHOWCASE_DASHBOARDS.map((d) => d.rank));
    expect(ids.size).toBe(100);
    expect(titles.size).toBe(100);
    expect(ranks.size).toBe(100);

    for (const sector of SHOWCASE_SECTORS) {
      const count = SHOWCASE_DASHBOARDS.filter((d) => d.sector === sector).length;
      expect(count, `Sector "${sector}" should have 10 dashboards`).toBe(10);
    }
  });

  it('uses only verified official Tremor block IDs across all 100 curated combinations', () => {
    const distinctBlocksUsed = new Set<string>();

    for (const entry of SHOWCASE_DASHBOARDS) {
      const templateIds = getShowcaseTemplateIds(entry);
      expect(templateIds.length, `Showcase #${entry.rank} should combine multiple Tremor blocks`).toBeGreaterThanOrEqual(8);

      for (const bid of templateIds) {
        expect(
          OFFICIAL_TREMOR_BLOCK_ID_SET.has(bid),
          `Invalid Tremor blockId "${bid}" in showcase #${entry.rank} (${entry.id})`
        ).toBe(true);
        distinctBlocksUsed.add(bid);
      }

      expect(entry.persona.length).toBeGreaterThan(2);
      expect(entry.decisionImpact.length).toBeGreaterThan(15);
      expect(entry.unitTags.length).toBeGreaterThanOrEqual(2);
    }

    // Should exercise broad diversity across official Tremor categories
    expect(distinctBlocksUsed.size).toBeGreaterThanOrEqual(75);
  });

  it('builds schema-valid, non-overlapping multi-tab DashboardSpec instances for every single one of the 100 dashboards', () => {
    for (const entry of SHOWCASE_DASHBOARDS) {
      const spec = buildShowcaseDashboardSpec(entry);
      const parsed = DashboardSpecSchema.safeParse(spec);
      expect(parsed.success, `Schema validation failed for ${entry.id}: ${parsed.success ? '' : parsed.error.message}`).toBe(true);

      expect(spec.tabs.length).toBe(2);
      expect(spec.datasets.records.length).toBe(5);
      expect(spec.datasets.monthly.length).toBe(8);
      expect(spec.globalFilters.length).toBe(2);

      for (const tab of spec.tabs) {
        for (let i = 0; i < tab.layout.length; i++) {
          const item = tab.layout[i];
          expect(item.x + item.w).toBeLessThanOrEqual(12);
          for (let j = i + 1; j < tab.layout.length; j++) {
            expect(
              gridsOverlap(item, tab.layout[j]),
              `Layout overlap in ${entry.id} tab ${tab.id}: ${item.i} vs ${tab.layout[j].i}`
            ).toBe(false);
          }
        }
      }
    }
  });

  it('exports Vercel-deployable React ZIP and Next.js App Router Drop-In TSX bundles cleanly', async () => {
    const sampleIds = ['saas_arr_ndr_cockpit', 'health_hospital_ed_capacity', 'ai_llm_gateway_latency_cost'];
    for (const id of sampleIds) {
      const spec = buildShowcaseDashboardSpec(id);
      const zip = await buildReactExportZip(spec);
      const files = Object.keys(zip.files);

      expect(files).toContain('vercel.json');
      expect(files).toContain('.gitignore');
      expect(files).toContain('package.json');
      expect(files).toContain('src/components/Dashboard.tsx');
      expect(files).toContain('src/components/widgets/TremorBlockCard.tsx');
      expect(files).toContain('src/components/widgets/ChartCard.tsx');

      const vercelJson = JSON.parse(await zip.file('vercel.json')!.async('string'));
      expect(vercelJson.framework).toBe('vite');
      expect(vercelJson.outputDirectory).toBe('dist');

      const dashboardTsx = await zip.file('src/components/Dashboard.tsx')!.async('string');
      expect(dashboardTsx.startsWith("'use client';")).toBe(true);

      const readme = await zip.file('README.md')!.async('string');
      expect(readme).toContain('npx vercel --prod');

      const dropInTsx = buildVercelDropInTsx(spec);
      expect(dropInTsx.startsWith("'use client';")).toBe(true);
      expect(dropInTsx).toContain('DASHBOARD_SPEC');
      expect(dropInTsx).toContain('export default');
    }
  });
});
