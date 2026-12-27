# guide-interface Specification

## Purpose

Provides a static, accessible, Solarized Dark guide interface that renders the corrected OpenSpec 1.17.0 workflow through shared components and tested domain state.

## Requirements

### Requirement: Complete static guide rendering
The application SHALL render the full guide as static HTML with the existing sections: header, profile selector, phase flow, phase detail, file tree, complete flows, file inventory, specification guide, and cheatsheet.

#### Scenario: Visiting the English guide route
- **WHEN** a visitor loads the default guide page
- **THEN** every existing guide section is present with English content and no server runtime is required to read it

#### Scenario: Rendering without client interaction
- **WHEN** the page is loaded before any client-side interaction runs
- **THEN** the selected phase detail and file tree are visible for the initial workflow state

### Requirement: Preserved workflow interactions
The interface SHALL preserve phase selection, profile switching, file-tree updates, and keyboard navigation by using the tested workflow domain rules.

#### Scenario: Selecting a phase control
- **WHEN** a visitor activates a visible phase control
- **THEN** the phase detail and file tree update to that phase without reloading the page

#### Scenario: Changing profile
- **WHEN** a visitor changes the active profile
- **THEN** the visible phase controls update and the selected phase follows the domain fallback rule

#### Scenario: Using keyboard navigation
- **WHEN** focus is not inside an editable or text-entry control and the visitor uses the supported arrow, number, or profile shortcut keys
- **THEN** the interface applies the corresponding workflow action and does not block normal typing in editable controls

### Requirement: Solarized Dark accessible presentation
The interface SHALL apply Solarized Dark design tokens and SHALL remain perceivable and operable through semantic structure and visible focus states.

#### Scenario: Rendering interactive controls
- **WHEN** a visitor navigates by keyboard or assistive technology
- **THEN** profile and phase controls expose their state, show visible focus, and remain distinguishable without relying on color alone

#### Scenario: Preferring reduced motion
- **GIVEN** the visitor has requested reduced motion
- **WHEN** the guide renders or updates
- **THEN** nonessential motion is reduced or disabled

### Requirement: Corrected OpenSpec 1.17.0 content
The rendered guide content SHALL reflect OpenSpec 1.17.0 and SHALL correct outdated or misleading workflow information from the reference HTML.

#### Scenario: Reviewing versioned command content
- **WHEN** a visitor reads command and workflow guidance
- **THEN** the page identifies OpenSpec 1.17.0 and presents canonical, CLI, and tool-specific command forms without inventing unsupported commands

#### Scenario: Reviewing exploration and implementation examples
- **WHEN** a visitor reads the exploration or implementation sections
- **THEN** exploration is described as read-only by default with confirmed planning-artifact capture only, and implementation examples use Astro and TypeScript paths rather than React TSX paths

### Requirement: Safe content rendering
The interface MUST render guide content as text or structured data nodes and MUST NOT inject untrusted or translated strings as raw HTML.

#### Scenario: Rendering content containing markup-like characters
- **WHEN** guide content includes code, angle brackets, quotes, or markup-like text
- **THEN** the characters are displayed as content and are not executed as HTML

### Requirement: Repository-base-safe asset and navigation URLs
Internal links and asset references rendered by the interface SHALL resolve under the configured `/openspec-tutorial/` base path.

#### Scenario: Building for GitHub Pages project hosting
- **WHEN** the site is built for `https://leandjb.github.io/openspec-tutorial/`
- **THEN** internal navigation and static assets resolve under `/openspec-tutorial/` rather than the domain root

### Requirement: AAA-structured interface verification
Automated interface behavior tests SHALL contain explicit Arrange, Act, and Assert sections and SHALL follow red-green-refactor for each new behavior or defect fix.

#### Scenario: Adding an interface behavior
- **WHEN** a contributor adds or changes an interface behavior
- **THEN** a failing AAA-structured test is observed before implementation and the relevant suite passes after the minimal implementation

### Requirement: Minimal client-side JavaScript
The interface SHALL ship client-side JavaScript only for behavior that cannot be expressed as static content.

#### Scenario: Inspecting the delivered page
- **WHEN** the built guide is reviewed
- **THEN** static sections contain no hydration-only placeholders and interactive scripts are limited to workflow controls

### Requirement: Mobile command table containment
The guide SHALL preserve the command-naming table's semantic columns on narrow screens while confining horizontal scrolling to the table region.

#### Scenario: Viewing the command table on a narrow screen
- **WHEN** a visitor views the command-naming section at a viewport too narrow to show all columns
- **THEN** the page itself does not scroll horizontally and the visitor can reach every table column by scrolling the table region

### Requirement: Mobile phase detail fit
The phase-detail panel SHALL keep its content within the viewport on narrow screens, including long inline code fragments.

#### Scenario: Viewing a phase with long code on mobile
- **WHEN** a visitor views phase details at a narrow viewport
- **THEN** the panel content wraps or reflows without creating horizontal page overflow

### Requirement: Responsive phase and file-tree containment
The phase detail and file tree cards SHALL remain within the viewport at mobile, tablet, and desktop widths without causing horizontal overflow in the guide document.

#### Scenario: Viewing the cards at any viewport width
- **WHEN** a visitor views the guide at mobile, tablet, or desktop viewport widths
- **THEN** the phase detail card and file tree card remain within the viewport and the guide document does not scroll horizontally

#### Scenario: Viewing long phase-detail content
- **WHEN** phase details contain long text or inline code at any viewport width
- **THEN** the content wraps or reflows within the phase detail card

#### Scenario: Viewing long file-tree entries
- **WHEN** file-tree paths or annotations exceed the available card width
- **THEN** horizontal scrolling is confined to the tree content region while the card and guide document remain within the viewport

### Requirement: Localized OpenSpec version comparison
The guide SHALL provide a static comparison of OpenSpec 1.17.0 and 2.4.2 after the existing cheatsheet and before the footer in every supported locale.

#### Scenario: Comparing workflow commands and skills
- **WHEN** a visitor reads the comparison table
- **THEN** it maps the 1.17.0 slash commands to their 2.4.2 skills and distinguishes removed generated command files from the retained terminal CLI

#### Scenario: Comparing CLI and setup changes
- **WHEN** a visitor reads the comparison table
- **THEN** it identifies 2.4.2 CLI additions, CLI commands already deprecated in 1.17.0, and the behavior of `.agent` versus `.agents/skills`, including the roles of `openspec init` and `openspec update`

#### Scenario: Viewing the comparison in a localized route
- **WHEN** a visitor opens the comparison in English, Spanish, Italian, or Portuguese
- **THEN** its prose is localized while version numbers, command names, workflow identifiers, and paths retain identical technical meaning

#### Scenario: Viewing the comparison on a narrow screen
- **WHEN** a visitor views the version comparison at a viewport too narrow to show all columns
- **THEN** the page itself does not scroll horizontally and every column is reachable within the comparison table region
