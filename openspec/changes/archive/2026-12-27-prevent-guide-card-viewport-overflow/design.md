# Design

## Context

See `proposal.md` for the motivation and `specs/guide-interface/spec.md` for observable requirements. The `.detail` layout uses a two-column grid above 920px and stacks below it. The phase-detail item already has `min-width: 0`, but its content wrapping is limited to 600px; tree rows remain nowrap while `.tree-body` provides horizontal scrolling.

## Goals / Non-Goals

**Goals:**
- Allow both grid tracks and their card contents to shrink to the available viewport width.
- Keep phase-detail text readable by wrapping long text and inline code at every width.
- Retain single-line tree paths and confine their horizontal scrolling to the tree content region.

**Non-Goals:**
- Change the existing desktop column ratio, responsive stacking breakpoint, or tree path presentation.
- Alter guide content, component APIs, or client-side behavior.

## Decisions

- Constrain the `.detail` grid tracks and both card items against their intrinsic minimum widths. This addresses grid min-content sizing at both the two-column and stacked layouts; clipping overflow on the page or card would hide content rather than solve the sizing issue.
- Apply phase-detail wrapping independently of the 600px media query so long words and inline code cannot force the card wider on tablet or desktop.
- Keep `.tree-entry` single-line and use a shrinkable tree card/content region with its existing horizontal overflow behavior. Wrapping paths would change the established file-tree presentation, while allowing the rows to set the card width defeats local scrolling.
- Extend the existing mobile guide overflow tests with focused checks for card sizing, phase wrapping, and tree-local scrolling. Avoid adding browser tooling or dependencies for this stylesheet change.

## Risks / Trade-offs

- [Grid sizing changes could alter the existing desktop layout] -> Preserve its column ratio and stacking breakpoint; constrain only minimum sizing.
- [Stylesheet-structure tests cannot measure rendered geometry] -> Check the relevant grid, card, and scroll-container rules together and visually inspect representative mobile, tablet, and desktop widths during implementation.

## Migration Plan

No data or runtime migration is required. Deploy through the existing static build; rollback by reverting the stylesheet and its focused tests.
