# Proposal

## Why

The migrated guide must serve English-speaking users by default while also being fully usable in Spanish, Italian, and Portuguese. A dedicated localization module is needed after the shared interface exists so all four languages can share one component tree and one workflow model without duplicating pages or drifting in meaning.

## What Changes

- Add complete locale catalogs for English, Spanish, Italian, and Portuguese using the same typed structure.
- Keep English as the default route at `/openspec-tutorial/` and publish localized routes at `/es/`, `/it/`, and `/pt/` under the same repository base.
- Add an accessible language switcher that navigates between static localized pages and preserves the current section context through ordinary page navigation.
- Localize visible prose, labels, accessibility text, and example explanations while keeping commands, file paths, identifiers, and workflow rules shared.
- Generate locale-aware page metadata, including `lang`, localized titles/descriptions, canonical URLs, and `hreflang` alternates.
- Add Vitest coverage for catalog parity, missing-key prevention, route generation, locale metadata, and language-switch URL correctness using AAA-structured tests and TDD.
- Create the initial Spanish, Italian, and Portuguese translations as part of implementation; the catalogs MUST remain structurally complete before release.
- Exclude automatic locale detection, cookie/storage persistence, machine-translation services, runtime translation fetching, and untranslated fallback mixing.

## Capabilities

### New Capabilities

- `guide-localization`: Provides complete static English, Spanish, Italian, and Portuguese guide experiences through shared components and typed locale catalogs.

### Modified Capabilities

None.

## Impact

- Adds locale catalog modules, locale route generation, language metadata, and a language switcher to the Astro interface.
- Depends on `development-workflow`, `guide-workflow`, and `migrate-guide-interface`.
- Produces four static localized pages in `dist/` for the same guide.
- Requires careful translation review for technical terminology, but keeps command semantics identical across languages.
- Does not add Docker, deployment automation, backend services, or new guide features beyond localization.
