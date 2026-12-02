# Pantry Table 🥬

**Version:** 1.0 | **Status:** 🟢 Local demo

Turn pantry ingredients and a health goal into a shortlist of curated recipes. Pantry coverage determines ranking; the selected goal breaks ties. The app does not generate recipes or use a language model.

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
npm run lint
npm run build
npm run test:browser
```

The browser tests expect the built site running at `http://127.0.0.1:4280` and a Playwright Chromium browser. On Windows, an existing Chrome or Edge executable can be selected with the `BROWSER_PATH` environment variable.

## What to know

- Add ingredients from the suggestions, remove them with ×, pick a goal, and optionally exclude listed allergens. Open a card for amounts and instructions.
- Settings are stored in the browser. **Reset demo pantry** restores the starting pantry, goal, and exclusions.
- Nutritional values are illustrative estimates per serving, not medical advice. Allergen filtering covers listed ingredients only. Check actual food labels and cross-contact risks.
- `public/staticwebapp.config.json` supplies the SPA fallback for Azure Static Web Apps. This project does not deploy or provision Azure resources.
- Every push to `main` deploys to GitHub Pages via `.github/workflows/pages.yml`.
