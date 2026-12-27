# Tasks

## 1. Locale Contract Tests

- [x] 1.1 Add failing AAA tests for the locale registry, catalog parity, non-empty required fields, and unsupported-locale rejection; run the focused tests and verify they fail before the locale modules exist.
- [x] 1.2 Implement the typed locale registry and English catalog contract with no silent fallback behavior; verify the contract tests pass and every test keeps explicit Arrange, Act, and Assert sections.

## 2. Complete Translations

- [x] 2.1 Add failing AAA tests that require complete Spanish, Italian, and Portuguese catalogs covering the full guide content; run the focused tests and verify they fail before the translations are added.
- [x] 2.2 Create the Spanish, Italian, and Portuguese catalogs with aligned technical meaning and unchanged command/path tokens; verify catalog parity tests pass and no locale mixes untranslated fallback content.

## 3. Routes, Switcher, and Metadata

- [x] 3.1 Add failing AAA tests for default/prefixed route generation, language-switch URLs, `html lang`, canonical paths, and `hreflang` alternates under `/openspec-tutorial/`; run the focused tests and verify they fail before implementation.
- [x] 3.2 Implement localized Astro routes, the language switcher, and locale-aware metadata using shared components and the base-path helper; verify the routing and metadata tests pass and only one page composition is used.

## 4. Build and Quality Verification

- [x] 4.1 Add or update AAA tests that prove localized pages keep identical workflow identifiers and render translated content without raw HTML injection; verify the focused tests pass after the minimal implementation.
- [x] 4.2 Run `pnpm typecheck`, `pnpm test`, `pnpm build`, and `pnpm check`; verify `dist/` contains `/`, `/es/`, `/it/`, and `/pt/` pages with correct base-aware links and no English fallback leakage in localized pages.
- [x] 4.3 Perform a terminology review pass for OpenSpec commands and high-visibility UI labels across all four catalogs and record any intentional translation choices in the catalog comments or change notes; verify the review leaves command identifiers unchanged.
