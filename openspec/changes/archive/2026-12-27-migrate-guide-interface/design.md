# Design

## Context

See proposal.md - Why. The reference guide is a Spanish monolith that mixes content, style, state, and rendering. The domain change will provide deterministic workflow rules and file-tree data; the foundation change will provide Astro, TypeScript, Vitest, and base-path handling. Localization is deferred, but the interface must not block it by duplicating components or embedding locale-specific logic.

## Goals / Non-Goals

**Goals:**

- Preserve the guide's sections and interactions with smaller, testable units.
- Use Solarized Dark tokens without redesigning the information architecture.
- Render English as the canonical source content in this change.
- Make the built page safe to serve from `/openspec-tutorial/`.
- Keep DOM behavior in a controller that delegates state decisions to `WorkflowGuide`.

**Non-Goals:**

- Do not implement Spanish, Italian, or Portuguese routes or catalogs yet.
- Do not add a theme toggle, search, persistence, analytics, or copy-to-clipboard features.
- Do not add React, runtime i18n libraries, or content collections.
- Do not add deployment scripts or GitHub Actions.
- Do not fetch guide content at runtime.

## Decisions

### 1. Keep Astro components presentational and page composition centralized

Use one composition entry (`GuidePage.astro` or equivalent) that receives English content and domain data, then passes narrow props to focused components: `Header`, `ProfileSelector`, `FlowStrip`, `PhaseDetail`, `FileTree`, `FlowCards`, `FilesInventory`, `SpecGuide`, and `Cheatsheet`.

Components will not import locale catalogs or compute workflow transitions. Static sections remain plain Astro components. The only client script will be the small controller that wires existing controls to workflow updates.

### 2. Replace HTML-string rendering with typed content nodes

The reference HTML injects descriptions and lists through `innerHTML`. The migrated interface will represent rich text as typed fragments (plain text, emphasis, and inline code) rendered by Astro components or DOM text-node helpers. This avoids raw HTML injection for translated content and makes tests assert structure rather than string concatenation.

Commands, file paths, and code samples remain plain text data rendered inside `<code>`/`<pre>` elements.

### 3. Use a thin `GuideController` class for browser behavior

`GuideController` will bind click and keyboard handlers, read the selected control identifiers, call `WorkflowGuide`, and update only the dynamic regions: visible phase controls, phase detail, and file tree. It will ignore keyboard shortcuts when focus is inside `input`, `textarea`, `select`, or content-editable elements.

Initial state will be rendered by Astro so the page is meaningful before JavaScript runs. The controller enhances interaction instead of being required for first paint.

### 4. Apply Solarized Dark as tokenized CSS

Define Solarized base and accent tokens in global styles and map the existing visual roles to them. Preserve the layout hierarchy and responsive breakpoints from the reference page. Replace motion with reduced-motion-safe transitions and keep focus outlines visible against dark surfaces.

Do not load external font or analytics scripts in this change. Use system font stacks first; if web fonts are added later, they MUST be self-hosted and subsetted.

### 5. Correct content while preserving teaching structure

The English content will keep the reference page's sections but correct:

- Version label to OpenSpec 1.17.0.
- Canonical `/opsx:*` names, with tool-specific notes only where verified.
- Exploration as read-only by default, with explicit confirmation required before planning-artifact capture.
- Implementation examples from React TSX to Astro/TypeScript.
- Profile descriptions to reflect actual core/custom behavior relevant to 1.17.0.

The page will remain a guide, not a command reference dump. A short "command naming by tool" note can replace stale hardcoded command lists.

### 6. Test rendering contracts and controller behavior with AAA

Use Vitest with Node for content/controller tests and add a DOM environment only for the controller suite that needs `document`/`KeyboardEvent`. Every test will include explicit `// Arrange`, `// Act`, and `// Assert` comments.

Tests will cover:

- Initial selected phase/detail/tree rendering data.
- Profile switch hiding/showing phases.
- Keyboard navigation and editable-field ignore behavior.
- No raw-HTML rendering path for rich text fragments.
- Base-path helper usage for internal URLs.
- Presence of required sections and corrected version/command strings in the composed content model.

The implementation will follow red-green-refactor per behavior.

## Risks / Trade-offs

- [Large static sections can become noisy components] → Split by existing visual section, not by arbitrary atomization.
- [Controller and Astro markup can drift] → Use stable `data-*` hooks and test the controller against minimal fixture markup.
- [Content corrections may miss a stale command mention] → Centralize command metadata in domain/content modules and add string-contract tests for banned legacy examples.
- [Solarized contrast may fail in small text] → Check primary text, muted text, and accent combinations against the dark background and prefer `base0/base1` body text.
- [Keyboard shortcuts may interfere with future inputs] → Guard on event target/editable context from the first implementation.

## Migration Plan

1. Complete `establish-project-foundation` and `implement-guide-domain`.
2. Write failing AAA tests for the content model and controller behavior.
3. Build shared tokens and static Astro sections.
4. Bind the controller to the rendered controls and verify interaction parity.
5. Run `pnpm typecheck`, `pnpm test`, `pnpm build`, and `pnpm check`.
6. Replace the foundation placeholder page with the migrated guide while leaving `base-openspec.html` untouched.

Rollback is a source revert; no deployment branch or published site is modified by this change.
