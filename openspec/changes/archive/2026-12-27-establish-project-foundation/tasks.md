# Tasks

## 1. Agent and Design References

- [x] 1.1 Create root `AGENTS.md` in English with the pnpm command table, TDD/AAA obligations, validation expectations, and links to detailed guidance; verify every linked path exists and an agent can find the workflow without entering generated harness directories.
- [x] 1.2 Create `docs/design-directives.md` with RFC 2119 directives for YAGNI, Astro boundaries, pragmatic classes, Solarized Dark, accessibility, safe text rendering, minimal client JavaScript, and future localization; verify it contains no untranslated normative prose or contradictory permissive wording.

## 2. Reproducible Toolchain

- [x] 2.1 Declare Node.js 24 and pnpm 12.31.0, install compatible Astro, `@astrojs/check`, TypeScript, and Vitest development dependencies, and add the exact scripts from design.md; verify `pnpm install --frozen-lockfile` succeeds with the updated manifest and lockfile.
- [x] 2.2 Configure strict TypeScript and Vitest's Node environment without adding a DOM library; verify both tools load their configuration successfully.

## 3. TDD Baseline and Static Astro Scaffold

- [x] 3.1 Write AAA-structured tests for repository-base path joining and the declared Astro `site`/`base` configuration before creating their implementation; run the focused tests and verify they fail for the missing behavior, not because the test harness is broken.
- [x] 3.2 Implement the typed URL helper and static Astro configuration with `site: https://leandjb.github.io` and `base: /openspec-tutorial`; verify the focused tests pass and cover root paths, nested paths, slash normalization, and retention of the repository base.
- [x] 3.3 Add the minimal strict-TypeScript Astro page and base-aware resource links after writing any additional required AAA tests; verify the minimal page builds without altering `base-openspec.html` and that every test retains explicit Arrange, Act, and Assert sections.

## 4. Command and Build Validation

- [x] 4.1 Verify `pnpm test` exits successfully in one-shot mode, `pnpm typecheck` reports no errors, and the watch script maps to interactive Vitest without requiring a browser or global package installation.
- [x] 4.2 Run `pnpm build` and inspect `dist/` to verify it contains a servable static entry point and all internal resource URLs preserve `/openspec-tutorial/`; use `pnpm preview` to verify the generated base-path response and stop the server afterward.
- [x] 4.3 Run `pnpm check` after a frozen-lockfile reinstall and verify type checking, tests, and build all execute successfully; confirm the documentation lists the same commands and no Docker, GitHub Actions, deployment output, or generated dependencies are included as source artifacts.
