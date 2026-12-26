import { config } from '../config.js';
import type { ParsedDataset } from './datasetEngine.js';

class EphemeralDatasetStore {
  private readonly entries = new Map<string, ParsedDataset>();
  private cleanupTimer: NodeJS.Timeout | null = null;

  constructor() {
    this.cleanupTimer = setInterval(() => this.pruneExpired(), 10 * 60 * 1000);
    this.cleanupTimer.unref?.();
  }

  save(dataset: ParsedDataset): void {
    this.pruneExpired();
    if (this.entries.size >= config.maxDatasetsInMemory) {
      const oldestKey = this.entries.keys().next().value;
      if (oldestKey) this.entries.delete(oldestKey);
    }
    this.entries.set(dataset.profile.id, dataset);
  }

  get(id: string): ParsedDataset | undefined {
    const entry = this.entries.get(id);
    if (!entry) return undefined;
    if (Date.parse(entry.profile.expiresAt) <= Date.now()) {
      this.entries.delete(id);
      return undefined;
    }
    return entry;
  }

  delete(id: string): boolean {
    return this.entries.delete(id);
  }

  pruneExpired(): number {
    const now = Date.now();
    let removed = 0;
    for (const [id, entry] of this.entries.entries()) {
      if (Date.parse(entry.profile.expiresAt) <= now) {
        this.entries.delete(id);
        removed += 1;
      }
    }
    return removed;
  }

  stats(): { count: number } {
    this.pruneExpired();
    return { count: this.entries.size };
  }
}

export const datasetStore = new EphemeralDatasetStore();
