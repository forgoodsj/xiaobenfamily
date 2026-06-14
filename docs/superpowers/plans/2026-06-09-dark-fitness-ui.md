# Dark Fitness UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the approved B1 dark teal visual refresh to the mini program frontend.

**Architecture:** Keep WXML structure and page JavaScript behavior stable. Implement the redesign through global WXSS tokens-by-convention and page-specific WXSS refinements, with one JS text cleanup where mojibake affects UI state.

**Tech Stack:** WeChat Mini Program WXML/WXSS/JS, local Node backend.

---

### Task 1: Global Dark Visual System

**Files:**
- Modify: `miniprogram/app.json`
- Modify: `miniprogram/app.wxss`

- [ ] Set navigation and tab colors to the B1 dark/teal palette.
- [ ] Replace light page, panel, form, button, tag, empty, and media styles with dark equivalents.
- [ ] Remove default button borders using `button::after`.

### Task 2: Page-Specific Surfaces

**Files:**
- Modify: `miniprogram/pages/index/index.wxss`
- Modify: `miniprogram/pages/record/index.wxss`
- Modify: `miniprogram/pages/history/index.wxss`
- Modify: `miniprogram/pages/manage/index.wxss`

- [ ] Give each page a coherent dark background.
- [ ] Tune homepage recommendation card, placeholder media, stats, and actions.
- [ ] Tune record form grid and feeling segmented control.
- [ ] Tune history record cards and metric chips.
- [ ] Tune manage form, media controls, exercise cards, thumbnails, and icon buttons.

### Task 3: Text Cleanup

**Files:**
- Modify: `miniprogram/pages/record/index.js`

- [ ] Set default feeling to `正常`.
- [ ] Fix toast copy to `至少填一项训练数据` and `记录完成`.

### Task 4: Verification

**Files:**
- Read: `miniprogram/app.json`
- Read: `miniprogram/**/*.wxml`
- Read: `miniprogram/**/*.js`

- [ ] Run `node -e "JSON.parse(require('fs').readFileSync('miniprogram/app.json','utf8')); console.log('app.json ok')"` from project root.
- [ ] Run a Node static scan for mojibake markers in mini program source.
- [ ] Start backend with `npm start` from `server/`.
