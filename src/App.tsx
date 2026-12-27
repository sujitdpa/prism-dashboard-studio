import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Code2,
  Download,
  FolderOpen,
  Globe,
  Layers,
  LayoutDashboard,
  Loader2,
  Lock,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Redo2,
  Save,
  Smartphone,
  Sparkles,
  Table2,
  Tablet,
  Undo2,
  Unlock,
  Upload,
} from 'lucide-react';
import {
  LAYOUT_ARCHETYPES,
  THEME_LIST,
  THEMES,
  themeToCssVars,
  type ChatMessage,
  type DashboardBrief,
  type DashboardPlan,
  type DashboardSpec,
  type DatasetProfile,
  type Density,
  type DomainWidgetPreset,
  type GridItem,
  type ThemeId,
  type WidgetSpec,
  type WidgetType,
} from '@shared/index.js';
import {
  fetchHealth,
  requestDashboardPlan,
  requestGenerateDashboard,
  requestRefineDashboard,
  uploadDataset,
} from '@/lib/api.js';
import {
  buildBriefFromDatasetProfile,
  buildDashboardFromDataset,
  SUPPORTED_UPLOAD_ACCEPT,
} from '@/lib/datasetDashboard.js';
import { tryParsePrismDashboardJson } from '@/lib/exporters/jsonCsv.js';
import { dashboardStore, type SavedDashboardMeta } from '@/lib/store.js';
import type { ActiveFilterValues } from '@/lib/filterEngine.js';
import { BriefView } from '@/components/brief/BriefView.js';
import { PlanReviewView } from '@/components/plan/PlanReviewView.js';
import { DashboardCanvas } from '@/components/studio/DashboardCanvas.js';
import { FilterBar } from '@/components/studio/FilterBar.js';
import { ChatSidebar } from '@/components/studio/ChatSidebar.js';
import { WidgetEditorModal } from '@/components/studio/WidgetEditorModal.js';
import { WidgetLibraryDrawer } from '@/components/studio/WidgetLibraryDrawer.js';
import { TremorBlocksModal } from '@/components/studio/TremorBlocksModal.js';
import { ExportModal } from '@/components/studio/ExportModal.js';
import { GalleryModal } from '@/components/layout/GalleryModal.js';

type AppStage = 'brief' | 'plan' | 'studio';

const DEFAULT_BRIEF: DashboardBrief = {
  context: '',
  intent: '',
  purpose: 'Executive Monitoring',
  audience: 'Leadership & Product Team',
  keyMetrics: [],
  preferredTheme: 'auto',
  density: 'comfortable',
};

function renderTabIcon(name: string) {
  switch (name) {
    case 'activity':
      return <Activity className="h-4 w-4 shrink-0" />;
    case 'globe':
      return <Globe className="h-4 w-4 shrink-0" />;
    case 'table-2':
      return <Table2 className="h-4 w-4 shrink-0" />;
    case 'bar-chart-3':
      return <BarChart3 className="h-4 w-4 shrink-0" />;
    default:
      return <LayoutDashboard className="h-4 w-4 shrink-0" />;
  }
}

export function App() {
  const [stage, setStage] = useState<AppStage>('brief');
  const [mode, setMode] = useState<'live' | 'demo'>('demo');
  const [brief, setBrief] = useState<DashboardBrief>(DEFAULT_BRIEF);
  const [plan, setPlan] = useState<DashboardPlan | null>(null);
  const [planSource, setPlanSource] = useState<'gemini' | 'demo'>('demo');

  const [spec, setSpec] = useState<DashboardSpec | null>(null);
  const [undoStack, setUndoStack] = useState<DashboardSpec[]>([]);
  const [redoStack, setRedoStack] = useState<DashboardSpec[]>([]);
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [filterValues, setFilterValues] = useState<ActiveFilterValues>({});

  const [editing, setEditing] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(true);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [editingWidget, setEditingWidget] = useState<WidgetSpec | null>(null);
  const [showWidgetLibrary, setShowWidgetLibrary] = useState(false);
  const [showTremorBlocks, setShowTremorBlocks] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [savedItems, setSavedItems] = useState<SavedDashboardMeta[]>(() => dashboardStore.list());
  const [savedNotice, setSavedNotice] = useState(false);
  const [instantUploadBanner, setInstantUploadBanner] = useState<{
    kind: 'restored' | 'instant';
    filename: string;
    rowCount?: number;
    columnCount?: number;
    saved: boolean;
  } | null>(null);
  const [uploadedDatasetProfile, setUploadedDatasetProfile] = useState<DatasetProfile | null>(null);
  const [headerUploading, setHeaderUploading] = useState(false);
  const [headerUploadErr, setHeaderUploadErr] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [refining, setRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([
    'Switch to Obsidian Dark and make it compact',
    'Add a conversion funnel to this tab',
    'Add a US regional geo map',
  ]);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const headerFileRef = useRef<HTMLInputElement | null>(null);

  const activeThemeId: ThemeId =
    spec?.themeId || plan?.recommendedTheme || (brief.preferredTheme !== 'auto' ? brief.preferredTheme : 'minimal_light');
  const theme = THEMES[activeThemeId] || THEMES.minimal_light;

  // Apply CSS variables to document root
  useEffect(() => {
    const vars = themeToCssVars(theme);
    const root = document.documentElement;
    for (const [k, v] of Object.entries(vars)) {
      root.style.setProperty(k, v);
    }
  }, [theme]);

  useEffect(() => {
    fetchHealth()
      .then((h) => setMode(h.mode))
      .catch(() => setMode('demo'));
  }, []);

  const refreshSaved = useCallback(() => {
    setSavedItems(dashboardStore.list());
  }, []);

  const pushSpecChange = useCallback(
    (next: DashboardSpec) => {
      if (spec) {
        setUndoStack((prev) => [...prev.slice(-24), spec]);
        setRedoStack([]);
      }
      setSpec(next);
      dashboardStore.save(next);
      setInstantUploadBanner((prev) => (prev ? { ...prev, saved: true } : prev));
      refreshSaved();
    },
    [spec, refreshSaved]
  );

  const handleUndo = useCallback(() => {
    if (undoStack.length === 0 || !spec) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setRedoStack((r) => [...r, spec]);
    setSpec(prev);
    dashboardStore.save(prev);
  }, [undoStack, spec]);

  const handleRedo = useCallback(() => {
    if (redoStack.length === 0 || !spec) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [...u, spec]);
    setSpec(next);
    dashboardStore.save(next);
  }, [redoStack, spec]);

  const handleRestoreDashboard = useCallback((restored: DashboardSpec, filename: string) => {
    setHeaderUploadErr(null);
    setError(null);
    setUploadedDatasetProfile(null);
    setSpec(restored);
    setBrief(restored.brief);
    setUndoStack([]);
    setRedoStack([]);
    setActiveTabId(restored.tabs[0]?.id || '');
    setFilterValues({});
    setEditing(true);
    setInstantUploadBanner({
      kind: 'restored',
      filename,
      saved: false,
    });
    setMessages([
      {
        id: `restore_${Date.now()}`,
        role: 'assistant',
        content: `Restored the exact original Prism dashboard "${restored.title}" from ${filename} (${restored.tabs.length} views, theme: ${restored.themeId}). Edit any card or click Save to Library to keep a copy!`,
        timestamp: new Date().toISOString(),
      },
    ]);
    setStage('studio');
  }, []);

  const handleInstantUploadDashboard = useCallback(
    (profile: DatasetProfile, options?: { themeId?: ThemeId; density?: Density }) => {
      const generated = buildDashboardFromDataset(profile, {
        themeId: options?.themeId ?? (spec?.themeId || 'minimal_light'),
        density: options?.density ?? (spec?.density || 'comfortable'),
      });
      setHeaderUploadErr(null);
      setError(null);
      setSpec(generated);
      setBrief(generated.brief);
      setUndoStack([]);
      setRedoStack([]);
      setActiveTabId(generated.tabs[0]?.id || '');
      setFilterValues({});
      setEditing(true);
      setInstantUploadBanner({
        kind: 'instant',
        filename: profile.filename,
        rowCount: profile.rowCount,
        columnCount: profile.columnCount,
        saved: false,
      });
      setMessages([
        {
          id: `upload_${Date.now()}`,
          role: 'assistant',
          content: `Rendered "${generated.title}" directly from ${profile.filename} (${profile.rowCount.toLocaleString()} rows · ${profile.columnCount} columns) with ${generated.tabs.length} views. Edit any card directly, click Save to Library to keep it, or ask me to refine charts and KPIs!`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setStage('studio');
    },
    [spec?.themeId, spec?.density]
  );

  const handleAnalyzeDataset = useCallback(
    async (profile: DatasetProfile, options?: { themeId?: ThemeId; density?: Density }) => {
      setHeaderUploadErr(null);
      setError(null);
      setUploadedDatasetProfile(profile);
      const autoBrief = buildBriefFromDatasetProfile(profile, options);
      setBrief(autoBrief);
      setLoading(true);
      try {
        const res = await requestDashboardPlan(autoBrief, profile);
        setPlan(res.plan);
        setPlanSource(res.source);
        setStage('plan');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to analyze dataset with Gemini.';
        setError(msg);
        throw err instanceof Error ? err : new Error(msg);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleHeaderFileUpload = async (file: File) => {
    setHeaderUploadErr(null);
    setHeaderUploading(true);
    try {
      if (/\.json$/i.test(file.name)) {
        const text = await file.text();
        const exported = tryParsePrismDashboardJson(text);
        if (exported) {
          handleRestoreDashboard(exported, file.name);
          return;
        }
      }
      const profile = await uploadDataset(file);
      await handleAnalyzeDataset(profile);
    } catch (err) {
      setHeaderUploadErr(err instanceof Error ? err.message : 'Failed to upload file.');
    } finally {
      setHeaderUploading(false);
      if (headerFileRef.current) headerFileRef.current.value = '';
    }
  };

  const handleProposePlan = async (submittedBrief: DashboardBrief) => {
    setBrief(submittedBrief);
    setUploadedDatasetProfile(null);
    setLoading(true);
    setError(null);
    try {
      const res = await requestDashboardPlan(submittedBrief);
      setPlan(res.plan);
      setPlanSource(res.source);
      setStage('plan');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to propose dashboard plan.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!plan) return;
    setLoading(true);
    setError(null);
    try {
      const res = await requestGenerateDashboard(brief, plan, uploadedDatasetProfile);
      let finalDashboard = res.dashboard;
      if (
        uploadedDatasetProfile &&
        uploadedDatasetProfile.sampleRows.length > 0 &&
        (!finalDashboard.datasets.records || finalDashboard.datasets.records.length === 0)
      ) {
        finalDashboard = {
          ...finalDashboard,
          dataSource: {
            type: 'dataset',
            datasetId: uploadedDatasetProfile.id,
            datasetName: uploadedDatasetProfile.filename,
            rowCount: uploadedDatasetProfile.rowCount,
            mode: uploadedDatasetProfile.mode,
          },
          datasets: {
            ...finalDashboard.datasets,
            records: uploadedDatasetProfile.sampleRows.slice(0, 200),
          },
        };
      }
      setSpec(finalDashboard);
      setInstantUploadBanner(null);
      setUndoStack([]);
      setRedoStack([]);
      setActiveTabId(finalDashboard.tabs[0]?.id || '');
      setFilterValues({});
      dashboardStore.save(finalDashboard);
      refreshSaved();
      const engineLabel =
        res.model === 'demo-quota-fallback'
          ? 'Demo Architect (Gemini quota limit reached — auto fallback active)'
          : res.source === 'gemini'
            ? `Gemini (${res.model || 'free fallback'})`
            : 'Demo Architect';
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: `Generated "${finalDashboard.title}" with ${finalDashboard.tabs.length} views using ${engineLabel}. Drag/resize any card or ask me to refine anything!`,
          timestamp: new Date().toISOString(),
        },
      ]);
      setStage('studio');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefine = async (instruction: string) => {
    if (!spec) return;
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: instruction,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setRefining(true);
    try {
      const res = await requestRefineDashboard({
        dashboard: spec,
        instruction,
        activeTabId,
      });
      pushSpecChange(res.dashboard);
      if (res.suggestions.length > 0) setSuggestions(res.suggestions);
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: res.summary,
          changes: res.changes,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          role: 'assistant',
          content: `Could not apply edit: ${err instanceof Error ? err.message : 'Unknown error'}`,
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setRefining(false);
    }
  };

  const activeTab = useMemo(() => {
    if (!spec) return null;
    return spec.tabs.find((t) => t.id === activeTabId) || spec.tabs[0] || null;
  }, [spec, activeTabId]);

  const updateActiveTab = (updater: (tab: NonNullable<typeof activeTab>) => NonNullable<typeof activeTab>) => {
    if (!spec || !activeTab) return;
    pushSpecChange({
      ...spec,
      updatedAt: new Date().toISOString(),
      tabs: spec.tabs.map((t) => (t.id === activeTab.id ? updater(t) : t)),
    });
  };

  const handleLayoutChange = (nextLayout: GridItem[]) => {
    if (!spec || !activeTab) return;
    const unchanged =
      nextLayout.length === activeTab.layout.length &&
      nextLayout.every((n) => {
        const old = activeTab.layout.find((o) => o.i === n.i);
        return old && old.x === n.x && old.y === n.y && old.w === n.w && old.h === n.h;
      });
    if (unchanged) return;
    setSpec({
      ...spec,
      updatedAt: new Date().toISOString(),
      tabs: spec.tabs.map((t) => (t.id === activeTab.id ? { ...t, layout: nextLayout } : t)),
    });
  };

  const handleOpenSaved = (id: string) => {
    const loaded = dashboardStore.get(id);
    if (!loaded) return;
    setSpec(loaded);
    setBrief(loaded.brief);
    setInstantUploadBanner(null);
    setActiveTabId(loaded.tabs[0]?.id || '');
    setFilterValues({});
    setUndoStack([]);
    setRedoStack([]);
    setMessages([
      {
        id: `open_${Date.now()}`,
        role: 'assistant',
        content: `Loaded "${loaded.title}". Ready for edits or AI refinements.`,
        timestamp: new Date().toISOString(),
      },
    ]);
    setStage('studio');
  };

  const handleImportSpec = (imported: DashboardSpec) => {
    dashboardStore.save(imported);
    refreshSaved();
    setSpec(imported);
    setBrief(imported.brief);
    setInstantUploadBanner(null);
    setActiveTabId(imported.tabs[0]?.id || '');
    setFilterValues({});
    setStage('studio');
  };

  const handleManualSave = () => {
    if (!spec) return;
    dashboardStore.save(spec);
    refreshSaved();
    setInstantUploadBanner((prev) => (prev ? { ...prev, saved: true } : prev));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const renderGlobalHeader = () => (
    <header
      className="no-print sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b px-4 backdrop-blur-md"
      style={{
        borderColor: theme.colors.border,
        backgroundColor: `color-mix(in srgb, ${theme.colors.surface} 88%, transparent)`,
      }}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {stage === 'studio' && (
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="rounded-lg p-1.5 hover:opacity-80 cursor-pointer"
            style={{ color: theme.colors.textSecondary }}
            title="Toggle navigation sidebar"
          >
            {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
          </button>
        )}
        <button
          type="button"
          onClick={() => setStage('brief')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg font-bold text-xs"
            style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
          >
            P
          </div>
          <span className="text-sm font-bold tracking-tight hidden sm:inline" style={{ color: theme.colors.text }}>
            Prism Studio
          </span>
        </button>

        {stage === 'studio' && spec && (
          <>
            <span className="opacity-30">/</span>
            <span className="truncate text-sm font-semibold" style={{ color: theme.colors.text }}>
              {spec.title}
            </span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2">
        {stage === 'studio' && spec && (
          <>
            {/* Theme Switcher Pill */}
            <div className="hidden lg:flex items-center gap-1 rounded-xl border p-1" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              {THEME_LIST.map((t) => {
                const active = spec.themeId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => pushSpecChange({ ...spec, themeId: t.id })}
                    className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition cursor-pointer"
                    style={{
                      backgroundColor: active ? theme.colors.surface : 'transparent',
                      color: active ? theme.colors.text : theme.colors.textMuted,
                      boxShadow: active ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                    }}
                    title={t.name}
                  >
                    <span className="h-2.5 w-2.5 rounded-full border border-black/10" style={{ backgroundColor: t.colors.primary }} />
                    <span className="hidden xl:inline">{t.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Responsive Preview */}
            <div className="hidden md:flex items-center rounded-lg border p-0.5" style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.canvas }}>
              {([
                { id: 'desktop', Icon: Monitor },
                { id: 'tablet', Icon: Tablet },
                { id: 'mobile', Icon: Smartphone },
              ] as const).map(({ id, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPreviewMode(id)}
                  className="rounded-md p-1.5 cursor-pointer"
                  style={{
                    backgroundColor: previewMode === id ? theme.colors.surface : 'transparent',
                    color: previewMode === id ? theme.colors.primary : theme.colors.textMuted,
                  }}
                  title={`${id} preview`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
              style={{
                borderColor: editing ? theme.colors.primary : theme.colors.border,
                backgroundColor: editing ? theme.colors.primarySoft : theme.colors.surface,
                color: editing ? theme.colors.primary : theme.colors.textSecondary,
              }}
              title="Toggle drag & resize editing"
            >
              {editing ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{editing ? 'Editing' : 'Locked'}</span>
            </button>

            <div className="hidden sm:flex items-center gap-0.5">
              <button
                type="button"
                disabled={undoStack.length === 0}
                onClick={handleUndo}
                className="rounded-lg p-1.5 disabled:opacity-30 cursor-pointer"
                style={{ color: theme.colors.textSecondary }}
                title="Undo"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={redoStack.length === 0}
                onClick={handleRedo}
                className="rounded-lg p-1.5 disabled:opacity-30 cursor-pointer"
                style={{ color: theme.colors.textSecondary }}
                title="Redo"
              >
                <Redo2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleManualSave}
              className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
              style={{
                borderColor: savedNotice
                  ? theme.colors.positive
                  : instantUploadBanner && !instantUploadBanner.saved
                    ? theme.colors.primary
                    : theme.colors.border,
                backgroundColor:
                  instantUploadBanner && !instantUploadBanner.saved && !savedNotice
                    ? theme.colors.primarySoft
                    : theme.colors.surface,
                color: savedNotice
                  ? theme.colors.positive
                  : instantUploadBanner && !instantUploadBanner.saved
                    ? theme.colors.primary
                    : theme.colors.textSecondary,
              }}
              title="Save dashboard to Library"
            >
              <Save className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {savedNotice
                  ? 'Saved'
                  : instantUploadBanner && !instantUploadBanner.saved
                    ? 'Save to Library'
                    : 'Save'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowExport(true)}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: theme.colors.primary, color: theme.colors.primaryText }}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Export</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!sidebarOpen) {
                  setSidebarOpen(true);
                  setChatOpen(true);
                } else {
                  setChatOpen((v) => !v);
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
              style={{
                borderColor: sidebarOpen && chatOpen ? theme.colors.primary : theme.colors.border,
                backgroundColor: sidebarOpen && chatOpen ? theme.colors.primarySoft : theme.colors.surface,
                color: sidebarOpen && chatOpen ? theme.colors.primary : theme.colors.textSecondary,
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">AI</span>
            </button>
          </>
        )}

        <input
          ref={headerFileRef}
          type="file"
          accept={SUPPORTED_UPLOAD_ACCEPT}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleHeaderFileUpload(f);
          }}
        />
        <button
          type="button"
          disabled={headerUploading}
          onClick={() => headerFileRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer disabled:opacity-60"
          style={{
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface,
            color: theme.colors.textSecondary,
          }}
          title="Restore a Prism dashboard JSON export, or upload XLS / XLSX / CSV / structured data for Gemini recommendations"
        >
          {headerUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{headerUploading ? 'Analyzing…' : 'Upload Data'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            refreshSaved();
            setShowGallery(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
          style={{
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface,
            color: theme.colors.textSecondary,
          }}
          title="Saved dashboards & import"
        >
          <FolderOpen className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Library</span>
          {savedItems.length > 0 && (
            <span
              className="rounded-full px-1.5 py-0.2 text-[10px] font-bold"
              style={{ backgroundColor: theme.colors.surfaceMuted, color: theme.colors.text }}
            >
              {savedItems.length}
            </span>
          )}
        </button>
      </div>
    </header>
  );

  return (
    <div className="flex min-h-screen flex-col theme-transition" style={{ backgroundColor: theme.colors.canvas, color: theme.colors.text }}>
      {renderGlobalHeader()}

      {headerUploadErr && (
        <div
          role="alert"
          className="no-print flex items-center justify-between gap-3 border-b px-4 py-2 text-xs font-medium"
          style={{
            borderColor: theme.colors.negative,
            backgroundColor: theme.colors.negativeSoft,
            color: theme.colors.negative,
          }}
        >
          <span>Data upload failed: {headerUploadErr}</span>
          <button
            type="button"
            onClick={() => setHeaderUploadErr(null)}
            className="underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {stage === 'brief' && (
        <BriefView
          initialBrief={brief}
          onSubmit={handleProposePlan}
          onRestoreDashboard={handleRestoreDashboard}
          onAnalyzeDataset={handleAnalyzeDataset}
          loading={loading}
          error={error}
          mode={mode}
        />
      )}

      {stage === 'plan' && plan && (
        <PlanReviewView
          plan={plan}
          onChange={setPlan}
          onBack={() => setStage('brief')}
          onGenerate={handleGenerate}
          loading={loading}
          error={error}
          source={planSource}
          datasetProfile={uploadedDatasetProfile}
          onRenderInstant={
            uploadedDatasetProfile
              ? () =>
                  handleInstantUploadDashboard(uploadedDatasetProfile, {
                    themeId: plan.recommendedTheme,
                    density: plan.density,
                  })
              : undefined
          }
        />
      )}

      {stage === 'studio' && spec && activeTab && (
        <div className="flex flex-1 min-h-[calc(100vh-3.5rem)] lg:h-[calc(100vh-3.5rem)] overflow-hidden">
          {/* Collapsible Multi-Tab Sidebar + Prism Copilot */}
          {sidebarOpen && (
            <aside
              className={`no-print flex shrink-0 flex-col border-r p-3.5 theme-transition ${
                chatOpen ? 'w-72 lg:w-[304px]' : 'w-56'
              }`}
              style={{
                backgroundColor: theme.colors.sidebar,
                borderColor: theme.colors.border,
                color: theme.colors.sidebarText,
              }}
            >
              <div className="mb-2.5 px-2 shrink-0 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-widest opacity-60">
                    Views ({spec.tabs.length})
                  </div>
                  <div className="mt-0.5 text-xs font-medium opacity-75 truncate">
                    {spec.dataSource.type === 'dataset'
                      ? `Data: ${spec.dataSource.datasetName}`
                      : 'Synthetic AI dataset'}
                  </div>
                </div>
              </div>

              <nav className={`shrink-0 space-y-0.5 ${chatOpen ? 'max-h-[42%] overflow-y-auto pr-0.5' : 'flex-1 overflow-y-auto'}`}>
                {spec.tabs.map((t) => {
                  const active = t.id === activeTab.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTabId(t.id)}
                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition cursor-pointer"
                      style={{
                        backgroundColor: active ? theme.colors.sidebarActive : 'transparent',
                        color: active ? theme.colors.sidebarText : theme.colors.sidebarMuted,
                      }}
                    >
                      {renderTabIcon(t.icon)}
                      <span className="truncate">{t.label}</span>
                      <span className="ml-auto text-[10px] opacity-60">{t.widgets.length}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Prism Copilot placed on the left directly below navigation menus */}
              {chatOpen && (
                <div className="mt-3 flex min-h-0 flex-1 flex-col">
                  <ChatSidebar
                    embedded
                    messages={messages}
                    suggestions={suggestions}
                    loading={refining}
                    canUndo={undoStack.length > 0}
                    theme={theme}
                    activeTabLabel={activeTab.label}
                    onSend={handleRefine}
                    onUndo={handleUndo}
                    onClose={() => setChatOpen(false)}
                  />
                </div>
              )}

              <div className="mt-3 shrink-0 space-y-2 border-t pt-3" style={{ borderColor: `color-mix(in srgb, ${theme.colors.sidebarText} 12%, transparent)` }}>
                <div className="px-1">
                  <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider opacity-60">
                    Theme
                  </label>
                  <select
                    value={spec.themeId}
                    onChange={(e) => pushSpecChange({ ...spec, themeId: e.target.value as ThemeId })}
                    className="w-full rounded-lg border px-2 py-1.5 text-xs outline-none"
                    style={{
                      borderColor: `color-mix(in srgb, ${theme.colors.sidebarText} 18%, transparent)`,
                      backgroundColor: `color-mix(in srgb, ${theme.colors.sidebarText} 8%, transparent)`,
                      color: theme.colors.sidebarText,
                    }}
                  >
                    {THEME_LIST.map((t) => (
                      <option key={t.id} value={t.id} style={{ color: '#0f172a' }}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setStage('brief')}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition hover:opacity-85 cursor-pointer"
                  style={{
                    borderColor: `color-mix(in srgb, ${theme.colors.sidebarText} 18%, transparent)`,
                    color: theme.colors.sidebarText,
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Dashboard
                </button>
              </div>
            </aside>
          )}

          {/* Main Dashboard Workspace */}
          <main className="print-full-width flex-1 overflow-y-auto px-4 py-5 sm:px-6">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold tracking-tight sm:text-2xl" style={{ color: theme.colors.text }}>
                    {activeTab.label}
                  </h1>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                    style={{
                      backgroundColor:
                        spec.generatedBy === 'gemini' || spec.model === 'instant-dataset-profiler'
                          ? theme.colors.primarySoft
                          : theme.colors.surfaceMuted,
                      color:
                        spec.generatedBy === 'gemini' || spec.model === 'instant-dataset-profiler'
                          ? theme.colors.primary
                          : theme.colors.textMuted,
                    }}
                  >
                    {spec.generatedBy === 'gemini'
                      ? 'Gemini Live'
                      : spec.model === 'instant-dataset-profiler'
                        ? 'Instant Data'
                        : 'Demo Mode'}
                  </span>
                  {spec.layoutArchetype && (
                    <span
                      className="rounded-full border px-2 py-0.5 text-[10px] font-medium"
                      style={{
                        borderColor: theme.colors.border,
                        color: theme.colors.textSecondary,
                      }}
                    >
                      {LAYOUT_ARCHETYPES[spec.layoutArchetype].label}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs sm:text-sm" style={{ color: theme.colors.textMuted }}>
                  {activeTab.description || spec.subtitle}
                </p>
              </div>
              <div className="no-print flex items-center gap-2 text-[11px]" style={{ color: theme.colors.textMuted }}>
                <button
                  type="button"
                  onClick={() => setShowTremorBlocks(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.surface,
                    color: theme.colors.textSecondary,
                  }}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Tremor Blocks</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowWidgetLibrary(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition hover:opacity-90 cursor-pointer"
                  style={{
                    borderColor: theme.colors.primary,
                    backgroundColor: theme.colors.primarySoft,
                    color: theme.colors.primary,
                  }}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Add Widget
                </button>
                <span className="hidden sm:inline">Density:</span>
                <select
                  value={spec.density}
                  onChange={(e) => pushSpecChange({ ...spec, density: e.target.value as DashboardSpec['density'] })}
                  className="rounded-lg border px-2 py-1 text-[11px] font-medium outline-none cursor-pointer"
                  style={{ borderColor: theme.colors.border, backgroundColor: theme.colors.surface, color: theme.colors.text }}
                >
                  <option value="compact">Compact</option>
                  <option value="comfortable">Comfortable</option>
                  <option value="spacious">Spacious</option>
                </select>
              </div>
            </div>

            {instantUploadBanner && (
              <div
                className="no-print mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5"
                style={{
                  borderColor: instantUploadBanner.saved ? theme.colors.positive : theme.colors.primary,
                  backgroundColor: instantUploadBanner.saved ? theme.colors.positiveSoft : theme.colors.primarySoft,
                }}
              >
                <div className="flex items-center gap-2.5 text-xs min-w-0">
                  {instantUploadBanner.saved ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: theme.colors.positive }} />
                  ) : (
                    <Upload className="h-4 w-4 shrink-0" style={{ color: theme.colors.primary }} />
                  )}
                  <span className="truncate" style={{ color: theme.colors.text }}>
                    {instantUploadBanner.saved ? (
                      <>
                        Saved <strong>{spec.title}</strong> to your Library. Keep editing anytime.
                      </>
                    ) : instantUploadBanner.kind === 'restored' ? (
                      <>
                        Restored exact original Prism dashboard from <strong>{instantUploadBanner.filename}</strong>.
                      </>
                    ) : (
                      <>
                        Instant dashboard rendered from <strong>{instantUploadBanner.filename}</strong> (
                        {(instantUploadBanner.rowCount ?? 0).toLocaleString()} rows · {instantUploadBanner.columnCount ?? 0} columns).
                      </>
                    )}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.surface,
                      color: theme.colors.text,
                    }}
                  >
                    <Unlock className="h-3.5 w-3.5" />
                    {editing ? 'Edit Mode On' : 'Edit Layout'}
                  </button>
                  {instantUploadBanner.saved ? (
                    <button
                      type="button"
                      onClick={() => {
                        refreshSaved();
                        setShowGallery(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                      style={{
                        borderColor: theme.colors.positive,
                        backgroundColor: theme.colors.surface,
                        color: theme.colors.positive,
                      }}
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      Open Library
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleManualSave}
                      className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      style={{
                        backgroundColor: theme.colors.primary,
                        color: theme.colors.primaryText,
                      }}
                    >
                      <Save className="h-3.5 w-3.5" />
                      Save to Library
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setInstantUploadBanner(null)}
                    className="rounded-lg px-1.5 py-1 text-[11px] font-medium opacity-70 hover:opacity-100 cursor-pointer"
                    style={{ color: theme.colors.textSecondary }}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            <FilterBar
              filters={spec.globalFilters}
              values={filterValues}
              onChange={setFilterValues}
              theme={theme}
            />

            <DashboardCanvas
              spec={spec}
              tab={activeTab}
              theme={theme}
              editing={editing}
              previewMode={previewMode}
              filterValues={filterValues}
              canvasRef={canvasRef}
              onLayoutChange={handleLayoutChange}
              onEditWidget={(w) => setEditingWidget(w)}
              onDuplicateWidget={(id) => {
                updateActiveTab((tab) => {
                  const target = tab.widgets.find((w) => w.id === id);
                  const layoutItem = tab.layout.find((l) => l.i === id);
                  if (!target || !layoutItem) return tab;
                  const newId = `w_dup_${Date.now()}`;
                  const maxY = tab.layout.reduce((a, b) => Math.max(a, b.y + b.h), 0);
                  return {
                    ...tab,
                    widgets: [...tab.widgets, { ...structuredClone(target), id: newId, title: `${target.title} (Copy)` }],
                    layout: [...tab.layout, { ...layoutItem, i: newId, x: 0, y: maxY }],
                  };
                });
              }}
              onDeleteWidget={(id) => {
                if (activeTab.widgets.length <= 1) return;
                updateActiveTab((tab) => ({
                  ...tab,
                  widgets: tab.widgets.filter((w) => w.id !== id),
                  layout: tab.layout.filter((l) => l.i !== id),
                }));
              }}
              onSwapWidgetType={(id, nextType: WidgetType) => {
                updateActiveTab((tab) => ({
                  ...tab,
                  widgets: tab.widgets.map((w) =>
                    w.id === id ? ({ ...w, type: nextType } as WidgetSpec) : w
                  ),
                }));
              }}
            />
          </main>
        </div>
      )}

      {editingWidget && (
        <WidgetEditorModal
          widget={editingWidget}
          theme={theme}
          onClose={() => setEditingWidget(null)}
          onSave={(updated) => {
            updateActiveTab((tab) => ({
              ...tab,
              widgets: tab.widgets.map((w) => (w.id === updated.id ? updated : w)),
            }));
            setEditingWidget(null);
          }}
        />
      )}

      {showWidgetLibrary && spec && activeTab && (
        <WidgetLibraryDrawer
          dashboardTitle={spec.title}
          dashboardContext={spec.brief.context}
          activeTabLabel={activeTab.label}
          theme={theme}
          onClose={() => setShowWidgetLibrary(false)}
          onAddWidget={(preset: DomainWidgetPreset) => {
            updateActiveTab((tab) => {
              const newId = `w_lib_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
              const maxY = tab.layout.reduce((a, b) => Math.max(a, b.y + b.h), 0);
              const cloned = { ...structuredClone(preset.widget), id: newId } as WidgetSpec;
              return {
                ...tab,
                widgets: [...tab.widgets, cloned],
                layout: [
                  ...tab.layout,
                  {
                    i: newId,
                    x: 0,
                    y: maxY,
                    w: Math.min(12, Math.max(2, preset.recommendedSize.w)),
                    h: Math.max(2, preset.recommendedSize.h),
                  },
                ],
              };
            });
          }}
        />
      )}

      {showTremorBlocks && spec && activeTab && (
        <TremorBlocksModal
          theme={theme}
          activeTabLabel={activeTab.label}
          onClose={() => setShowTremorBlocks(false)}
          onAddWidget={(widgetBody, w, h) => {
            updateActiveTab((tab) => {
              const newId = `w_tr_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
              const maxY = tab.layout.reduce((a, b) => Math.max(a, b.y + b.h), 0);
              const created = { ...structuredClone(widgetBody), id: newId } as WidgetSpec;
              return {
                ...tab,
                widgets: [...tab.widgets, created],
                layout: [
                  ...tab.layout,
                  {
                    i: newId,
                    x: 0,
                    y: maxY,
                    w: Math.min(12, Math.max(2, w)),
                    h: Math.max(2, h),
                  },
                ],
              };
            });
          }}
        />
      )}

      {showExport && spec && (
        <ExportModal
          spec={spec}
          theme={theme}
          canvasRef={canvasRef}
          onClose={() => setShowExport(false)}
        />
      )}

      {showGallery && (
        <GalleryModal
          items={savedItems}
          theme={theme}
          onOpen={handleOpenSaved}
          onDelete={(id) => {
            dashboardStore.remove(id);
            refreshSaved();
          }}
          onImport={handleImportSpec}
          onClose={() => setShowGallery(false)}
        />
      )}
    </div>
  );
}
export default App;
