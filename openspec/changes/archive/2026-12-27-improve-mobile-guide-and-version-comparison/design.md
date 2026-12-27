# Design

## Context

See proposal.md - Why. `GuidePage.astro` owns section order and passes localized content into presentational Astro components. The command-naming section currently renders a five-column table without a local overflow container; the phase-detail card keeps 32 px of padding at all widths. Rich text already uses typed fragments, and English, Spanish, Italian, and Portuguese catalogs share a complete content type. The guide remains centered on OpenSpec 1.17.0; the 2.4.2 comparison is a separate, fixed-version reference.

## Goals / Non-Goals

**Goals:**

- Contain horizontal scrolling to each table that cannot fit on a narrow viewport while keeping its native table semantics.
- Keep phase-detail text and inline code within the mobile card.
- Add a static, localized comparison section after the cheatsheet and before the footer.
- Keep version metadata, command identifiers, and paths locale-neutral.

**Non-Goals:**

- Change the guide's primary workflow baseline or installed OpenSpec dependency.
- Present 2.4.2 as the latest release or claim that all 2.x releases behave identically.
- Add client-side behavior, a runtime version lookup, or a new dependency.

## Decisions

### Contain table scrolling locally and preserve keyboard access

Wrap the command-naming table and the new comparison table in their own horizontally scrollable regions. Give each region a localized accessible name and keyboard focus so keyboard users can reach off-screen columns. Keep the `<table>`, row, and header semantics intact.

An alternate stacked-card presentation would avoid horizontal scrolling, but it would change the comparison's row/column reading model and add responsive presentation complexity. Local table scrolling best preserves the existing content and semantic structure.

### Make phase details wrap instead of hiding overflow

At the existing mobile breakpoint, reduce the detail card's horizontal padding and allow long inline code to wrap. Do not hide page overflow or clip the card: either would conceal information rather than fix the content width.

### Separate comparison facts from localized prose

Add a focused presentational section component and compose it from `GuidePage.astro` after `Cheatsheet`. Keep exact version identifiers, skill names, command names, and paths in locale-neutral guide-domain data; put headings, explanations, and accessibility labels in the typed locale catalogs.

Compare the fixed releases 1.17.0 and 2.4.2. Show the 1.x slash-command-to-skill mapping and explain that 2.0 removes generated slash-command files while retaining the workflows as skills. Clearly distinguish those files from the terminal `openspec` CLI. Identify the `preset` and `lifecycle` CLI additions in 2.4.2, and note that `experimental` and `change list` were already deprecated in 1.17.0.

Describe `.agent` as Antigravity's legacy path and `.agents/skills` as the shared project skills path. Explain that 1.x-to-2.0 upgrades use `openspec update`; legacy generated files are migrated or removed only after replacements are written, while custom or edited files are retained for review. Qualify 2.4.2 `init` behavior by tool and installation scope: project scope writes `.agents/skills`, while new projects use global skills by default.

The comparison is informational and static. It does not update the guide's existing 1.17.0 baseline or infer behavior for unlisted releases.

### Keep validation aligned with existing patterns

Add focused tests under `tests/` for the table component structure, locale-catalog completeness and identical technical tokens. Responsive layout is CSS-only; verify the page at narrow viewport widths rather than adding browser runtime logic. New tests follow the repository's Arrange/Act/Assert convention.

## Risks / Trade-offs

- **Release details can age** → Label the comparison with exact version numbers and avoid claims about all 1.x or 2.x releases.
- **`.agent` and `.agents` can be confused** → Name Antigravity explicitly and describe migration as handling OpenSpec-generated files, not deleting the directory wholesale.
- **A scrollable region may be undiscoverable to keyboard users** → Give each region a localized accessible name and keyboard focus.
- **Translated prose could alter technical identifiers** → Source identifiers from locale-neutral domain data and validate their equality across catalogs.

## Migration Plan

No persisted application data or deployment configuration changes. The implementation is a static guide update; rollback is a source revert.
