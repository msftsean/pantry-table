import { describe, expect, it } from 'vitest'
import { ingredients, recipes } from './data'
import { normalizePantry, rankRecipes, recipeAllergens } from './matching'

describe('pantry matching', () => {
  it('normalizes known aliases and removes duplicates and unknown inputs', () => {
    expect(normalizePantry([' rice ', 'Brown rice', 'garbanzo beans', 'unknown'])).toEqual(['Brown rice', 'Chickpeas'])
  })

  it('validates every recipe ingredient and derives allergens', () => {
    for (const recipe of recipes) {
      for (const item of recipe.ingredients) expect(ingredients.some((ingredient) => ingredient.name === item.name)).toBe(true)
      expect(() => recipeAllergens(recipe)).not.toThrow()
    }
    expect(recipeAllergens(recipes.find((recipe) => recipe.id === 'tofu-broccoli')!)).toEqual(['Soy', 'Wheat'])
  })

  it('never includes a recipe with an excluded allergen', () => {
    const results = rankRecipes(recipes, ['Eggs', 'Tomatoes', 'Spinach'], 'Balanced', ['Egg', 'Milk'])
    expect(results.length).toBeGreaterThan(0)
    expect(results.every((match) => !match.allergens.includes('Egg') && !match.allergens.includes('Milk'))).toBe(true)
    expect(results.some((match) => match.recipe.id === 'tomato-egg-skillet')).toBe(false)
  })

  it('ranks pantry coverage first and goal fit on ties', () => {
    const pantry = ['Chickpeas', 'Lemon', 'Olive oil', 'Cucumber', 'Whole wheat bread', 'Black beans', 'Avocado', 'Sweet potato', 'Cumin']
    const plant = rankRecipes(recipes, pantry, 'Plant-forward', [])
    const balanced = rankRecipes(recipes, pantry, 'Balanced', [])
    expect(plant[0].matched.length / plant[0].recipe.ingredients.length).toBe(1)
    expect(balanced[0].matched.length / balanced[0].recipe.ingredients.length).toBe(1)
    const base = recipes[0]
    const tied = [
      { ...base, id: 'a', title: 'A', goals: ['Balanced' as const] },
      { ...base, id: 'b', title: 'B', goals: ['Higher protein' as const] },
    ]
    expect(rankRecipes(tied, ['Chickpeas'], 'Balanced', [])[0].recipe.id).toBe('a')
    expect(rankRecipes(tied, ['Chickpeas'], 'Higher protein', [])[0].recipe.id).toBe('b')
  })

  it('returns no matches for an empty or unrecognized pantry', () => {
    expect(rankRecipes(recipes, [], 'Balanced', [])).toEqual([])
    expect(rankRecipes(recipes, ['unknown'], 'Balanced', [])).toEqual([])
  })

  it('returns no matches when every recipe is excluded', () => {
    const dairyRecipe = recipes.find((recipe) => recipe.id === 'berry-overnight-oats')!
    expect(rankRecipes([dairyRecipe], ['Oats'], 'Balanced', ['Milk'])).toEqual([])
  })
})
