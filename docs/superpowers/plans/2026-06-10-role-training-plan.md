# Role Training Plan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add role-based training plans to the H5 family website.

**Architecture:** Extract role and training-store logic into `server/src/training.js` so the existing server routes can stay readable. Expand `web/src/domain.js` for role-aware payloads, then update `web/src/app.js` to render training subviews.

**Tech Stack:** Node HTTP server, JSON file store, plain HTML/CSS/JS H5 app.

---

### Task 1: Role-Aware Backend Helpers

**Files:**
- Create: `server/src/training.js`
- Create: `server/tests/training.test.mjs`

- [ ] Test roles, legacy store migration, role filtering, recommendation, and role-aware payload normalization.
- [ ] Implement helper functions.

### Task 2: Backend Routes

**Files:**
- Modify: `server/src/server.js`

- [ ] Add `GET /api/roles`.
- [ ] Add role filtering to exercises, recommendation, and workout records.
- [ ] Persist `roleId` on exercise and record creation.

### Task 3: Frontend Role Flow

**Files:**
- Modify: `web/src/domain.js`
- Modify: `web/tests/domain.test.mjs`
- Modify: `web/src/app.js`
- Modify: `web/styles.css`

- [ ] Add selected-role helpers and role-aware workout/exercise payload validation.
- [ ] Render role selection first.
- [ ] Remember selected role in `localStorage`.
- [ ] Add switch-role, add-action, and history subviews.

### Task 4: Verification

**Files:**
- Read: `web/`
- Read: `server/`

- [ ] Run web tests.
- [ ] Run server tests.
- [ ] Run syntax checks.
- [ ] Start a temporary server and verify role APIs.
