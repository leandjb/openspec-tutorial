# guide-localization Specification

## Purpose

Delivers a complete, locale-consistent guide experience in English, Spanish, Italian, and Portuguese using shared components and static routes.

## Requirements

### Requirement: Complete locale catalogs
The system SHALL provide complete English, Spanish, Italian, and Portuguese catalogs that satisfy the same typed content contract.

#### Scenario: Validating catalog completeness
- **WHEN** locale catalogs are validated
- **THEN** every supported locale contains every required key and no locale is missing a required section

#### Scenario: Adding a new localized field
- **WHEN** a new user-visible field is added to the locale contract
- **THEN** build or test validation fails until all supported locales provide that field

### Requirement: Default and localized static routes
The system SHALL publish English at the default route and Spanish, Italian, and Portuguese at locale-prefixed routes under the configured repository base.

#### Scenario: Building localized routes
- **WHEN** the site is built for repository-base hosting
- **THEN** the output contains the default English page and localized pages for `es`, `it`, and `pt` under `/openspec-tutorial/`

#### Scenario: Requesting an unsupported locale route
- **WHEN** a route outside the supported locale set is generated or requested through internal locale data
- **THEN** build or test validation fails rather than producing a partially localized page

### Requirement: Accessible language switching
The interface SHALL provide an accessible language switcher that links to equivalent localized pages.

#### Scenario: Switching language
- **WHEN** a visitor activates a language option
- **THEN** the browser navigates to the equivalent localized route and the page language metadata matches the selected locale

#### Scenario: Using assistive technology
- **WHEN** a screen reader or keyboard user encounters the language switcher
- **THEN** the control exposes its purpose and the current language is identifiable

### Requirement: Shared semantics across locales
Localized pages SHALL preserve identical workflow behavior and technical command meaning across all supported languages.

#### Scenario: Comparing localized workflow content
- **WHEN** the same phase is viewed in different locales
- **THEN** phase identity, command identifiers, file paths, and workflow rules are identical while prose is localized

#### Scenario: Rendering translated text
- **WHEN** localized content is rendered
- **THEN** no untranslated fallback text is mixed into the page and no raw HTML injection is required

### Requirement: Locale-aware metadata
Each localized page SHALL expose correct language and alternate metadata for search engines and browsers.

#### Scenario: Inspecting page metadata
- **WHEN** a localized page is generated
- **THEN** its `html lang`, title, description, canonical path, and `hreflang` alternates correspond to that locale and the repository base

### Requirement: AAA-structured localization verification
Automated localization tests SHALL contain explicit Arrange, Act, and Assert sections and SHALL follow red-green-refactor for each new localization behavior or defect fix.

#### Scenario: Adding a localization rule
- **WHEN** a contributor adds locale-routing, catalog, or metadata behavior
- **THEN** a failing AAA-structured test is observed before implementation and the relevant suite passes after the minimal implementation
