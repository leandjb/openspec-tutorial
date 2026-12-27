# Tasks

## 1. Domain Contract and Test Skeleton

- [x] 1.1 Define AAA-structured Vitest tests for phase and tree data integrity, including stable IDs, OpenSpec 1.17.0 baseline metadata, canonical/local command separation, core/custom visibility, and absence of `.tsx` implementation examples; run the focused tests and verify they fail because the domain module is missing.
- [x] 1.2 Implement the typed locale-neutral phase definitions and file-tree models under `src/domain/guide/`; verify the data-integrity tests pass and every test keeps explicit Arrange, Act, and Assert sections.

## 2. Workflow State and Navigation

- [x] 2.1 Add failing AAA tests for initial state, direct selection, one-based selection, wraparound next/previous navigation, invalid positions, profile toggling, and fallback to initialization when a selected phase becomes hidden; run the focused tests and verify they fail on missing behavior.
- [x] 2.2 Implement `WorkflowGuide` as the only mutable stateful class, returning immutable snapshots and frozen view data; verify the navigation tests pass without introducing DOM, storage, locale, or shell dependencies.

## 3. Corrected Examples and Domain Verification

- [x] 3.1 Add failing AAA tests for corrected file-tree mappings, including exploration mapping to initialization, update-change mapping to planning updates, and Astro/TypeScript example filenames in the application snapshot; run the focused tests and verify they fail before updating mappings.
- [x] 3.2 Complete the corrected tree snapshots and metadata, including the documented OpenSpec 1.17.0 command relationships; verify the tree and metadata tests pass and `pnpm test` succeeds for the domain suite.
- [x] 3.3 Run `pnpm typecheck` and `pnpm check` for the completed domain work and verify `base-openspec.html` remains unchanged and no user-visible Astro page or translation catalog is added by this change.
