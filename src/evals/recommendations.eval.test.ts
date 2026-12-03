import { describe, expect, it } from 'vitest'
import { recipes, seedPantry, type Goal } from '../data'
import { rankRecipes } from '../matching'

describe('teaching demo recommendation evals (real recipe catalog)', () => {
  it('finds a ready-to-make meal from the demo pantry', () => {
    const [best] = rankRecipes(recipes, seedPantry, 'Balanced', [])
    expect(best.recipe.id).toBe('sunny-chickpea-bowl')
    expect(best.missing).toEqual([])
    expect(best.matched).toHaveLength(6)
  })

  it('changes the recommendation when the available ingredients change', () => {
    const [breakfast] = rankRecipes(recipes, ['oatmeal', 'bananas', 'Peanut butter', 'Cinnamon'], 'Balanced', [])
    const [dinner] = rankRecipes(recipes, ['chicken', 'rice', 'Broccoli', 'lemons', 'Olive oil'], 'Balanced', [])
    expect(breakfast.recipe.id).toBe('banana-peanut-oats')
    expect(dinner.recipe.id).toBe('green-chicken-rice')
    expect(breakfast.missing).toEqual([])
    expect(dinner.missing).toEqual([])
  })

  const goalCases: { goal: Goal; pantry: string[]; balanced: string; expected: string }[] = [
    {
      goal: 'Higher protein',
      pantry: ['Oats', 'Banana', 'Peanut butter', 'Cinnamon', 'Chicken breast', 'Brown rice', 'Broccoli', 'Lemon', 'Olive oil'],
      balanced: 'banana-peanut-oats',
      expected: 'green-chicken-rice',
    },
    {
      goal: 'Plant-forward',
      pantry: ['Chickpeas', 'Lemon', 'Cucumber', 'Whole wheat bread', 'Olive oil', 'Canned tuna', 'Greek yogurt'],
      balanced: 'lemon-tuna-toast',
      expected: 'hummus-crunch-toast',
    },
    {
      goal: 'Higher fiber',
      pantry: ['Chickpeas', 'Lemon', 'Cucumber', 'Whole wheat bread', 'Olive oil', 'Canned tuna', 'Greek yogurt'],
      balanced: 'lemon-tuna-toast',
      expected: 'hummus-crunch-toast',
    },
  ]

  it.each(goalCases)('prefers $goal on equal pantry coverage', ({ pantry, goal, balanced, expected }) => {
    expect(rankRecipes(recipes, pantry, 'Balanced', [])[0].recipe.id).toBe(balanced)
    const [best] = rankRecipes(recipes, pantry, goal, [])
    expect(best.recipe.id).toBe(expected)
    expect(best.goalFit).toBe(true)
    expect(best.missing).toEqual([])
  })

  it('keeps an available meal while removing recipes with excluded allergens', () => {
    const pantry = recipes.flatMap((recipe) => recipe.ingredients.map((item) => item.name))
    const matches = rankRecipes(recipes, pantry, 'Higher protein', ['Milk', 'Egg', 'Peanut', 'Tree nut', 'Soy', 'Wheat', 'Fish', 'Sesame'])
    expect(matches.map((match) => match.recipe.id)).toEqual(expect.arrayContaining([
      'sunny-chickpea-bowl', 'black-bean-sweet-potato', 'green-chicken-rice', 'lentil-tomato-pot',
    ]))
    expect(matches.every((match) => match.allergens.length === 0)).toBe(true)
    expect(matches[0].recipe.id).toBe('green-chicken-rice')
  })

  it('does not recommend unrelated recipes when no recipe uses a pantry item', () => {
    expect(rankRecipes(recipes, ['Quinoa'], 'Balanced', [])).toEqual([])
  })

  it('returns no suggestions rather than relaxing exclusions or showing unrelated food', () => {
    expect(rankRecipes(recipes, ['Peanut butter'], 'Higher protein', ['Peanut'])).toEqual([])
  })
})
