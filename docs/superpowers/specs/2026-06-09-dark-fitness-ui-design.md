# Dark Fitness UI Design

## Goal

Refresh the WeChat mini program from a light prototype into a dark, immersive gym training tool while preserving the current flows: recommendation, exercise library, workout record, and history.

## Approved Direction

Use the B1 "dark field teal" direction:

- Deep charcoal and forest-green page backgrounds.
- Soft teal as the primary action color.
- Warm copper only as a subtle secondary accent, not as a primary button color.
- Compact 8-12px radius surfaces, no oversized rounded cards.
- Dark translucent panels with clear text contrast.
- Existing information architecture stays intact.

Reference preview:

`C:\Users\thinkpad\Documents\New project\.superpowers\brainstorm\b1-formal-preview.png`

## Implementation Scope

- Update `miniprogram/app.json` navigation and tab colors.
- Update `miniprogram/app.wxss` global page, panel, input, button, tag, and media styles.
- Update page-specific WXSS for home, record, history, and manage pages.
- Fix visible mojibake strings in `miniprogram/pages/record/index.js`.

## Verification

- Parse `app.json`.
- Run a lightweight static scan for placeholder or malformed UI text.
- Start the local Node backend with `npm start` from `server/`.
- Use WeChat DevTools for final device rendering when available; local Browser cannot render native WXML directly.
