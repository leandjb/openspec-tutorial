# Design Directives

Canonical design directive for this repository. `AGENTS.md` links here and MUST NOT contradict this document.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT, and MAY are to be interpreted as described in RFC 2119.

## 1. Scope and YAGNI

- You MUST implement only what a change or task specifies.
- You MUST NOT add unrequested features, abstractions, configuration options, or dependencies.
- You MUST NOT design for hypothetical future requirements. Three similar lines of code are preferable to a premature abstraction.
- You MUST NOT add backwards-compatibility shims for code that is no longer used; unused code MUST be deleted.

## 2. Astro Component Boundaries

- Components MUST be presentational: they receive props and render markup.
- Page composition MUST be centralized in one entry component that owns section order and passes narrow props to focused section components.
- Components MUST NOT import locale catalogs, compute workflow transitions, or read browser state.
- Sections MUST be split along existing visual boundaries. You MUST NOT atomize markup into arbitrary fragments.
- Static sections MUST remain plain Astro components with no client script.

## 3. Pragmatic TypeScript Classes

- Classes MUST be used only for stateful behavior or cohesive rules.
- Passive data records MUST be plain readonly TypeScript types, not classes.
- You MUST NOT introduce a class hierarchy, a generic state-management framework, or a deep-clone library to solve a local problem.
- Mutable state MUST be encapsulated. Consumers MUST receive immutable snapshots or frozen views.

## 4. Solarized Dark Visual System

- Global styles MUST define Solarized base and accent tokens and map existing visual roles to them.
- Body text SHOULD prefer `base0`/`base1` on dark surfaces. Muted text and accents MUST remain legible against the dark background.
- The information architecture and responsive breakpoints of the reference guide MUST be preserved.
- Focus outlines MUST remain visible against dark surfaces.
- Motion MUST respect `prefers-reduced-motion`.

## 5. Accessibility

- Interactive controls MUST expose accessible state through semantic attributes such as `aria-current`, `aria-pressed`, or equivalent.
- Every interaction MUST be operable by keyboard.
- Keyboard shortcuts MUST be ignored when focus is inside `input`, `textarea`, `select`, or content-editable elements.
- Document language MUST be declared, and localized pages MUST declare their own language.
- Initial state MUST be rendered by Astro so the page is meaningful before client JavaScript runs.

## 6. Safe Content Rendering

- Rich text MUST be represented as typed fragments (plain text, emphasis, inline code) and rendered as text nodes or Astro markup.
- You MUST NOT use `innerHTML`, `set:html`, or any raw-HTML interpolation for guide, translated, or externally sourced content.
- Commands, file paths, and code samples MUST be plain text data rendered inside `code` or `pre` elements.
- Tests MUST assert structure rather than string concatenation of markup.

## 7. Client-Side JavaScript

- The site MUST be static HTML by default.
- Client JavaScript MUST exist only for behavior that cannot be expressed as static content, and MUST live in a thin controller that delegates rules to the domain module.
- Browser code MUST NOT access the network, storage, or shell at runtime.

## 8. Base-Path-Aware URLs

- Internal links and asset references MUST be built with the shared base-path URL helper.
- Root-relative `/` URLs MUST NOT be hardcoded in pages or components.
- The configured repository base MUST be preserved in generated output.

## 9. Localization Readiness

- Locale-neutral technical data MUST stay in the domain module: command identifiers, command syntax, file paths, phase identifiers, and version metadata.
- Localizable prose, labels, accessibility text, and example explanations MUST live in typed locale catalogs.
- English MUST be the canonical source content and the type contract for other locales.
- Locale selection MUST be plain static navigation between complete pages. Automatic locale detection, cookie or storage persistence, runtime translation fetching, and mixed-language fallback MUST NOT be implemented.
- Missing translations MUST fail validation.

## 10. Testing and Validation

- Every new behavior or bug fix MUST follow red-green-refactor.
- Every test MUST contain explicit `// Arrange`, `// Act`, and `// Assert` sections in execution order.
- A test MUST verify one primary behavior and MUST fail for the intended reason before implementation exists.
- Tests MUST NOT snapshot generated HTML. Descriptive behavior names are REQUIRED.
- Pure logic and configuration tests MUST run in Vitest's Node environment. A DOM environment MUST be added only when a test genuinely requires `document` or browser events.
- Reviewers MUST reject tests that contain AAA markers without meaningful assertions.
