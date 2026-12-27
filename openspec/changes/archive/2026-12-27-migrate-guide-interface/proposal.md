# Proposal

## Why

The guide currently exists as a single Spanish HTML file with inline styles, data, and browser logic, which makes it impossible to validate, reuse, or localize safely. Migrating it to Astro with tested domain bindings is needed to preserve the guide's behavior while correcting versioned OpenSpec content and preparing a stable interface for localization.

## What Changes

- Migrate the reference guide into a static Astro page that preserves the existing sections and interactions: header, profile selector, phase flow, phase detail, file tree, complete flows, file inventory, spec/delta explanation, and cheatsheet.
- Apply the Solarized Dark visual system through shared tokens while preserving the existing information hierarchy and responsive layout.
- Replace inline DOM scripting with small TypeScript components and a controller that consumes the tested `WorkflowGuide` domain.
- Render the canonical English guide content as structured, typed data so later localization can add locales without duplicating components.
- Correct guide content to OpenSpec 1.17.0: version label, command naming, explore behavior, custom-profile notes, and Astro/TypeScript examples instead of React TSX examples.
- Keep the interface static and repository-base-aware for `https://leandjb.github.io/openspec-tutorial/` using the shared base-path helper.
- Render translated or rich content as plain text or structured nodes; the implementation MUST NOT introduce raw HTML interpolation for guide content.
- Add Vitest coverage for controller behavior, rendering contracts, keyboard/profile interactions, and base-path-safe links using AAA-structured tests and TDD.
- Exclude non-English locale catalogs/routes, language switcher behavior beyond an accessible placeholder-free structure owned by localization, Docker, deployment automation, and new product features.

## Capabilities

### New Capabilities

- `guide-interface`: Delivers the static, accessible, Solarized Dark Astro guide interface bound to tested workflow state and corrected OpenSpec 1.17.0 content.

### Modified Capabilities

None.

## Impact

- Creates Astro components, styles, page composition, and a small browser controller for the guide interface.
- Adds English source content modules aligned with the domain's stable phase and tree identifiers.
- Uses `development-workflow` scripts and `guide-workflow` domain APIs.
- Updates the production page from the foundation placeholder to the migrated guide without changing `base-openspec.html`.
- Prepares a single-component structure that `localize-guide` can extend with locale selection and translated catalogs.
