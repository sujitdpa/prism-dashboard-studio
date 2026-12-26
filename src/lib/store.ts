import { DashboardSpecSchema, type DashboardSpec } from '@shared/index.js';

export interface SavedDashboardMeta {
  id: string;
  title: string;
  subtitle: string;
  themeId: DashboardSpec['themeId'];
  tabCount: number;
  widgetCount: number;
  generatedBy: DashboardSpec['generatedBy'];
  updatedAt: string;
}

/**
 * Abstract persistence boundary so Google Sign-In + Firestore cloud sync
 * can replace LocalStorageDashboardStore later without changing studio UI.
 */
export interface DashboardStore {
  list(): SavedDashboardMeta[];
  get(id: string): DashboardSpec | null;
  save(spec: DashboardSpec): void;
  remove(id: string): void;
}

const STORAGE_KEY = 'prism_studio_dashboards_v1';

class LocalStorageDashboardStore implements DashboardStore {
  private readAll(): DashboardSpec[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .map((item) => DashboardSpecSchema.safeParse(item))
        .filter((r) => r.success)
        .map((r) => r.data);
    } catch {
      return [];
    }
  }

  private writeAll(list: DashboardSpec[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 25)));
    } catch {
      // Handle quota limits gracefully by keeping most recent entries
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 5)));
      } catch {
        // Ignore storage failure
      }
    }
  }

  list(): SavedDashboardMeta[] {
    return this.readAll()
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
      .map((d) => ({
        id: d.id,
        title: d.title,
        subtitle: d.subtitle,
        themeId: d.themeId,
        tabCount: d.tabs.length,
        widgetCount: d.tabs.reduce((acc, t) => acc + t.widgets.length, 0),
        generatedBy: d.generatedBy,
        updatedAt: d.updatedAt,
      }));
  }

  get(id: string): DashboardSpec | null {
    return this.readAll().find((d) => d.id === id) ?? null;
  }

  save(spec: DashboardSpec): void {
    const all = this.readAll().filter((d) => d.id !== spec.id);
    all.unshift({ ...spec, updatedAt: new Date().toISOString() });
    this.writeAll(all);
  }

  remove(id: string): void {
    const all = this.readAll().filter((d) => d.id !== id);
    this.writeAll(all);
  }
}

export const dashboardStore: DashboardStore = new LocalStorageDashboardStore();
