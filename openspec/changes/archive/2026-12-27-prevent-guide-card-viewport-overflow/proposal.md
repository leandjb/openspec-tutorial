# Proposal

## Why

The phase detail and file tree cards can exceed the viewport on mobile, tablet, and desktop layouts. The current detail wrapping is limited to narrow screens, while long unbroken tree entries can make the surrounding layout wider than the viewport.

## What Changes

- Require the phase detail and file tree cards to remain within the viewport at all supported widths.
- Keep long phase-detail content readable through wrapping and reflow.
- Preserve horizontal scrolling for long file-tree entries inside the tree content region rather than on the page.
- Add focused interface coverage for both cards and page-level horizontal overflow.

## Capabilities

### New Capabilities

### Modified Capabilities

- `guide-interface`: expand responsive containment behavior from narrow-screen phase details to both cards at every viewport width.

## Impact

- Affected styles: `public/styles/guide.css`.
- Affected tests: `tests/mobile-guide.test.ts`.
- No component API, runtime behavior, or dependency changes are expected.
