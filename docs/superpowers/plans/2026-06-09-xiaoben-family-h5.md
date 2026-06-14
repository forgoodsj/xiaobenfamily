# Xiaoben Family H5 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first mobile H5 version of `小笨家族`.

**Architecture:** Add a standalone `web/` app with plain HTML/CSS/JS. Keep training data calls pointed at the current Node backend and isolate small pure helpers so they can be tested without a browser.

**Tech Stack:** HTML, CSS, JavaScript ES modules, Node built-in test runner style via `assert`, current Node backend.

---

### Task 1: Testable H5 Domain Helpers

**Files:**
- Create: `web/src/domain.js`
- Create: `web/tests/domain.test.mjs`

- [ ] Write tests for module routing, API URL building, recommendation normalization, and workout payload validation.
- [ ] Run tests and verify they fail before helper implementation.
- [ ] Implement helpers.
- [ ] Run tests and verify they pass.

### Task 2: Mobile H5 Shell

**Files:**
- Create: `web/index.html`
- Create: `web/styles.css`
- Create: `web/src/app.js`

- [ ] Build the home screen matching the approved playful concept.
- [ ] Add four module cards.
- [ ] Add a reusable coming-soon modal.
- [ ] Add a training screen and back navigation.

### Task 3: Training API Integration

**Files:**
- Modify: `web/src/app.js`
- Modify: `web/src/domain.js`

- [ ] Fetch recommendation from `GET /api/recommendation`.
- [ ] Refresh recommendation.
- [ ] Save workout record through `POST /api/workout-records`.
- [ ] Show loading, empty, error, and saved states.

### Task 4: Local Preview and Verification

**Files:**
- Create: `web/package.json`
- Create: `web/scripts/serve.mjs`

- [ ] Add `npm test` and `npm run dev` scripts.
- [ ] Run tests.
- [ ] Run JS syntax checks.
- [ ] Start preview server.
- [ ] Open the H5 page and verify mobile layout.
