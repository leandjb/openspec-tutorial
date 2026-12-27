# Proposal

## Why

The reference HTML entangles phase metadata, profile rules, file-tree snapshots, and browser rendering in one script. A framework-independent domain module is needed before the interface migration so these rules can be tested once and reused consistently by every localized page.

## What Changes

- Model the guide's phases and file-tree snapshots as shared, locale-neutral TypeScript data.
- Record OpenSpec 1.17.0 as the content baseline and distinguish canonical `/opsx:*` names from tool-specific forms without treating an ungenerated local skill as an unsupported OpenSpec command.
- Include the installed core workflow, including update-change and sync behavior, while retaining verified custom-profile commands supported by 1.17.0.
- Correct the domain's technical examples for current exploration behavior, Astro source files, generated specs, task progress, synchronization, and archival.
- Implement the workflow state and rules in pragmatic TypeScript classes: initial selection, visible phases per profile, phase selection, next/previous navigation, numeric selection, and profile changes.
- Provide immutable phase and file-tree view data to consumers without exposing DOM or Astro concerns.
- Add Vitest coverage for profile visibility, selection boundaries, wraparound navigation, profile fallback, tree mapping, command data integrity, and corrected Astro examples.
- Follow red-green-refactor and explicit Arrange, Act, and Assert sections for every test.
- Exclude DOM event handling, Astro components, visual styling, translated prose, routing, and deployment work, which belong to later changes.

## Capabilities

### New Capabilities

- `guide-workflow`: Defines deterministic phase/profile navigation and locale-neutral OpenSpec 1.17.0 phase and file-tree data for guide consumers.

### Modified Capabilities

None.

## Impact

- Creates a small `src/domain/guide/` module and corresponding Vitest tests.
- Establishes typed phase identifiers, profile values, technical command metadata, and file-tree view models for interface and localization changes.
- Uses the Astro/Vitest/pnpm foundation established by `establish-project-foundation`.
- Does not modify the reference HTML, create user-visible pages, add dependencies, or publish output.
- Enables `migrate-guide-interface` to bind browser behavior to tested domain rules rather than duplicating them in DOM callbacks.
