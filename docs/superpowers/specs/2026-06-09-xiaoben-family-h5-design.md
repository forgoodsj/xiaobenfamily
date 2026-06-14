# Xiaoben Family H5 Design

## Goal

Create a mobile-first H5 website named `小笨家族` and shift the project direction away from the WeChat mini program. The first version should feel like a warm, playful family hub and keep the existing training-plan functionality usable through the current Node backend.

## Approved Visual Direction

Use the playful family concept selected by the user:

`C:\Users\thinkpad\Documents\New project\.superpowers\brainstorm\xiaoben-family-concept-playful.png`

The visual language is light, friendly, and hand-drawn:

- Creamy white background with soft mint, coral, sky-blue, and warm yellow accents.
- Large handwritten-feeling `小笨家族` title.
- Four prominent module cards: `照片墙`, `每日菜谱`, `训练计划`, `自我提升`.
- `训练计划` is available and navigates into the real training flow.
- The other three modules open a friendly `敬请期待` modal.
- Bottom mobile navigation is visual-only in v1.

## Functional Scope

### Home

- Show brand title `小笨家族`.
- Show a short family tagline.
- Show four feature cards.
- Route to training when the user taps `训练计划`.
- Show a coming-soon modal for the other three cards.

### Training Plan

- Use the existing Node backend.
- Fetch `GET /api/recommendation`.
- Show loading, error, empty, and recommendation states.
- Let the user refresh recommendation.
- Let the user open a simple completion form.
- Submit completion to `POST /api/workout-records`.
- Keep login/user separation out of scope for v1.

## Technical Direction

- Create a standalone H5 app under `web/`.
- Use plain HTML/CSS/JavaScript with ES modules to avoid dependency installation.
- Keep the existing `server/` API as-is.
- Keep mini program files in the repository but stop treating them as the main product direction.

## Verification

- Run Node tests for domain helpers.
- Run JavaScript syntax checks.
- Start the existing Node backend manually or with `node src/server.js`.
- Start the H5 preview server and verify mobile layout in a browser.
