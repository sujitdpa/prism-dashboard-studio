import React, { useRef } from 'react';
import { FolderOpen, Trash2, Upload, X } from 'lucide-react';
import { THEMES, type DashboardSpec, type ThemeTokens } from '@shared/index.js';
import type { SavedDashboardMeta } from '@/lib/store.js';
import { parseImportedDashboardJson } from '@/lib/exporters/jsonCsv.js';

interface GalleryModalProps {
  items: SavedDashboardMeta[];
  theme: ThemeTokens;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
  onImport: (spec: DashboardSpec) => void;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  items,
  theme,
  onOpen,
  onDelete,
  onImport,
  onClose,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFile = async (file: File) => {
    try {
      const raw = await file.text();
      const spec = parseImportedDashboardJson(raw);
      onImport(spec);
      onClose();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to import dashboard JSON.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
      <div
        className="w-full max-w-2xl rounded-2xl border p-6"
        style={{
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          color: theme.colors.text,
          boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
        }}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold tracking-tight">Saved Dashboards</h3>
            <p className="text-xs" style={{ color: theme.colors.textMuted }}>
              Stored locally in your browser via a Firestore-ready adapter.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer"
              style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas, color: theme.colors.text }}
            >
              <Upload className="h-3.5 w-3.5" />
              Import JSON
            </button>
            <button type="button" onClick={onClose} className="rounded-lg p-1 hover:opacity-70 cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center"
            style={{ borderColor: theme.colors.borderStrong, color: theme.colors.textMuted }}
          >
            <FolderOpen className="h-8 w-8 opacity-50" />
            <div className="mt-2 text-sm font-medium">No saved dashboards yet</div>
            <div className="mt-0.5 text-xs">Generate one or import a .dashboard.json blueprint.</div>
          </div>
        ) : (
          <div className="max-h-96 space-y-2.5 overflow-y-auto pr-1">
            {items.map((item) => {
              const t = THEMES[item.themeId];
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border p-3.5 transition"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onOpen(item.id);
                      onClose();
                    }}
                    className="flex-1 min-w-0 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: t.colors.primary }}
                      />
                      <span className="truncate text-sm font-semibold" style={{ color: theme.colors.text }}>
                        {item.title}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                        style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.textMuted }}
                      >
                        {item.generatedBy === 'gemini' ? 'Gemini' : 'Demo'}
                      </span>
                    </div>
                    <div className="mt-1 truncate text-xs" style={{ color: theme.colors.textMuted }}>
                      {item.tabCount} tabs · {item.widgetCount} widgets · Updated{' '}
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    className="rounded-lg p-1.5 hover:opacity-80 cursor-pointer"
                    style={{ color: theme.colors.negative }}
                    title="Delete dashboard"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
