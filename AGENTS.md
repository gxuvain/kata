# AGENTS Guide

This file documents how coding agents should work in this repository.
It is based on the current workspace configuration and source code.

## Repository Snapshot

- Package manager: `pnpm@10.15.0`
- Language: TypeScript
- Module system: ESM (`"type": "module"`)
- Workspace layout: `packages/*` and `apps/*`
- Core library package: `@kata/core`
- App package currently present: `@kata/playground`
- Lint stack: ESLint with `@antfu/eslint-config`
- TS base config: `tsconfig.base.json`
- No dedicated test runner is configured yet.

## Rules Files Check

- `.cursor/rules/`: not found
- `.cursorrules`: not found
- `.github/copilot-instructions.md`: not found
- Therefore, no additional Cursor/Copilot rule files apply right now.

## Install And Bootstrap

- From repo root, install dependencies with:
- `pnpm install`
- Install should be run after changing workspace package manifests.

## Root-Level Commands

- Build all workspaces that expose a build script:
- `pnpm build`
- Typecheck all workspaces that expose a typecheck script:
- `pnpm typecheck`
- Run all workspace tests where present:
- `pnpm test`
- Run lint from the root:
- `pnpm lint`
- Apply lint fixes:
- `pnpm lint:fix`

## Important Command Note

- Root `dev` script currently has a typo: `--if-pressent`.
- Prefer explicit filtered dev commands for now.
- Example:
- `pnpm --filter @kata/playground dev`

## Package-Scoped Commands

- Build core package:
- `pnpm --filter @kata/core build`
- Typecheck core package:
- `pnpm --filter @kata/core typecheck`
- Build playground app:
- `pnpm --filter @kata/playground build`
- Typecheck playground app:
- `pnpm --filter @kata/playground typecheck`
- Run playground dev server:
- `pnpm --filter @kata/playground dev`
- Preview playground production build:
- `pnpm --filter @kata/playground preview`

## Test Commands (Current State)

- There are no test files and no test framework dependency configured.
- `pnpm test` currently succeeds only where a `test` script exists.
- No package currently defines a `test` script.
- Single-test execution is therefore not available yet.

## Single Test Guidance (When Tests Are Added)

- Add a runner first (recommended: Vitest for TS + Vite alignment).
- Add package-level `test` script.
- Preferred filtered invocation pattern:
- `pnpm --filter <package-name> test`
- Typical single-file pattern once Vitest is installed:
- `pnpm --filter <package-name> test -- path/to/file.test.ts`
- Typical single-test-name pattern once Vitest is installed:
- `pnpm --filter <package-name> test -- -t "test name"`

## Formatting And Linting Rules

- Indentation: 2 spaces.
- String quotes: double quotes.
- Follow ESLint output exactly.
- Avoid manual formatting drift from existing files.
- Keep trailing commas where current style uses them.
- Keep semicolon usage consistent with existing code (currently no semicolons).

## Import Conventions

- Use ESM imports/exports only.
- Prefer `import type` for type-only imports.
- Keep imports minimal and explicit.
- Prefer package import boundaries (`@kata/core`) in apps.
- Use relative imports inside a package (`./element`, `./runtime`).
- Do not introduce deep cross-package relative paths.

## TypeScript Conventions

- Prefer `type` aliases over `interface`.
- This is enforced by `ts/consistent-type-definitions`.
- Avoid `any`; use concrete unions/generics instead.
- Model state and messages with explicit discriminated unions.
- Keep function signatures explicit where non-trivial.
- Keep generic parameters meaningful (`Model`, `Msg`).
- Respect `moduleResolution: "Bundler"` in TS configs.

## Naming Conventions

- Types: `PascalCase` (`Model`, `Msg`, `VNode`).
- Variables/functions: `camelCase` (`update`, `view`, `dispatch`).
- Constants: `camelCase` unless true global constants.
- Message discriminants: string literals in `PascalCase` (e.g. `"Increment"`).
- Package names: scoped and kebab-case (`@kata/core`, `@kata/playground`).

## Code Organization

- Keep `packages/core` framework/runtime focused.
- Keep apps as consumers/demos of package APIs.
- Re-export public API from `packages/core/src/index.ts`.
- Avoid importing from internal files across package boundary.

## Error Handling Guidance

- Prefer early returns for invalid runtime conditions.
- In browser runtime paths, avoid throwing for recoverable mount errors.
- Log actionable warnings with enough context.
- Keep warning/error text concise and user-facing.
- Preserve deterministic behavior after errors when possible.

## DOM And Runtime Patterns

- Treat `VNode` rendering as pure transformation.
- Keep event wiring explicit via `on*` props.
- Avoid hidden side effects during view creation.
- Keep update loop deterministic: `Model + Msg -> Model`.
- Keep mount selector configurable via `app` options.

## Agent Editing Behavior

- Make minimal, targeted edits.
- Do not refactor unrelated areas while implementing a task.
- Keep file structure and naming stable unless task requires change.
- Update docs when command behavior or package layout changes.
- If adding tooling, wire it through root and package scripts.

## Validation Checklist For Agents

- Run `pnpm install` if dependencies changed.
- Run `pnpm typecheck` after TS changes.
- Run `pnpm build` after API/runtime/build config changes.
- Run `pnpm lint` when style-sensitive files changed.
- If tests are introduced, run package tests and root `pnpm test`.

## Preferred Change Sequence

- 1) Update source code.
- 2) Update package scripts/config if needed.
- 3) Run targeted package checks first.
- 4) Run root checks.
- 5) Update `README.md` or this file when workflow changes.

## Current Gaps Worth Knowing

- No test runner is installed yet.
- No CI config is present in repo metadata.
- Root `dev` script typo should be corrected in a future change.
- Runtime contains user-facing warning text that may need typo cleanup.

## Quick Command Reference

- Install: `pnpm install`
- Build all: `pnpm build`
- Typecheck all: `pnpm typecheck`
- Lint: `pnpm lint`
- Lint fix: `pnpm lint:fix`
- Playground dev: `pnpm --filter @kata/playground dev`
- Core build: `pnpm --filter @kata/core build`

Keep this guide in sync with actual scripts and tooling.
