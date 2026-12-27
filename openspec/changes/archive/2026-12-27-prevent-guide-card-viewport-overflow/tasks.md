# Tasks

## 1. Responsive card containment

- [x] 1.1 Add AAA-structured tests in `tests/mobile-guide.test.ts` for phase-detail wrapping across viewport widths, shrinkable detail/tree cards, and tree-local horizontal scrolling; confirm the focused tests fail before the CSS changes and pass with `pnpm test -- tests/mobile-guide.test.ts`.
- [x] 1.2 Update `public/styles/guide.css` to constrain the detail grid tracks and both cards, wrap long phase-detail content at every width, and keep long tree entries scrollable only inside the tree content region; verify the focused tests pass and inspect mobile, tablet, and desktop widths for page-level horizontal overflow.

## 2. Integration verification

- [x] 2.1 Run `pnpm check` and confirm type checking, the full test suite, and the static production build pass.
