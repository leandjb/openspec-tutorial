# Tasks

## 1. Fix existing mobile overflow

- [x] 1.1 Add AAA-structured regression tests for the command table's accessible scroll region and the phase-detail mobile wrapping contract; verify the new tests fail before the markup and CSS changes.
- [x] 1.2 Add the localized table-region label, contain horizontal scrolling to the command table, and adjust detail-card spacing/code wrapping at the mobile breakpoint; verify focused tests pass and inspect both sections at 320 px and 375 px.

## 2. Add the version comparison

- [x] 2.1 Add AAA-structured failing tests for comparison content completeness across all four locales and identical version, skill, command, and path tokens; verify the tests fail before adding the new content.
- [x] 2.2 Add locale-neutral 1.17.0/2.4.2 comparison data, translated explanatory catalogs, and a presentational comparison table after the cheatsheet; verify content tests pass and all localized routes render the section with an accessible scroll region.

## 3. Verify the integrated guide

- [x] 3.1 Check the guide at narrow and desktop viewport widths and run `pnpm check`; confirm the page has no horizontal overflow outside the contained table regions and all project checks pass.
