# Tasks

## 1. Content Model and Rendering Tests

- [x] 1.1 Add failing AAA tests for the English guide content model covering all required sections, OpenSpec 1.17.0 version text, corrected explore/apply examples, and absence of React TSX and raw-HTML rendering contracts; run the focused tests and verify they fail before implementation.
- [x] 1.2 Implement the typed English content modules and safe rich-text fragment rendering helpers; verify the content tests pass and every new test keeps explicit Arrange, Act, and Assert sections.

## 2. Static Astro Layout and Solarized Styling

- [x] 2.1 Add failing AAA tests for base-path-safe internal links and initial rendered workflow state; run the focused tests and verify they fail before composing the page.
- [x] 2.2 Build the shared Astro page layout, section components, and Solarized Dark tokens/styles for the full guide; verify the static page renders the initial phase/detail/tree state and uses repository-base-aware URLs without adding runtime content fetching.

## 3. Interactive Controller

- [x] 3.1 Add failing AAA DOM tests for phase selection, profile changes, keyboard navigation, wraparound behavior through visible controls, and shortcut suppression inside editable fields; run the focused controller tests and verify they fail before wiring the controller.
- [x] 3.2 Implement `GuideController` as a thin DOM adapter over `WorkflowGuide` and connect it to the rendered controls; verify the controller tests pass and no workflow rule is duplicated outside the domain module.

## 4. Accessibility, Safety, and Build Verification

- [x] 4.1 Add or update AAA tests that prove interactive controls expose accessible state, reduced-motion rules are present, and guide content is not injected through raw HTML APIs; verify the focused tests pass after the minimal implementation.
- [x] 4.2 Run `pnpm typecheck`, `pnpm test`, `pnpm build`, and `pnpm check`; verify the generated English page contains the full guide, preserves `/openspec-tutorial/` asset paths, leaves `base-openspec.html` unchanged, and adds no Docker, deployment automation, or non-English locale routes.
