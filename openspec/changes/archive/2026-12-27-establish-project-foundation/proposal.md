# Proposal

## Why

The repository contains a reference HTML document and an OpenSpec installation, but it lacks shared agent directives, an executable web toolchain, and a testing contract. Establishing these foundations first will make the subsequent domain, interface, and localization changes reproducible and prevent inconsistent implementation or testing practices.

## What Changes

- Add a root `AGENTS.md` that gives agent harnesses concise project architecture, contribution, security, performance, internationalization, and validation directives.
- Add `docs/design-directives.md` as the canonical design reference for Solarized Dark, Astro component boundaries, pragmatic TypeScript classes, YAGNI, accessible interaction, and safe content rendering.
- Document the supported `pnpm` commands and the required red-green-refactor workflow in the agent reference material.
- Establish an executable Astro and TypeScript scaffold with a minimal page used only to validate the toolchain.
- Add Vitest and a small initial test suite that demonstrates explicit Arrange, Act, and Assert sections.
- Add scripts for development, static production builds, local preview, one-shot tests, watch-mode tests, Astro/TypeScript checks, and the complete validation sequence.
- Configure static output for `https://leandjb.github.io/openspec-tutorial/` with site `/` and repository-base-aware URL handling suitable for later manual publication from a deployment branch.
- Pin dependency resolution through the existing pnpm lockfile and define the supported runtime/package-manager toolchain.
- Keep `base-openspec.html` unchanged as the migration reference.
- Exclude Docker, React, deployment automation, production publishing, feature components, and localization content from this change.

## Capabilities

### New Capabilities

- `development-workflow`: Defines the repository's agent-operable development directives, executable pnpm commands, static Astro/Vitest toolchain, and mandatory TDD with AAA-structured tests.

### Modified Capabilities

None.

## Impact

- Creates `AGENTS.md`, `docs/design-directives.md`, Astro/TypeScript/Vitest configuration, a minimal `src/` scaffold, and initial tests.
- Updates `package.json`, `pnpm-lock.yaml`, and runtime/toolchain metadata.
- Adds development dependencies for Astro, Astro type checking, TypeScript, Vitest, and only any DOM environment required by the initial tests.
- Establishes `dist/` as the static build artifact without publishing it or adding GitHub Actions.
- Provides the commands and directives consumed by `implement-guide-domain`, `migrate-guide-interface`, and `localize-guide`.
