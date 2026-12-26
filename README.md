# Prism Studio — Gemini App Dashboard Generator

An interactive, schema-driven multi-tab dashboard generator powered by Gemini (`@google/genai`). Provide your **context, intent, and purpose** (plus optional CSV/JSON data up to 10 MB), review and edit the proposed multi-tab layout plan, and launch a sleek, customizable analytics studio with drag-and-drop editing, AI chat refinement, curated themes, offline TopoJSON geo maps, and four export pipelines.

## Features

- **3-Step Guided Studio**: Brief (`Context`, `Intent`, `Purpose`, `Audience`, `Metrics`, optional CSV/JSON upload) → Editable Plan Review → Full Interactive Multi-Tab Studio.
- **15 Widget Types**: KPI sparkline cards, Line, Area, Bar, Horizontal Bar, Donut, Pie, Funnel, Scatter/Bubble, Heatmap, Radar, Gauge/Goal, Geo Map (World & US offline TopoJSON), Searchable/Sortable Data Table (`@tanstack/react-table`), and Executive Insight Cards.
- **5 Curated Sleek Themes**: `Minimal Light`, `Obsidian Dark`, `Executive Slate`, `Modern Ocean`, and `Warm Editorial` (auto-selected from intent + instant switcher).
- **Hybrid Server-Side Data Engine**: Uploads up to 10 MB (`.csv`, `.tsv`, `.json`). Small files (≤ 250 KB / ≤ 500 rows) pass full raw rows; larger files run deterministic profiling, precomputed aggregations, stratified sampling, and dynamic filter/group-by queries.
- **Gemini Live + Demo Fallback**: Uses `@google/genai` Interactions API (`gemini-3.6-flash` and `gemini-3.5-flash-lite`) with JSON Schema structured outputs, Zod validation, and auto-repair when `GEMINI_API_KEY` is configured; automatically provides a full-featured Demo Mode when unset.
- **Full Interactive Studio**: Multi-tab collapsible sidebar, global filter bar, `react-grid-layout` drag-and-drop resize/reorder, chart-type swapper, inline widget editor, Undo/Redo, responsive Desktop/Tablet/Mobile preview, and persistent AI Copilot chat sidebar.
- **4 Export Pipelines**:
  1. Re-importable **JSON Blueprint** + formula-injection-safe **CSV Dataset Export**
  2. High-DPI **PNG Snapshot** + print-friendly vector **PDF**
  3. **Standalone Offline HTML** (embedded ECharts, selective World/US TopoJSON, live tabs, filters & theme switcher)
  4. Runnable **React + Tailwind + TypeScript ZIP** project

## Getting Started

```bash
npm install
cp .env.example .env   # Optional: add GEMINI_API_KEY for live Gemini generation
npm run dev            # Frontend on :5173, API proxy on :3001
```

### Production Build & Start

```bash
npm run build
npm start              # Serves both frontend and API on http://127.0.0.1:3001
```

### Tests & Typecheck

```bash
npm run typecheck
npm test
```

## Architecture

- `shared/src/` — Single-source-of-truth Zod schemas, 5 theme palettes, and widget registry.
- `server/src/` — Express API with Helmet, CORS, rate limiting, hybrid CSV/JSON profiler & TTL store, hardened Gemini service (`<untrusted_data>` isolation), and Demo Mode fallback.
- `src/` — React 19 + TypeScript + Vite + Tailwind v4 studio UI, ECharts option builders, offline TopoJSON loader, `localStorage` store adapter (ready for Google Sign-In + Firestore), and all 4 exporters.

## Security Notes

- `GEMINI_API_KEY` is strictly server-side and never exposed to the browser.
- Uploaded datasets stay in an ephemeral in-memory store with a 2-hour TTL.
- CSV exports neutralize spreadsheet formula injection (`=`, `+`, `-`, `@`).
