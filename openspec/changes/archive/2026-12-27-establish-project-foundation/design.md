# Design

## Context

See proposal.md - Why. The current package manifest only installs OpenSpec and exposes a placeholder failing test script. Node.js 24.24.0 and pnpm 12.31.0 are active locally. The existing `.gitignore` already excludes `dist/`, `.astro/`, dependencies, and local harness state. `base-openspec.html` is an ignored migration reference and MUST NOT be changed.

## Goals / Non-Goals

**Goals:**

- Make agent guidance discoverable from one stable root entry point.
- Make every supported development action executable through pnpm.
- Establish a strict, minimal Astro and Vitest baseline on Node.js 24.
- Make the `/openspec-tutorial/` deployment base part of the first build, not a late deployment fix.
- Provide a concrete AAA example that later modules can follow.

**Non-Goals:**

- Do not create production guide components or translate content.
- Do not add Docker, GitHub Actions, a backend, a UI framework, or a deployment helper.
- Do not create separate copies of guidance for individual agent vendors.
- Do not add coverage thresholds or browser-based end-to-end tooling yet.

## Decisions

### 1. Use one root agent entry point and one canonical design directive

Create `AGENTS.md` at the repository root and link to `docs/design-directives.md`. `AGENTS.md` will contain the operational command table, validation expectations, and concise links; the design document will contain detailed rules. This avoids duplicating instructions across `.agents/`, `.claude/`, and other generated or tool-specific directories.

The documents will be authored in English. RFC 2119 keywords will distinguish binding requirements from explanatory prose. The design directive will define:

- Component-owned presentation and shared content/data boundaries.
- Classes only for stateful behavior or cohesive rules, not passive data records.
- Solarized Dark tokens and contrast expectations.
- Static HTML by default and client JavaScript only where interaction requires it.
- Plain-text rendering for translated or externally sourced content; no raw-HTML interpolation pattern.
- Accessible focus, keyboard, reduced-motion, and language semantics.
- YAGNI and the prohibition on unrequested features or abstractions.

### 2. Establish a minimal executable Astro scaffold

Use Astro static output, strict TypeScript, and one minimal page that proves configuration and asset generation. Use the active Node.js major in `.nvmrc` and runtime metadata, retain pnpm 12.31.0, and update the lockfile through pnpm rather than manual edits.

Astro configuration will declare:

- `site: https://leandjb.github.io`
- `base: /openspec-tutorial`
- Static build output in `dist/`

A small typed URL helper will centralize joining application paths to the configured base. It provides meaningful initial behavior for Vitest and will be reused by future language navigation. Root-relative application paths MUST NOT bypass the helper with hardcoded `/` URLs.

### 3. Keep the command surface small and composable

Provide these exact scripts:

| Script | Command responsibility |
| --- | --- |
| `pnpm dev` | Start Astro development with hot reload |
| `pnpm build` | Generate the static production site |
| `pnpm preview` | Preview the generated site locally |
| `pnpm test` | Run Vitest once and return a CI-compatible exit code |
| `pnpm test:watch` | Run Vitest interactively |
| `pnpm typecheck` | Run Astro and TypeScript checks without emitting files |
| `pnpm check` | Run type checking, one-shot tests, and the production build in sequence |

`AGENTS.md` will direct contributors to run `pnpm check` after relevant changes and to report unresolved failures rather than hiding or bypassing them.

### 4. Demonstrate TDD and AAA with meaningful baseline tests

Start with tests for base-path joining and the Astro configuration contract. Each test will contain literal `// Arrange`, `// Act`, and `// Assert` section markers in that order. Follow red-green-refactor by running and observing the tests fail before adding the implementation, then rerun through `pnpm check`.

Use Vitest's Node environment for the initial pure logic and configuration tests. Add a DOM environment only when a later interaction test needs one; do not install one preemptively. Place tests under `tests/` and use descriptive behavior names rather than snapshots of generated HTML.

### 5. Keep dependency and runtime validation reproducible

Install Astro, `@astrojs/check`, TypeScript, and Vitest as development dependencies using pnpm. Commit the resulting manifest and lockfile changes. The documented clean install command will use frozen lockfile resolution. Dependency versions will be selected compatibly with Node.js 24 and recorded exactly by the lockfile.

## Risks / Trade-offs

- [Foundation scripts precede the real application] → Keep the initial page deliberately minimal and replace it in the interface change rather than adding provisional product behavior.
- [AAA markers could become ceremonial] → Require meaningful assertions and one primary behavior per test; reviewers MUST reject tests that merely contain comments without verifying behavior.
- [A new toolchain release could conflict with Node.js 24] → Resolve compatible versions through pnpm, retain the lockfile, and run the complete clean-install and build sequence.
- [Base-path rules may still be bypassed in later components] → Reuse the typed helper and add interface and localization tests for root and repository-base URLs.
- [Documentation can drift from practice] → Keep directives concise, link rather than duplicate them, and update them whenever the command or architecture contract changes.

## Migration Plan

1. Add the normative references and define the command contract.
2. Write the initial AAA tests and observe their intended failures.
3. Add the minimal Astro/Vitest scaffold and iterate until `pnpm check` passes.
4. Reinstall from the frozen lockfile and repeat validation.
5. Leave `dist/` unpublished for the later manual deployment-branch workflow.

Rollback only requires reverting the foundation changes; no production content, external service, or deployment branch is modified.
