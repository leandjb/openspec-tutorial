# Spec Delta

## ADDED Requirements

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
