# development-workflow Specification

## Purpose

Provides a reproducible development workflow and shared directives so contributors and agent harnesses can build, validate, and evolve the guide consistently.

## Requirements

### Requirement: Agent reference documentation
The repository SHALL provide root agent guidance and a linked canonical design directive covering architecture, styling, accessibility, safe rendering, performance, testing, and validation.

#### Scenario: Agent reads repository guidance
- **GIVEN** an agent harness begins work in the repository
- **WHEN** it reads the root `AGENTS.md`
- **THEN** it can locate the pnpm command reference and the canonical design directive without searching generated dependency or harness directories

#### Scenario: Contributor needs design constraints
- **WHEN** a contributor opens the canonical design directive
- **THEN** it finds normative guidance for Solarized Dark, component boundaries, pragmatic classes, YAGNI, accessibility, content safety, and client-side JavaScript limits

### Requirement: English normative artifacts
Project directives, planning artifacts, and normative contributor references SHALL be written in English and SHALL use RFC 2119 keywords for binding requirements.

#### Scenario: Reviewing a binding requirement
- **WHEN** a reviewer reads a binding project requirement or directive
- **THEN** it is written in English and expresses its obligation with the appropriate RFC 2119 keyword

### Requirement: Executable pnpm workflow
The project SHALL provide pnpm commands for development, build, preview, one-shot tests, watch tests, Astro and TypeScript checks, and complete validation.

#### Scenario: Complete validation succeeds
- **GIVEN** all checks, tests, and the production build pass
- **WHEN** a contributor runs the complete validation command
- **THEN** each validation stage runs and the command exits successfully

#### Scenario: Complete validation detects failure
- **GIVEN** any validation stage fails
- **WHEN** a contributor runs the complete validation command
- **THEN** the command exits unsuccessfully and the failure remains visible

### Requirement: Repository-base-aware static build
The production build SHALL emit a static `dist/` site configured for `https://leandjb.github.io/openspec-tutorial/` without requiring a server runtime.

#### Scenario: Building the project site
- **WHEN** a contributor runs the production build
- **THEN** `dist/` contains the deployable site and generated internal resource URLs preserve the `/openspec-tutorial/` base path

#### Scenario: Preparing a deployment branch
- **GIVEN** a successful production build
- **WHEN** a contributor prepares the static deployment branch
- **THEN** no Astro server, Docker service, backend, secrets, or runtime package installation is required to serve the generated files

### Requirement: Reproducible dependencies
Dependency installation SHALL be reproducible from the committed pnpm lockfile and the repository SHALL declare its supported Node.js and pnpm toolchain.

#### Scenario: Restoring the development environment
- **GIVEN** the committed manifest and lockfile
- **WHEN** a contributor installs dependencies with the documented pnpm command
- **THEN** pnpm uses the declared package-manager and dependency resolution without updating the lockfile unexpectedly

### Requirement: Test-driven development protocol
Every new behavior or bug fix SHALL follow red-green-refactor: a meaningful failing test MUST precede its implementation, the smallest implementation MUST make it pass, and refactoring MUST occur only while tests remain green.

#### Scenario: Adding behavior
- **GIVEN** a requested behavior that does not exist
- **WHEN** a contributor implements it
- **THEN** the contributor first observes the new test fail for the intended reason, then implements the behavior, and then observes the complete relevant test suite pass

#### Scenario: Fixing a defect
- **GIVEN** a reproducible defect
- **WHEN** a contributor fixes it
- **THEN** a regression test reproducing that defect fails before the fix and passes afterward

### Requirement: AAA test structure
Every automated test SHALL contain explicit, visually identifiable Arrange, Act, and Assert sections and SHALL verify one primary behavior.

#### Scenario: Reviewing any automated test
- **WHEN** a reviewer inspects an automated test
- **THEN** the test identifies `Arrange`, `Act`, and `Assert` sections in execution order, including when its setup or assertion is brief

#### Scenario: Refactoring existing tests
- **WHEN** a contributor changes an existing automated test
- **THEN** the test retains explicit AAA sections and the complete relevant suite remains executable
