export const allergens = ['Milk', 'Egg', 'Peanut', 'Tree nut', 'Soy', 'Wheat', 'Fish', 'Sesame'] as const
export type Allergen = typeof allergens[number]
export const goals = ['Balanced', 'Higher protein', 'Plant-forward', 'Higher fiber'] as const
export type Goal = typeof goals[number]

type Ingredient = { name: string; allergens: Allergen[]; aliases?: string[] }
export const ingredients: Ingredient[] = [
  { name: 'Chickpeas', allergens: [], aliases: ['garbanzo beans', 'garbanzos'] },
  { name: 'Black beans', allergens: [] },
  { name: 'Lentils', allergens: [] },
  { name: 'Brown rice', allergens: [], aliases: ['rice'] },
  { name: 'Oats', allergens: [], aliases: ['oatmeal'] },
  { name: 'Quinoa', allergens: [] },
  { name: 'Pasta', allergens: ['Wheat'] },
  { name: 'Whole wheat bread', allergens: ['Wheat'], aliases: ['bread', 'toast'] },
  { name: 'Eggs', allergens: ['Egg'], aliases: ['egg'] },
  { name: 'Chicken breast', allergens: [], aliases: ['chicken'] },
  { name: 'Canned tuna', allergens: ['Fish'], aliases: ['tuna'] },
  { name: 'Tofu', allergens: ['Soy'] },
  { name: 'Greek yogurt', allergens: ['Milk'], aliases: ['yogurt'] },
  { name: 'Feta', allergens: ['Milk'] },
  { name: 'Milk', allergens: ['Milk'] },
  { name: 'Peanut butter', allergens: ['Peanut'] },
  { name: 'Almonds', allergens: ['Tree nut'], aliases: ['almond'] },
  { name: 'Tahini', allergens: ['Sesame'] },
  { name: 'Tomatoes', allergens: [], aliases: ['tomato', 'canned tomatoes'] },
  { name: 'Spinach', allergens: [] },
  { name: 'Lemon', allergens: [], aliases: ['lemons'] },
  { name: 'Avocado', allergens: [], aliases: ['avocados'] },
  { name: 'Cucumber', allergens: [], aliases: ['cucumbers'] },
  { name: 'Bell pepper', allergens: [], aliases: ['pepper', 'bell peppers'] },
  { name: 'Onion', allergens: [], aliases: ['onions'] },
  { name: 'Garlic', allergens: [] },
  { name: 'Sweet potato', allergens: [], aliases: ['sweet potatoes'] },
  { name: 'Broccoli', allergens: [] },
  { name: 'Banana', allergens: [], aliases: ['bananas'] },
  { name: 'Blueberries', allergens: [], aliases: ['blueberry'] },
  { name: 'Olive oil', allergens: [] },
  { name: 'Cumin', allergens: [] },
  { name: 'Cinnamon', allergens: [] },
  { name: 'Soy sauce', allergens: ['Soy', 'Wheat'] },
]

export type Recipe = {
  id: string
  title: string
  description: string
  minutes: number
  servings: number
  goals: Goal[]
  ingredients: { name: string; amount: string }[]
  steps: string[]
  nutrition: { calories: number; protein: number; fiber: number }
  color: string
  illustration: 'bowl' | 'toast' | 'pan' | 'oats'
}

export const recipes: Recipe[] = [
  {
    id: 'sunny-chickpea-bowl', title: 'Sunny chickpea bowl', description: 'A bright, lemony bowl with greens and a little crunch.',
    minutes: 20, servings: 2, goals: ['Balanced', 'Plant-forward', 'Higher fiber'], color: 'sage', illustration: 'bowl',
    ingredients: [{ name: 'Chickpeas', amount: '1 can, drained' }, { name: 'Brown rice', amount: '2 cups cooked' }, { name: 'Spinach', amount: '2 handfuls' }, { name: 'Tomatoes', amount: '1 cup, chopped' }, { name: 'Lemon', amount: '1, juiced' }, { name: 'Olive oil', amount: '1 tbsp' }],
    steps: ['Warm the cooked rice and drained chickpeas.', 'Divide spinach, rice, chickpeas and tomatoes between two bowls.', 'Whisk lemon juice with olive oil, then drizzle over the bowls.'],
    nutrition: { calories: 420, protein: 16, fiber: 12 },
  },
  {
    id: 'tomato-egg-skillet', title: 'Tomato & egg skillet', description: 'Soft eggs tucked into a quick, savory tomato sauce.',
    minutes: 18, servings: 2, goals: ['Balanced', 'Higher protein'], color: 'peach', illustration: 'pan',
    ingredients: [{ name: 'Eggs', amount: '4' }, { name: 'Tomatoes', amount: '2 cups, chopped' }, { name: 'Spinach', amount: '2 handfuls' }, { name: 'Onion', amount: '1 small, diced' }, { name: 'Olive oil', amount: '1 tbsp' }, { name: 'Whole wheat bread', amount: '2 slices' }],
    steps: ['Soften onion in olive oil in a covered skillet.', 'Add tomatoes and simmer until saucy; stir in spinach.', 'Make four wells, add eggs, cover and cook until the whites and yolks are firm. Serve with toast.'],
    nutrition: { calories: 360, protein: 19, fiber: 6 },
  },
  {
    id: 'black-bean-sweet-potato', title: 'Sweet potato & black beans', description: 'A cozy bowl with smoky beans and tender sweet potato.',
    minutes: 30, servings: 2, goals: ['Plant-forward', 'Higher fiber'], color: 'gold', illustration: 'bowl',
    ingredients: [{ name: 'Sweet potato', amount: '2 medium, cubed' }, { name: 'Black beans', amount: '1 can, drained' }, { name: 'Avocado', amount: '1, sliced' }, { name: 'Cumin', amount: '1 tsp' }, { name: 'Olive oil', amount: '1 tbsp' }, { name: 'Lemon', amount: '1, juiced' }],
    steps: ['Toss sweet potato with oil and cumin. Roast at 425°F until tender, about 25 minutes.', 'Warm the drained black beans.', 'Top the sweet potatoes with beans and avocado; finish with lemon juice.'],
    nutrition: { calories: 450, protein: 14, fiber: 17 },
  },
  {
    id: 'lemon-tuna-toast', title: 'Lemony tuna toast', description: 'Creamy, crunchy and ready before the kettle boils.',
    minutes: 10, servings: 2, goals: ['Higher protein', 'Balanced'], color: 'blue', illustration: 'toast',
    ingredients: [{ name: 'Canned tuna', amount: '1 can, drained' }, { name: 'Greek yogurt', amount: '3 tbsp' }, { name: 'Lemon', amount: '½, juiced' }, { name: 'Cucumber', amount: '½, sliced' }, { name: 'Whole wheat bread', amount: '4 slices' }],
    steps: ['Mix tuna with yogurt and lemon juice.', 'Toast the bread and spread with the tuna mixture.', 'Top with cucumber slices.'],
    nutrition: { calories: 300, protein: 24, fiber: 5 },
  },
  {
    id: 'green-chicken-rice', title: 'Green chicken & rice', description: 'A simple, satisfying bowl for a busier kind of day.',
    minutes: 25, servings: 2, goals: ['Higher protein', 'Balanced'], color: 'sage', illustration: 'bowl',
    ingredients: [{ name: 'Chicken breast', amount: '12 oz, diced' }, { name: 'Brown rice', amount: '2 cups cooked' }, { name: 'Broccoli', amount: '2 cups, chopped' }, { name: 'Lemon', amount: '1, juiced' }, { name: 'Olive oil', amount: '1 tbsp' }],
    steps: ['Cook chicken in olive oil until it reaches 165°F throughout.', 'Steam broccoli until tender and warm the cooked rice.', 'Serve chicken and broccoli over rice with lemon juice.'],
    nutrition: { calories: 480, protein: 42, fiber: 5 },
  },
  {
    id: 'lentil-tomato-pot', title: 'One-pot tomato lentils', description: 'An easy, hearty pot made for spooning over grains.',
    minutes: 30, servings: 2, goals: ['Higher fiber', 'Plant-forward', 'Higher protein'], color: 'peach', illustration: 'pan',
    ingredients: [{ name: 'Lentils', amount: '1 cup dry, rinsed' }, { name: 'Tomatoes', amount: '1 cup, chopped' }, { name: 'Onion', amount: '1 small, diced' }, { name: 'Garlic', amount: '2 cloves, minced' }, { name: 'Spinach', amount: '2 handfuls' }, { name: 'Olive oil', amount: '1 tbsp' }],
    steps: ['Soften onion and garlic in olive oil in a pot.', 'Add lentils, tomatoes and 3 cups water. Simmer until lentils are tender, about 25 minutes.', 'Stir in spinach until wilted.'],
    nutrition: { calories: 390, protein: 24, fiber: 18 },
  },
  {
    id: 'berry-overnight-oats', title: 'Berry overnight oats', description: 'A cool, spoonable breakfast with berries and crunch.',
    minutes: 5, servings: 2, goals: ['Higher fiber', 'Balanced'], color: 'blue', illustration: 'oats',
    ingredients: [{ name: 'Oats', amount: '1 cup' }, { name: 'Milk', amount: '1 cup' }, { name: 'Greek yogurt', amount: '½ cup' }, { name: 'Blueberries', amount: '1 cup' }, { name: 'Almonds', amount: '2 tbsp, chopped' }],
    steps: ['Stir oats, milk and yogurt together in two jars.', 'Cover and refrigerate overnight.', 'Top with blueberries and almonds before serving.'],
    nutrition: { calories: 340, protein: 17, fiber: 7 },
  },
  {
    id: 'tofu-broccoli', title: 'Tofu & broccoli crunch bowl', description: 'Golden tofu and broccoli with a savory finish.',
    minutes: 25, servings: 2, goals: ['Plant-forward', 'Higher protein'], color: 'gold', illustration: 'bowl',
    ingredients: [{ name: 'Tofu', amount: '14 oz, pressed and cubed' }, { name: 'Broccoli', amount: '2 cups, chopped' }, { name: 'Brown rice', amount: '2 cups cooked' }, { name: 'Soy sauce', amount: '1 tbsp' }, { name: 'Olive oil', amount: '1 tbsp' }, { name: 'Garlic', amount: '1 clove, minced' }],
    steps: ['Brown tofu in olive oil in a skillet.', 'Add broccoli and garlic with a splash of water; cover and cook until tender.', 'Add soy sauce and serve over warm rice.'],
    nutrition: { calories: 440, protein: 23, fiber: 7 },
  },
  {
    id: 'hummus-crunch-toast', title: 'Chickpea crunch toast', description: 'Smashed chickpeas, lemon and crisp cucumber.',
    minutes: 12, servings: 2, goals: ['Plant-forward', 'Higher fiber'], color: 'sage', illustration: 'toast',
    ingredients: [{ name: 'Chickpeas', amount: '1 can, drained' }, { name: 'Lemon', amount: '½, juiced' }, { name: 'Cucumber', amount: '½, sliced' }, { name: 'Whole wheat bread', amount: '4 slices' }, { name: 'Olive oil', amount: '1 tbsp' }],
    steps: ['Mash chickpeas with lemon juice and olive oil.', 'Toast the bread and spread with the chickpea mixture.', 'Top with cucumber slices.'],
    nutrition: { calories: 390, protein: 15, fiber: 12 },
  },
  {
    id: 'banana-peanut-oats', title: 'Banana peanut oats', description: 'Warm oats with banana and a swirl of peanut butter.',
    minutes: 10, servings: 2, goals: ['Balanced', 'Higher fiber'], color: 'gold', illustration: 'oats',
    ingredients: [{ name: 'Oats', amount: '1 cup' }, { name: 'Banana', amount: '2, sliced' }, { name: 'Peanut butter', amount: '2 tbsp' }, { name: 'Cinnamon', amount: '½ tsp' }],
    steps: ['Simmer oats in 2 cups water until creamy.', 'Divide between bowls and top with banana.', 'Swirl in peanut butter and sprinkle with cinnamon.'],
    nutrition: { calories: 360, protein: 12, fiber: 7 },
  },
]

export const seedPantry = ['Chickpeas', 'Brown rice', 'Spinach', 'Tomatoes', 'Lemon', 'Eggs', 'Oats', 'Black beans', 'Olive oil']
