import { allergens, goals, seedPantry, type Allergen, type Goal } from './data'
import { normalizePantry } from './matching'

const key = 'pantry-table-v1'
export type Settings = { pantry: string[]; goal: Goal; excluded: Allergen[] }
export const initialSettings = (): Settings => ({ pantry: [...seedPantry], goal: 'Balanced', excluded: [] })

export function readSettings(): { settings: Settings; error: string | null } {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return { settings: initialSettings(), error: null }
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== 'object') throw new Error('Invalid settings')
    const data = value as Record<string, unknown>
    if (data.version !== 1 || !Array.isArray(data.pantry) || !data.pantry.every((item) => typeof item === 'string') ||
      typeof data.goal !== 'string' || !goals.some((goal) => goal === data.goal) ||
      !Array.isArray(data.excluded) || !data.excluded.every((item) => typeof item === 'string' && allergens.some((allergen) => allergen === item))) {
      throw new Error('Invalid settings')
    }
    const pantry = normalizePantry(data.pantry)
    if (pantry.length !== new Set(data.pantry).size) throw new Error('Unknown pantry ingredient')
    return { settings: { pantry, goal: data.goal as Goal, excluded: [...new Set(data.excluded)] as Allergen[] }, error: null }
  } catch {
    return { settings: initialSettings(), error: 'Saved settings could not be read. The demo pantry is shown instead.' }
  }
}

export function saveSettings(settings: Settings): boolean {
  try {
    localStorage.setItem(key, JSON.stringify({ version: 1, ...settings }))
    return true
  } catch {
    return false
  }
}
