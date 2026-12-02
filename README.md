# Pantry Table 🥬

**Version:** 1.1 | **Revision:** 2026-12-02 | **Status:** 🟢 Local teaching demo

Turn pantry ingredients and a health goal into a shortlist of curated recipes. Each suggestion uses at least one pantry ingredient. Pantry coverage determines ranking; the selected goal breaks ties, rather than acting as a strict dietary filter. The app does not generate recipes or use a language model.

**Live demo:** https://msftsean.github.io/pantry-table/

## Run locally

```bash
npm install
npm run build
swa start dist --host 127.0.0.1 --port 4280
```

Open `http://127.0.0.1:4280`. The SWA CLI must be installed separately. For development, run `npm run dev`. No API keys, backend, or internet connection are needed after dependencies are installed.

## Check the app

```bash
npm test
npm run test:eval
npm run lint
npm run build
npm run test:browser
```

The browser tests expect the built site running at `http://127.0.0.1:4280` (start it with the local SWA command above) and a Playwright Chromium browser. If the browser is missing, run `npx playwright install chromium` once while online. On Windows, an existing Chrome or Edge executable can be selected with the `BROWSER_PATH` environment variable.

`npm test` runs the existing matching tests and the new evals. `npm run test:eval` runs only the eight catalog-based scenarios in `src/evals/recommendations.eval.test.ts`. Each scenario uses fixed inputs and concrete expected recipes, not an AI judge or a subjective score. A failed expectation makes the command exit nonzero.

## Teaching demo 🧪

**Flow:** 📝 Specify → 🥫 choose ingredients → 🎯 choose a goal → 🚫 exclude allergens → ✅ evaluate

The [GitHub Spec Kit specification](specs/001-teaching-demo/spec.md) documents the existing purpose, acceptance scenarios, and limitations. The [small implementation plan](specs/001-teaching-demo/plan.md) and [spec-quality checklist](specs/001-teaching-demo/checklists/requirements.md) explain the focused change. These use the installed Spec Kit template, resolved with `specify preset resolve spec-template`; `.specify/feature.json` identifies the feature. Spec Kit is authoring tooling, not an app runtime dependency.

The evals check the demo pantry's ready-to-make meal, a changed pantry, all four goal choices through coverage ties, listed allergen exclusions, unused pantry ingredients, and exclusions leaving no relevant meal. They verify the curated catalog's behavior, not medical suitability or recipe taste. Browser tests also exercise the loaded app with internet access disabled.

For a short lesson, start with the seeded chickpea bowl, replace the pantry with oats, banana, peanut butter, and cinnamon, then exclude Peanut. The last step should show no results, not unrelated recipes or relaxed exclusions. Reset the demo when finished.

## What to know

- Add ingredients from the suggestions, remove them with ×, pick a goal, and optionally exclude listed allergens. Open a card for amounts and instructions.
- Settings are stored in the browser. **Reset demo pantry** restores the starting pantry, goal, and exclusions.
- No matching recipes? Add different supported ingredients or reset the pantry. Exclusions remain applied until you change them.
- Offline-friendly means interactions work after the page loads. Offline installation or page reload is not guaranteed.
- Nutritional values are illustrative estimates per serving, not medical advice. Allergen filtering covers listed ingredients only. Check actual food labels and cross-contact risks.
- `public/staticwebapp.config.json` supplies the SPA fallback for Azure Static Web Apps. This project does not deploy or provision Azure resources.
- Every push to `main` deploys to GitHub Pages via `.github/workflows/pages.yml`.
