# AGENTS.md

Normative guidance for agents and contributors working in this repository.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT, and MAY are to be interpreted as described in RFC 2119.

## Project

This repository builds a static OpenSpec tutorial guide with Astro and TypeScript, verifies it with Vitest, and publishes it manually from a deployment branch at `https://leandjb.github.io/openspec-tutorial/`.

- `base-openspec.html` is a read-only migration reference. It MUST NOT be modified.
- The production build MUST remain static. No server runtime, backend, Docker service, or deployment automation is part of this project.
- Normative artifacts MUST be written in English.

## Commands

| Command | Responsibility |
| --- | --- |
| `pnpm dev` | Start Astro development with hot reload |
| `pnpm build` | Generate the static production site in `dist/` |
| `pnpm preview` | Preview the generated site locally |
| `pnpm test` | Run Vitest once and return a CI-compatible exit code |
| `pnpm test:watch` | Run Vitest interactively |
| `pnpm typecheck` | Run Astro and TypeScript checks without emitting files |
| `pnpm check` | Run type checking, one-shot tests, and the production build in sequence |

Install dependencies with `pnpm install --frozen-lockfile`. Dependency resolution MUST come from the committed lockfile; you MUST NOT edit `pnpm-lock.yaml` by hand.

The supported toolchain is Node.js 24 and pnpm 12.31.0.

## Validation

- You MUST run `pnpm check` after relevant changes.
- You MUST report unresolved failures. You MUST NOT hide, skip, disable, or bypass a failing check to make a change appear complete.
- You MUST stop any development or preview server you start before finishing your work.

## Test-Driven Development

- Every new behavior and every bug fix MUST follow red-green-refactor: observe a meaningful failing test first, implement the smallest change that makes it pass, then refactor while the suite stays green.
- Every automated test MUST contain explicit `// Arrange`, `// Act`, and `// Assert` sections in that order, including when a section is brief.
- Each test MUST verify one primary behavior and MUST assert behavior rather than snapshotting generated HTML.
- Tests live under `tests/`.

## Architecture

- Astro components MUST stay presentational. Page composition MUST be centralized in one entry component that passes narrow props to focused section components.
- Workflow rules MUST live in the framework-independent domain module under `src/domain/guide/`. Components and browser controllers MUST NOT duplicate or re-derive them.
- Technical data (command identifiers, file paths, phase identifiers, version metadata) MUST stay locale-neutral and MUST NOT be translated.
- Browser behavior MUST live in a thin controller that delegates state decisions to the domain module.

## Security and Content Safety

- Guide content MUST be rendered as plain text or typed structured nodes. You MUST NOT interpolate translated or externally sourced content as raw HTML, and you MUST NOT use `innerHTML` or `set:html` for guide content.
- Secrets MUST NOT be committed.

## Performance

- The site MUST be static HTML by default. Client-side JavaScript MUST be limited to behavior that cannot be expressed as static content.
- You MUST NOT load external font or analytics scripts. Web fonts, if ever added, MUST be self-hosted and subsetted.

## Internationalization

- English is the canonical source content. Locale-specific prose MUST live in typed locale catalogs, not in components.
- Components MUST NOT hardcode locale-specific logic or duplicate pages per locale.
- Missing translations MUST fail validation. Silent fallback to another language MUST NOT be implemented.

## Base Path

- Internal links and asset references MUST be produced through the shared base-path URL helper so that they resolve under `/openspec-tutorial/`.
- You MUST NOT hardcode root-relative `/` URLs in components or pages.

## Design Reference

Detailed visual, structural, accessibility, and rendering rules live in [docs/design-directives.md](docs/design-directives.md). That document is the canonical design directive; this file MUST NOT restate or contradict it.
