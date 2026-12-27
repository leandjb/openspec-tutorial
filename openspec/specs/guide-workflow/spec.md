# guide-workflow Specification

## Purpose

Supplies deterministic workflow navigation and verified, locale-neutral OpenSpec guide data that can be consumed without browser or translation dependencies.

## Requirements

### Requirement: Initial workflow state
The guide workflow SHALL start with the core profile and the initialization phase selected.

#### Scenario: Creating a guide workflow
- **WHEN** a consumer creates the workflow without overrides
- **THEN** the visible phase set belongs to the core profile and `init` is the selected phase

### Requirement: Profile-based phase visibility
The workflow SHALL expose only phases assigned to the active profile, with custom including all core phases and every custom phase verified for the OpenSpec baseline.

#### Scenario: Using the core profile
- **WHEN** the core profile is active
- **THEN** initialization, exploration, proposal, application, update-change, synchronization, and archival are available and custom-only phases are hidden

#### Scenario: Using the custom profile
- **WHEN** the custom profile is active
- **THEN** every core phase remains available and verified custom-only phases also become available in their documented workflow order

### Requirement: Predictable profile changes
Changing profiles SHALL preserve the selected phase when it remains visible and SHALL select initialization when it does not.

#### Scenario: Selected phase remains available
- **GIVEN** a visible core phase is selected
- **WHEN** the user changes between core and custom
- **THEN** that phase remains selected and visible

#### Scenario: Selected phase becomes hidden
- **GIVEN** a custom-only phase is selected
- **WHEN** the user changes to the core profile
- **THEN** initialization becomes the selected phase

### Requirement: Phase selection and navigation
The workflow SHALL support direct phase selection, one-based visible-position selection, circular next/previous navigation, and profile toggling.

#### Scenario: Moving beyond the first or last phase
- **GIVEN** the first or last visible phase is selected
- **WHEN** previous or next navigation passes that boundary
- **THEN** selection wraps to the opposite end of the same visible phase sequence

#### Scenario: Entering a visible numeric position
- **GIVEN** a visible one-based phase position
- **WHEN** that position is selected
- **THEN** the corresponding phase becomes selected without changing its phase identifier

#### Scenario: Entering an invalid position
- **WHEN** a position outside the visible one-based range is requested
- **THEN** the current selection remains unchanged

### Requirement: File-tree mapping
Every phase SHALL resolve to exactly one coherent file-tree snapshot representing the guide state after that phase.

#### Scenario: Selecting phases with equivalent filesystem outcomes
- **WHEN** exploration, application, verification, update-change, synchronization, or archival is selected
- **THEN** its tree respectively reflects the documented initialization, application, application, planning-update, synchronization, or archival state

#### Scenario: Displaying implementation examples
- **WHEN** a tree contains application source examples
- **THEN** it uses Astro and TypeScript filenames rather than React or TSX examples

### Requirement: Versioned command metadata
Phase metadata SHALL declare OpenSpec 1.17.0 as its baseline and SHALL distinguish canonical command names from tool-specific forms.

#### Scenario: Comparing canonical and generated commands
- **WHEN** a consumer reads command metadata
- **THEN** canonical `/opsx:*` names, applicable CLI forms, and configured tool-specific forms are distinguishable rather than conflated

#### Scenario: Reviewing custom-profile commands
- **GIVEN** a custom-profile command is supported by OpenSpec 1.17.0 but is not generated in the current core installation
- **WHEN** a consumer reads its metadata
- **THEN** it remains identified as a valid custom-profile command rather than an unsupported command

### Requirement: Exploration behavior accuracy
The exploration metadata SHALL describe read-only investigation by default and SHALL NOT categorically claim that exploration can never create OpenSpec planning artifacts.

#### Scenario: Capturing an explored decision
- **GIVEN** a user explicitly confirms artifact capture during exploration
- **WHEN** the exploration metadata explains the outcome
- **THEN** it distinguishes planning-artifact capture from application-code implementation

### Requirement: Locale-neutral immutable source data
Phase and tree source data SHALL use stable identifiers and translation keys for prose and SHALL protect consumers from accidental shared-state mutation.

#### Scenario: Requesting localized variations
- **WHEN** the same phase or tree is requested for another language
- **THEN** command values, file paths, phase identifiers, and workflow rules remain unchanged

#### Scenario: Consuming a workflow snapshot
- **WHEN** a consumer receives workflow or tree view data
- **THEN** mutating that view cannot alter subsequent workflow results or shared source definitions
