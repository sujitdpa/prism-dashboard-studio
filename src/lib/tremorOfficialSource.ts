import { getOfficialTremorBlock } from '@shared/index.js';

const categoryCache = new Map<string, Promise<Record<string, string>>>();

/**
 * Lazily fetches and caches the MIT-licensed official Tremor Blocks JSX map
 * for a single category from static `/tremor-blocks/<categoryId>.json`.
 */
export function loadOfficialTremorCategory(categoryId: string): Promise<Record<string, string>> {
  const cached = categoryCache.get(categoryId);
  if (cached) return cached;

  const promise = fetch(`/tremor-blocks/${encodeURIComponent(categoryId)}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load Tremor category "${categoryId}" (${res.status})`);
      return res.json() as Promise<Record<string, string>>;
    })
    .catch((err) => {
      categoryCache.delete(categoryId);
      throw err;
    });

  categoryCache.set(categoryId, promise);
  return promise;
}

/**
 * Fetches the exact verbatim React + Tailwind JSX source for any of the 323 official Tremor block templates.
 */
export async function fetchOfficialTremorSource(blockId: string): Promise<string> {
  const meta = getOfficialTremorBlock(blockId);
  if (!meta) {
    throw new Error(`Unknown official Tremor block ID: ${blockId}`);
  }
  const map = await loadOfficialTremorCategory(meta.categoryId);
  return map[blockId] || '';
}
