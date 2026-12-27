# Design

## Context

See proposal.md - Why. The interface change will establish one shared page composition and English source content. Localization must extend that structure without copying components or loading every locale in the browser. The site will be deployed under `/openspec-tutorial/`, so locale links and alternates must be base-aware.

## Goals / Non-Goals

**Goals:**

- Support `en`, `es`, `it`, and `pt` with one component tree.
- Keep English at the default route and localize the other three under prefixed routes.
- Make missing translations fail validation.
- Preserve identical technical meaning across locales.
- Keep locale switching static and accessible.

**Non-Goals:**

- Do not detect locale from browser settings.
- Do not persist locale choice in cookies or storage.
- Do not introduce runtime translation loading or external translation APIs.
- Do not localize OpenSpec command identifiers, code, or file paths.
- Do not add locale-specific feature differences.

## Decisions

### 1. Use a typed locale registry and per-locale catalogs

Define a locale registry with:

- `code`: `en`, `es`, `it`, `pt`
- `label`: native language name
- `htmlLang`: BCP 47 tag
- `routePrefix`: empty for English, locale code otherwise
- `isDefault`: true only for English

English will export the canonical `GuideContent` type. Spanish, Italian, and Portuguese catalogs will use `satisfies typeof enContent` and be assembled through a typed map. A `Translator` helper will return the full catalog for one locale; it will not implement string-key fallback lookup.

### 2. Generate localized pages from one route template

Use Astro static generation with one page template that receives locale data:

- `src/pages/index.astro` renders English.
- `src/pages/[locale]/index.astro` renders non-default locales from `getStaticPaths()`.

This keeps URLs stable (`/`, `/es/`, `/it/`, `/pt/`) and avoids four near-identical page files. Route generation will only enumerate locales from the registry.

### 3. Keep language switching as plain navigation

The language switcher will render anchors or links to equivalent localized routes, computed with the shared base-path helper. It will mark the current locale with `aria-current="page"` or an equivalent accessible state and include a visible label.

No client-side locale mutation is needed because each route is a complete static page. The switcher will not use automatic redirects.

### 4. Separate localizable prose from technical constants

Catalogs will contain prose, labels, accessibility text, and example explanations. They will not own command IDs, command syntax, file paths, or phase IDs. Technical values continue to come from the domain module.

For rich text, catalogs will use the same typed fragment structure introduced by the interface change. This keeps rendering safe and avoids per-locale HTML.

### 5. Validate parity and metadata with AAA tests

Add Vitest suites that:

- Assert every locale exists and matches the English key structure.
- Assert required fields are non-empty strings or non-empty arrays where applicable.
- Assert route prefixes and output paths for all locales.
- Assert page metadata (`lang`, title/description presence, canonical path, alternates) per locale.
- Assert the language switcher produces base-aware URLs for the default and prefixed locales.

All tests will include explicit `// Arrange`, `// Act`, and `// Assert` sections and be written before the corresponding implementation.

### 6. Treat translation quality as a release check

I will produce complete initial translations for Spanish, Italian, and Portuguese. Because I cannot guarantee native-editor quality, the implementation tasks will include a final terminology review pass focused on OpenSpec terms, commands, and UI consistency. Any ambiguous term will be kept consistent across sections and documented in the catalog only when necessary.

## Risks / Trade-offs

- [Machine-assisted translation may sound unnatural] → Keep terminology consistent, preserve technical tokens unchanged, and review high-visibility UI labels and command explanations before completion.
- [Catalog drift during future edits] → Make English the type contract and require parity tests.
- [Base-path mistakes can break only localized pages] → Test every locale route through the same URL helper.
- [Mixed fallback language would confuse users] → Forbid fallback by type and by tests; fail validation instead.
- [Localized metadata can be forgotten] → Centralize metadata generation in one helper/component and test all locales.

## Migration Plan

1. Complete `migrate-guide-interface` so the shared page and English content model exist.
2. Add failing AAA tests for locale registry, catalog parity, routes, and metadata.
3. Extract the English content into the canonical catalog shape.
4. Add Spanish, Italian, and Portuguese catalogs and locale route generation.
5. Add the language switcher and localized metadata.
6. Run `pnpm typecheck`, `pnpm test`, `pnpm build`, and `pnpm check`.
7. Verify `dist/` contains the default and three localized pages under `/openspec-tutorial/`.

Rollback is a source revert; no published deployment is part of this change.
