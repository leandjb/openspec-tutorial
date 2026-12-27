# Proposal

## Why

The command-naming table and phase-detail content overflow on narrow screens, making the guide harder to use on mobile. A localized comparison of OpenSpec 1.17.0 and 2.4.2 will also explain the workflow changes, command-file deprecation, and Antigravity's `.agent` to `.agents` migration.

## What Changes

- Contain horizontal scrolling to the existing five-column command-naming table on narrow screens.
- Keep phase-detail content inside the viewport with mobile spacing and wrapping for long inline code.
- Add a static comparison table near the bottom of the guide for OpenSpec 1.17.0 versus 2.4.2, with contained horizontal scrolling if needed on mobile.
- Explain the slash-command-to-skill mapping, distinguish generated command files from the terminal CLI, identify CLI additions and pre-existing deprecations, and clarify `.agent` versus `.agents` and `init`/`update` migration behavior.
- Localize the added comparison prose for English, Spanish, Italian, and Portuguese while keeping versions, command names, and paths locale-neutral.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `guide-interface`: Add mobile overflow behavior and a version-comparison section to the rendered guide.

## Impact

- Astro guide composition and focused section components.
- Guide content types and locale catalogs.
- Responsive stylesheet rules and focused interface/content tests.
- No runtime service or dependency changes. The guide's existing 1.17.0 workflow remains the primary guide; the 2.4.2 comparison is additive.
