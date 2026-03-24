---
phase: 1
slug: types-store-foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-24
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest + React Testing Library + jsdom |
| **Config file** | vite.config.ts |
| **Quick run command** | `npm run test:run` |
| **Full suite command** | `npm run test:run` |
| **Estimated runtime** | ~5 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run test:run`
- **After every plan wave:** Run `npm run test:run`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 10 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | TEXT-01/02/05 | unit | `npm run test:run -- --grep "TextElement"` | ❌ W0 | ⬜ pending |
| 01-01-02 | 01 | 1 | IMG-01/02/03/05 | unit | `npm run test:run -- --grep "ImageElement"` | ❌ W0 | ⬜ pending |
| 01-02-01 | 02 | 1 | UX-01/03 | unit | `npm run test:run -- --grep "store"` | ❌ W0 | ⬜ pending |
| 01-03-01 | 03 | 1 | UX-01/03 | unit | `npm run test:run -- --grep "keyboard"` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/store/__tests__/useEditorStore.test.ts` — stubs for new store fields and actions
- [ ] `src/hooks/__tests__/useKeyboardShortcuts.test.ts` — stubs for Ctrl+K, Ctrl+Alt+C/V keyboard shortcuts

*Existing test infrastructure (vitest + RTL) already installed and configured.*

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| TypeScript compiles without errors | All | tsc -b checks full project | Run `npx tsc -b` and verify zero errors |

*All other phase behaviors have automated verification.*

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 10s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
