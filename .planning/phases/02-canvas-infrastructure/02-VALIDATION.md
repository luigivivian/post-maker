---
phase: 2
slug: canvas-infrastructure
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-24
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | vitest + React Testing Library + jsdom |
| **Config file** | vite.config.ts |
| **Quick run command** | `npm run test:run` |
| **Full suite command** | `npm run test:run` |
| **Estimated runtime** | ~10 seconds |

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
| 02-01-01 | 01 | 1 | CANVAS-01 | unit | `npm run test:run` | ❌ W0 | ⬜ pending |
| 02-01-02 | 01 | 1 | CANVAS-02 | unit | `npm run test:run` | ❌ W0 | ⬜ pending |
| 02-01-03 | 01 | 1 | CANVAS-03 | unit | `npm run test:run` | ❌ W0 | ⬜ pending |
| 02-02-01 | 02 | 1 | CANVAS-04 | unit | `npm run test:run` | ❌ W0 | ⬜ pending |
| 02-02-02 | 02 | 1 | CANVAS-05 | unit | `npm run test:run` | ❌ W0 | ⬜ pending |
| 02-03-01 | 03 | 2 | CANVAS-06 | unit | `npm run test:run` | ❌ W0 | ⬜ pending |
| 02-03-02 | 03 | 2 | CANVAS-07 | unit | `npm run test:run` | ❌ W0 | ⬜ pending |
| 02-03-03 | 03 | 2 | CANVAS-08 | unit | `npm run test:run` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/components/canvas/__tests__/ZoomPan.test.tsx` — stubs for CANVAS-01, CANVAS-02, CANVAS-03
- [ ] `src/components/canvas/__tests__/Rulers.test.tsx` — stubs for CANVAS-04, CANVAS-05
- [ ] `src/components/canvas/__tests__/SnapBounds.test.tsx` — stubs for CANVAS-06, CANVAS-07, CANVAS-08

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Zoom-to-cursor feels correct | CANVAS-02 | Visual/UX — zoom anchor point requires mouse interaction | 1. Hover cursor over canvas element 2. Ctrl+Scroll up 3. Verify zoom centers on cursor position |
| Space+drag pan feels smooth | CANVAS-03 | UX — requires drag interaction at various zoom levels | 1. Zoom to 200% 2. Hold Space, drag canvas 3. Verify smooth panning without jitter |
| Ruler tick marks update | CANVAS-04 | Visual — tick mark spacing must be visually verified | 1. Zoom from 50% to 300% 2. Verify ruler graduations update in real-time |
| Guide drag from ruler | CANVAS-05 | UX — requires drag from ruler edge | 1. Click and drag from top ruler 2. Verify guide line appears and follows cursor |

*All other behaviors have automated verification.*

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 10s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
