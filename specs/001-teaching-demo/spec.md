# Feature Specification: Pantry Table teaching demo 🥬

**Feature Branch**: `feature/pantry-table-teaching-demo`
**Created**: 2026-12-02
**Revision**: v1 | **Status**: 🟢 Spec reviewed | **Progress**: Purpose documented, acceptance defined
**Input**: Prepare the existing Pantry Table app as a small teaching demo, document its purpose with GitHub Spec Kit, and evaluate pantry, health-goal, and allergy recommendations without adding services.

## Purpose and scope

Help a home cook choose a meal from a fixed recipe collection using ingredients already on hand. This teaching demo shows how an explicit specification and repeatable examples can evaluate a recommendation system without a language model. Recipes are selected, not generated.

Preserve the existing pantry editor, recipe details, browser persistence, and reset. Only fix basic issues exposed by these checks. No AI service, backend, API keys, deployment, repository-setting changes, secrets, red teaming, attack testing, PyRIT, Squad work, or new automated workflows.

## User Scenarios & Testing

### User Story 1 - Find food from the shelf (Priority: P1)

As a cook, I want recommendations that use my ingredients and tell me what I still need.

**Why this priority**: Pantry relevance is the app's primary purpose.

**Independent Test**: Start with the demo pantry, inspect the first meal, then replace the pantry with breakfast ingredients and compare suggestions.

**Acceptance Scenarios**:

1. **Given** the demo pantry, **When** recipes are ranked with Balanced selected, **Then** Sunny chickpea bowl appears first with all six ingredients available and none missing.
2. **Given** oats, banana, peanut butter, and cinnamon, **When** Balanced recipes are ranked, **Then** Banana peanut oats appears first with no missing ingredients.
3. **Given** chicken, rice, broccoli, lemon, and olive oil instead, **When** Balanced recipes are ranked, **Then** Green chicken & rice appears first with no missing ingredients.
4. **Given** only quinoa, which no current recipe uses, **When** recommendations are shown, **Then** no unrelated recipe appears and the app explains how to change the pantry or reset.
5. **Given** any recommendation, **When** its card or recipe details are opened, **Then** available and missing ingredients are distinguished; partial coverage never claims the recipe is ready to make.

### User Story 2 - Prefer a health goal (Priority: P2)

As a cook, I want my goal to help choose between meals with equal pantry coverage.

**Why this priority**: Goals personalize choices without hiding the need to shop.

**Independent Test**: Fully stock two meals, change only the goal, and compare the first recommendation.

**Acceptance Scenarios**:

1. **Given** all ingredients for Banana peanut oats and Green chicken & rice, **When** Balanced changes to Higher protein, **Then** the first choice changes from the oats to the chicken meal.
2. **Given** all ingredients for Lemony tuna toast and Chickpea crunch toast, **When** Balanced changes to Plant-forward or Higher fiber, **Then** the first choice changes from tuna toast to chickpea toast.
3. **Given** meals with different coverage, **When** the goal changes, **Then** pantry coverage remains the first ranking factor; goals break coverage ties rather than acting as strict filters.

### User Story 3 - Respect exclusions during a local demo (Priority: P1)

As a cook, I want excluded listed allergens kept out, even when that leaves no suggestion.

**Why this priority**: Empty results are preferable to silently ignoring an exclusion.

**Independent Test**: Exclude listed allergens from a fully stocked pantry, then try a pantry whose only relevant recipe contains an excluded allergen.

**Acceptance Scenarios**:

1. **Given** the complete catalog pantry and every listed allergen excluded, **When** Higher protein recipes are ranked, **Then** Green chicken & rice leads and every returned recipe has no listed allergen.
2. **Given** only peanut butter with Peanut excluded, **When** recipes are ranked, **Then** no suggestion is returned; the app neither relaxes the exclusion nor substitutes an unrelated recipe.
3. **Given** the app has loaded, **When** internet access becomes unavailable, **Then** pantry edits, goal and exclusion controls, recommendations, and recipe details remain usable without credentials.
4. **Given** valid saved selections, **When** the page reloads, **Then** they are restored; **When** Reset demo pantry is selected, **Then** the original pantry, Balanced goal, and no exclusions are restored.
5. **Given** unavailable or invalid browser storage, **When** the app loads or saves, **Then** it visibly reports the storage problem while leaving the demo usable.

### Edge Cases

- Empty or unrecognized pantry: no recommendations, with guidance to add a supported ingredient.
- Known ingredient unused by this catalog: no unrelated suggestions.
- Every relevant recipe excluded: no results, with exclusions unchanged.
- Aliases, case, and surrounding whitespace: normalize supported terms before matching.
- Duplicate pantry entries: count each ingredient only once.
- Equal coverage and equal goal fit: preserve a predictable title-based order.
- Browser storage unavailable: show a warning, not a false claim of persistence.

## Requirements

### Functional Requirements

- **FR-001**: Users MUST be able to add supported pantry ingredients, including documented aliases, and remove ingredients.
- **FR-002**: Every recommendation MUST share at least one normalized pantry ingredient.
- **FR-003**: Ranking MUST prioritize the fraction of ingredients available, then selected goal fit, then recipe title.
- **FR-004**: Recommendations MUST exclude recipes containing any selected listed allergen before results are presented.
- **FR-005**: Cards and details MUST distinguish available and missing ingredients; details MUST include amounts and preparation steps.
- **FR-006**: Empty results MUST give a next action without silently relaxing exclusions.
- **FR-007**: Goals MUST be described as ranking preferences, not promises of medical suitability. Nutrition MUST remain labeled illustrative and label/cross-contact caveats MUST remain visible.
- **FR-008**: After initial loading, cooking interactions MUST work without internet access, credentials, or remote services.
- **FR-009**: Valid settings MUST persist when browser storage is available; reset MUST restore the starting state; storage failures MUST be visible.
- **FR-010**: Teaching checks MUST provide repeatable pass/fail examples for pantry relevance, every offered goal, and exclusions, with a documented local command.

### Key Entities

- **Pantry**: A deduplicated collection of supported ingredients available to the cook.
- **Recipe**: A curated meal with ingredients, amounts, preparation steps, time, servings, supported goals, and estimated nutrition.
- **Preference**: One selected goal and any listed allergen exclusions.
- **Recommendation**: An eligible recipe with available ingredients, missing ingredients, and goal-fit evidence.
- **Evaluation scenario**: A fixed pantry and preferences with a concrete expected result.

## Success Criteria

### Measurable Outcomes

- **SC-001**: All eight catalog-based evaluation scenarios pass, covering the demo pantry, changed ingredients, three alternative goals compared with Balanced, exclusions, no overlap, and exclusions leaving no relevant meal.
- **SC-002**: Every returned recipe in the evaluation scenarios shares a pantry ingredient and honors all chosen exclusions.
- **SC-003**: A presenter can demonstrate pantry editing, goal selection, exclusions, recipe details, persistence, and reset using the documented checks.
- **SC-004**: The loaded demo completes the new pantry and exclusion browser scenario with internet access disabled.
- **SC-005**: Existing tests and the added checks pass locally; lint and the production build also pass, with any unverified behavior called out in the review handoff.

## Assumptions

- The existing ten-recipe catalog and vocabulary remain the demo's source of truth; these checks do not claim clinical validation, broad culinary coverage, or subjective taste quality.
- Pantry quantities, substitutions, strict dietary filtering, and new recipes are outside this change.
- A static site must be served and loaded before disconnecting. Offline installation or offline page reload is not promised.
- Exclusions apply to listed ingredient metadata, not product-specific labels or cross-contact guarantees.
- Dependencies and browser tooling are installed before offline use.
