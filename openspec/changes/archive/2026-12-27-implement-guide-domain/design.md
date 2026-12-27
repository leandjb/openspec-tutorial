# Design

## Context

See proposal.md - Why. The reference script implements all behavior through mutable global state, direct DOM rendering, and mixed Spanish/technical data. Local OpenSpec 1.17.0 confirms the core profile, canonical `/opsx:*` naming, tool-specific naming, and optional expanded-profile commands. Only the six core `openspec-*` skills are generated locally; this is installation state, not proof that custom commands are unsupported.

## Goals / Non-Goals

**Goals:**

- Provide one deterministic domain API for all guide navigation.
- Keep technical data shared across four future locales.
- Preserve custom workflow knowledge without misrepresenting the local installation.
- Make every rule testable in Vitest's Node environment.
- Prevent shared object mutation from leaking between consumers.

**Non-Goals:**

- Do not translate prose or select a runtime locale.
- Do not read or write local OpenSpec configuration during application use.
- Do not access the DOM, Astro APIs, storage, network, or shell.
- Do not create a generic state-management framework or class hierarchy.

## Decisions

### 1. Separate technical definitions from translated content

Create locale-neutral definitions under `src/domain/guide/`. A phase definition will contain only stable or technical fields:

- `id`, display abbreviation, profile, optionality, order, and tree key.
- Canonical slash form, relevant CLI form, and explicitly supported tool aliases.
- Baseline metadata identifying OpenSpec `1.17.0`.
- A content key equal to the stable phase identifier, with no translated title or prose.

Tree entries will contain structural depth, path, entry kind, change kind, and translation keys for comments or empty-state labels. They will not contain HTML strings or localized prose. The interface and localization changes will join these definitions to their own content catalogs.

### 2. Encapsulate mutable state in one `WorkflowGuide` class

Use one class for behavior and plain readonly TypeScript types for records. Its initial state is `{ profile: 'core', selectedPhaseId: 'init' }`.

The public behavior surface will support:

- Reading an immutable snapshot and ordered visible phase definitions.
- Selecting a visible phase by identifier.
- Selecting a visible phase by one-based position; invalid positions are no-ops.
- Moving to next/previous phase with wraparound.
- Setting or toggling the profile.
- Preserving selection when visible and resetting to `init` when hidden.
- Resolving the selected phase's file-tree snapshot.

No constructor configuration is needed beyond optional initial state for focused tests and future restoration; no persistence will be added. Invalid phase identifiers will fail fast with `RangeError`, while invalid numeric UI positions will preserve state to match harmless keyboard input.

### 3. Represent profiles as ordered data, not conditional branches in rendering

Store phase visibility and order in the phase definitions. `custom` is a superset of `core`, so only custom-only entries need exclusion under `core`. The same filtered array drives direct, numeric, next, and previous navigation, preventing divergent ordering rules.

The core set includes update-change and sync in the verified local workflow. Custom commands supported by OpenSpec 1.17.0 remain represented even when absent from locally generated core skills. Metadata and tests will distinguish command availability by profile from generation in the current harness.

### 4. Use explicit tree keys for behaviorally important states

Provide initialization, proposal, planning-update, application, synchronization, and archival snapshots. Exploration maps to initialization because it does not implement application code; verification maps to application. Proposal and update-change remain distinct because the latter shows modified planning artifacts rather than only new ones.

Correct implementation examples to `.astro` and `.ts` files and tool-neutral/current integration examples. Preserve technical file paths as data, not translations. Archive dates are illustrative fixed values and MUST NOT imply execution of a real archive.

### 5. Return readonly, detached views

Expose source definitions as readonly arrays/objects and freeze them at module initialization where practical. Return snapshots containing copied scalar state and readonly references to frozen definitions. Tree/view queries return frozen or cloned entry arrays so callers cannot mutate source data or affect later results. No general-purpose deep-clone library is necessary.

### 6. Test all behavior in Node with AAA

Create focused suites for initial state, visibility, profile transitions, direct and numeric selection, wraparound, invalid input, tree mapping, immutable views, baseline metadata, and corrected filenames. Each test will contain literal `// Arrange`, `// Act`, and `// Assert` sections.

Use table-driven tests only when each generated case remains independently named and contains explicit AAA sections. Tests will assert the OpenSpec baseline and representative canonical/tool-specific commands, not execute CLI commands or mutate the machine profile. Negative checks will reject `.tsx` examples and absolute exploration claims in the locale-neutral technical data.

## Risks / Trade-offs

- [OpenSpec command forms evolve independently of the UI] → Keep the baseline explicit and review all command metadata against 1.17.0 during implementation rather than claiming permanent compatibility.
- [Duplicated aliases could drift] → Store aliases as structured data and assert canonical/local distinctions in tests.
- [Freezing every object adds ceremony] → Freeze only exported source arrays and returned view boundaries; passive internal scalar state remains simple.
- [Profile order can diverge from documentation] → Keep one ordered definition array and derive every navigation operation from it.
- [Domain language could become too abstract] → Limit the module to phase definitions, trees, and `WorkflowGuide`; defer translation and DOM behavior.

## Migration Plan

1. Complete `establish-project-foundation` and verify its command baseline.
2. Add failing AAA tests for definitions and workflow rules.
3. Add typed domain data and the smallest `WorkflowGuide` implementation that passes them.
4. Run `pnpm test`, `pnpm typecheck`, and `pnpm check` before allowing interface work to consume the domain API.
5. Keep the reference HTML and minimal foundation page unchanged.

Rollback requires only reverting the domain module and tests; no deployed interface uses them yet.
