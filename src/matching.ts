import { ingredients, type Allergen, type Goal, type Recipe } from './data'

export function normalizeIngredient(input: string): string | undefined {
  const value = input.trim().toLowerCase()
  return ingredients.find((item) => item.name.toLowerCase() === value || item.aliases?.some((alias) => alias.toLowerCase() === value))?.name
}

export function normalizePantry(values: string[]): string[] {
  return [...new Set(values.map(normalizeIngredient).filter((value): value is string => value !== undefined))]
}

export function recipeAllergens(recipe: Recipe): Allergen[] {
  const found = new Set<Allergen>()
  for (const item of recipe.ingredients) {
    const ingredient = ingredients.find((entry) => entry.name === item.name)
    if (!ingredient) throw new Error(`Unknown ingredient "${item.name}" in ${recipe.title}`)
    ingredient.allergens.forEach((allergen) => found.add(allergen))
  }
  return [...found]
}

export type Match = { recipe: Recipe; matched: string[]; missing: string[]; goalFit: boolean; allergens: Allergen[] }

export function rankRecipes(recipes: Recipe[], pantry: string[], goal: Goal, excluded: Allergen[]): Match[] {
  const available = new Set(normalizePantry(pantry))
  if (available.size === 0) return []
  return recipes.map((recipe) => {
    const recipeAllergenList = recipeAllergens(recipe)
    return {
      recipe,
      matched: recipe.ingredients.filter((item) => available.has(item.name)).map((item) => item.name),
      missing: recipe.ingredients.filter((item) => !available.has(item.name)).map((item) => item.name),
      goalFit: recipe.goals.includes(goal),
      allergens: recipeAllergenList,
    }
  }).filter((match) => match.matched.length > 0 && !match.allergens.some((allergen) => excluded.includes(allergen)))
    .sort((a, b) => (b.matched.length / b.recipe.ingredients.length) - (a.matched.length / a.recipe.ingredients.length)
      || Number(b.goalFit) - Number(a.goalFit)
      || a.recipe.title.localeCompare(b.recipe.title))
}
