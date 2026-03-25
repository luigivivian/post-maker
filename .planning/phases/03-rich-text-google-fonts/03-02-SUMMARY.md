---
phase: 03-rich-text-google-fonts
plan: 02
subsystem: fonts-panel
tags: [google-fonts, font-loading, panel, sidebar, fontface-api]
dependency_graph:
  requires: [03-01-PLAN.md]
  provides: [FontsPanel, useFontLoader, GOOGLE_FONTS, fonts-sidebar-tab]
  affects: [src/components/layout/Sidebar.tsx, src/components/layout/PanelContainer.tsx, src/hooks/useExport.ts]
tech_stack:
  added: [FontFace API via dynamic <link> injection, IntersectionObserver for lazy preview loading]
  patterns: [on-demand font loading, intersection-observer lazy load, localStorage recent fonts]
key_files:
  created:
    - src/constants/fonts.ts
    - src/hooks/useFontLoader.ts
    - src/components/panels/FontsPanel.tsx
  modified:
    - src/components/layout/Sidebar.tsx
    - src/components/layout/PanelContainer.tsx
    - src/hooks/useExport.ts
decisions:
  - "Font loading via dynamic <link> injection (not FontFace constructor) for simplicity and Google Fonts URL compatibility"
  - "Global loadedFonts Set and loadingFonts Map outside React to persist across remounts and deduplicate concurrent loads"
  - "IntersectionObserver on the font list container to lazy-load font previews as user scrolls"
  - "document.fonts.ready awaited in useExport.ts before html-to-image capture to ensure Google Fonts render in exports"
metrics:
  duration: "3 minutes"
  completed_date: "2026-03-25"
  tasks_completed: 2
  files_created: 3
  files_modified: 3
---

# Phase 03 Plan 02: Google Fonts Panel Summary

**One-liner:** Searchable Google Fonts panel with 120 curated fonts, category tabs, recent font tracking, on-demand loading via FontFace API, and export pipeline integration.

## Tasks Completed

| Task | Description | Commit |
|------|-------------|--------|
| 1 | Font data file, useFontLoader hook, FontsPanel component | d59c610 |
| 2 | Sidebar tab, PanelContainer integration, useExport fonts.ready | 736c2dc |

## What Was Built

### src/constants/fonts.ts
- `GOOGLE_FONTS` array: 120 curated entries across 5 categories (35 sans-serif, 20 serif, 25 display, 20 handwriting, 10 monospace)
- `FONT_CATEGORIES` const array with 6 tabs: Todos, Sans-Serif, Serif, Display, Script, Mono
- `getFontUrl(name, variants)` helper returning Google Fonts CSS URL

### src/hooks/useFontLoader.ts
- `loadFont(fontName, variants)` — injects `<link>` tag, awaits `document.fonts.ready`, caches globally
- `isFontLoaded(fontName)` — synchronous check against global Set
- `useFontLoader()` — React hook with `loading` Set state for per-font loading indicators

### src/components/panels/FontsPanel.tsx
- Search bar with Lucide Search icon, `aria-label="Buscar fontes"`, real-time filtering
- 6 category tabs with `role="tablist"` / `role="tab"` / `aria-selected`
- Recent fonts section (up to 8, persisted in `localStorage` key `postmaker-recent-fonts`)
- Font list with `role="listbox"`, each row showing font name in its own typeface (20px)
- IntersectionObserver on list container to trigger `loadFont` as rows scroll into view
- Pre-loads first 10 fonts on mount for immediate preview
- Empty state: "Nenhuma fonte encontrada para '...'" + "Tente outro termo de busca"
- Selected row highlight: `var(--accent-bg)` background + `2px solid var(--accent)` left border
- Loading state: CSS pulse animation + `aria-label="Carregando fonte..."`
- On click: loads font, applies to selected element via `updateElement`, updates recent list

### Sidebar.tsx
- Added `ALargeSmall` import from lucide-react
- Added `{ id: 'fonts', icon: ALargeSmall, label: 'Fontes' }` tab after 'text' (index 3)
- Adjusted separator indices from [6,7] to [7,8] to maintain visual grouping

### PanelContainer.tsx
- Added `FontsPanel` import
- Added `fonts: 'Fontes'` to PANEL_TITLES record
- Added `{activePanel === 'fonts' && <FontsPanel />}` render case

### useExport.ts
- Added `await document.fonts.ready` before html-to-image capture
- Ensures Google Fonts are fully rendered in exported images

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None — all functionality is wired end-to-end.

## Self-Check: PASSED

- src/constants/fonts.ts: exists, GOOGLE_FONTS (120 entries), FONT_CATEGORIES (6), getFontUrl
- src/hooks/useFontLoader.ts: exists, loadFont, document.fonts.ready, document.head.appendChild
- src/components/panels/FontsPanel.tsx: exists, "Buscar fontes", "Recentes", role="listbox", localStorage, "Nenhuma fonte encontrada"
- src/components/layout/Sidebar.tsx: contains `{ id: 'fonts'`, `label: 'Fontes'`
- src/components/layout/PanelContainer.tsx: contains `fonts: 'Fontes'`, FontsPanel import, `activePanel === 'fonts'`
- src/hooks/useExport.ts: contains `document.fonts.ready`
- npm run build: exits 0
