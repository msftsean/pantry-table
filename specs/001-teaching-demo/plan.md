# Pantry Table teaching demo implementation plan 🧭

**Revision**: v1 | **Date**: 2026-12-02 | **Status**: 🟢 Scoped
**Progress**: Spec → catalog evals → small fix → local checks
**Specification**: [spec.md](spec.md)

## Existing implementation

The app is React and TypeScript, built with Vite as static assets. `src/data.ts` owns the ingredient vocabulary, aliases, allergens, goals, and ten curated recipes. `src/matching.ts` performs deterministic ranking. `src/storage.ts` uses browser storage with visible failure feedback. Vitest tests matching; Playwright tests the browser experience. No service is needed.

## Small change

1. Use the installed GitHub Spec Kit spec template for the existing purpose, user scenarios, requirements, and measurable acceptance criteria. Keep a completed spec-quality checklist and a feature pointer for future Spec Kit commands.
2. Add eight deterministic catalog evals under `src/evals`, reusing Vitest without new dependencies. Add `npm run test:eval`; the evals also remain part of `npm test` and the existing TypeScript build.
3. Exclude recipes with zero pantry overlap. Replace the misleading exclusions-only empty message with guidance that covers both pantry mismatch and exclusions. Do not change goal ranking, allergy rules, the catalog, or layout.
4. Extend the existing browser tests to cover no overlap and preserved exclusions after the loaded app goes offline.
5. Run unit tests, evals, lint, build, and browser tests. Document the commands and exact outcomes for review.

## Spec Kit provenance and boundaries

`specify preset resolve spec-template` resolved `.specify/templates/spec-template.md` from the installed GitHub Spec Kit core templates. The spec follows that structure; the quality checklist follows the installed specify command's validation criteria. The existing constitution is an unfilled template, not an adopted policy.

There are no mandatory before-specify hooks. Skip the optional agent-context hook to avoid unrelated instruction rewrites. Do not run branch-creation scripts, workflow automation, or modify existing Squad setup. The `.specify/feature.json` pointer identifies this feature independently of a Git branch.

The user explicitly authorized a task-scoped exception to the standing backup-only rule for creating this branch and PR in `msftsean/pantry-table`. Keep the commit limited to the ten reviewed feature files. Do not merge or deploy.
