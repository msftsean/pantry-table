import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { allergens, goals, ingredients, recipes, type Allergen, type Goal } from './data'
import { normalizeIngredient, rankRecipes, type Match } from './matching'
import { initialSettings, readSettings, saveSettings, type Settings } from './storage'
import { PantryShelf, RecipeArt } from './Artwork'

const goalDescriptions: Record<Goal, string> = {
  Balanced: 'A little bit of everything',
  'Higher protein': 'Meals with protein in mind',
  'Plant-forward': 'More plants on the plate',
  'Higher fiber': 'Make room for fiber',
}

function Logo() {
  return <span className="logo-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 27V12m0 7c-7 0-10-4-10-10 6 0 10 3 10 10Zm0-3c0-6 4-10 10-10 0 6-3 10-10 10Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
}

function RecipeDialog({ match, close }: { match: Match | null; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (match && dialog.current && !dialog.current.open) dialog.current.showModal()
    if (!match && dialog.current?.open) dialog.current.close()
  }, [match])

  return <dialog ref={dialog} className="recipe-dialog" onClose={close} aria-labelledby="dialog-title">
    {match && <>
      <div className="dialog-top">
        <div><p className="eyebrow">YOUR RECIPE</p><h2 id="dialog-title">{match.recipe.title}</h2><p>{match.recipe.description}</p></div>
        <button className="close-button" onClick={close} aria-label="Close recipe">×</button>
      </div>
      <div className="detail-meta"><span>{match.recipe.minutes} min</span><span>Serves {match.recipe.servings}</span><span>~{match.recipe.nutrition.protein}g protein per serving</span></div>
      <div className="detail-columns">
        <section><h3>What you need</h3><ul className="ingredient-list">{match.recipe.ingredients.map((item) => <li key={item.name}><span className={match.matched.includes(item.name) ? 'check-have' : 'check-missing'}>{match.matched.includes(item.name) ? '✓' : '+'}</span><span>{item.amount} {item.name.toLowerCase()}</span></li>)}</ul><p className="detail-note">✓ In your pantry &nbsp; + Still needed</p></section>
        <section><h3>Let's make it</h3><ol className="steps">{match.recipe.steps.map((step) => <li key={step}>{step}</li>)}</ol></section>
      </div>
      <p className="safety-note">Approximate nutrition is illustrative. Check ingredient labels and cross-contact risks for allergies. This is not medical advice.</p>
    </>}
  </dialog>
}

function RecipeCard({ match, open }: { match: Match; open: () => void }) {
  const { recipe, matched, missing, goalFit } = match
  return <article className="recipe-card">
    <div className={`recipe-art ${recipe.color}`}><RecipeArt kind={recipe.illustration} /><span className="time-pill"><span aria-hidden="true">◷</span> {recipe.minutes} min</span></div>
    <div className="card-content">
      <div className="card-label">{goalFit ? 'GOOD FIT FOR YOUR GOAL' : 'FROM YOUR PANTRY'}</div>
      <h3>{recipe.title}</h3>
      <p className="recipe-description">{recipe.description}</p>
      <div className="coverage"><span><strong>{matched.length} of {recipe.ingredients.length}</strong> ingredients</span><span>{missing.length === 0 ? 'Ready to make' : `${missing.length} to get`}</span></div>
      <div className="progress-track"><div style={{ width: `${matched.length / recipe.ingredients.length * 100}%` }} /></div>
      <p className="missing">{missing.length ? `Still need: ${missing.join(', ')}` : 'Everything you need is in your pantry.'}</p>
      <div className="card-bottom"><span>~{recipe.nutrition.calories} cal · {recipe.nutrition.protein}g protein</span><button className="card-link" onClick={open} aria-label={`View recipe for ${recipe.title}`}>View recipe <span aria-hidden="true">↗</span></button></div>
    </div>
  </article>
}

function App() {
  const [loaded] = useState(readSettings)
  const [settings, setSettings] = useState(loaded.settings)
  const [storageError, setStorageError] = useState<string | null>(loaded.error)
  const [entry, setEntry] = useState('')
  const [entryError, setEntryError] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<Match | null>(null)
  const resultsRef = useRef<HTMLElement>(null)
  const matches = useMemo(() => rankRecipes(recipes, settings.pantry, settings.goal, settings.excluded), [settings])

  const updateSettings = (next: Settings) => {
    setSettings(next)
    if (!saveSettings(next)) setStorageError('Your changes could not be saved in this browser. You can still use the app.')
  }

  const addIngredient = (event: FormEvent) => {
    event.preventDefault()
    const name = normalizeIngredient(entry)
    if (!name) {
      setEntryError('Choose an ingredient from the suggestions.')
      return
    }
    if (settings.pantry.includes(name)) {
      setEntryError(`${name} is already in your pantry.`)
      return
    }
    updateSettings({ ...settings, pantry: [...settings.pantry, name] })
    setEntry('')
    setEntryError('')
  }
  const toggleAllergen = (allergen: Allergen) => updateSettings({
    ...settings,
    excluded: settings.excluded.includes(allergen) ? settings.excluded.filter((item) => item !== allergen) : [...settings.excluded, allergen],
  })
  const reset = () => {
    setStorageError(null)
    updateSettings(initialSettings())
    setEntry('')
    setEntryError('')
    setShowAll(false)
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><Logo /><div><strong>pantry table</strong><span>GOOD FOOD, RIGHT HERE</span></div></div>
      <div className="sidebar-divider" />
      <div className="sidebar-heading"><div><p className="eyebrow">YOUR KITCHEN</p><h2>My pantry <span>{settings.pantry.length}</span></h2></div><span className="pantry-icon" aria-hidden="true">✳</span></div>
      <p className="sidebar-intro">Start with what you've got. We'll find something good.</p>
      <form className="add-form" onSubmit={addIngredient}>
        <label className="sr-only" htmlFor="ingredient">Add an ingredient</label>
        <input id="ingredient" list="ingredient-options" placeholder="Add an ingredient" value={entry} onChange={(event) => { setEntry(event.target.value); setEntryError('') }} autoComplete="off" />
        <datalist id="ingredient-options">{ingredients.filter((item) => !settings.pantry.includes(item.name)).map((item) => <option value={item.name} key={item.name} />)}</datalist>
        <button type="submit" aria-label="Add ingredient">+</button>
      </form>
      {entryError && <p className="input-error" role="alert">{entryError}</p>}
      <p className="list-label">ON YOUR SHELF <span>CLICK × TO REMOVE</span></p>
      <div className="pantry-list">{settings.pantry.length ? settings.pantry.map((item) => <span className="pantry-chip" key={item}><span className="chip-dot" />{item}<button onClick={() => updateSettings({ ...settings, pantry: settings.pantry.filter((ingredient) => ingredient !== item) })} aria-label={`Remove ${item}`}>×</button></span>) : <p className="empty-pantry">Your shelf is empty. Add an ingredient above.</p>}</div>
      <div className="sidebar-bottom"><div className="little-note"><span>✦</span><p>A good meal starts with what you already have.</p></div><button className="reset-button" onClick={reset}><span aria-hidden="true">↺</span> Reset demo pantry</button></div>
    </aside>

    <main className="main">
      <div className="topbar"><span>YOUR KITCHEN COMPANION</span><span className="topbar-right"><i /> MADE FOR YOUR TABLE</span></div>
      <div className="content">
        <section className="hero">
          <div className="hero-copy"><p className="eyebrow"><span className="sparkle">✳</span> A LITTLE INSPIRATION FOR TODAY</p><h1>Good food is<br /><em>already here.</em></h1><p>Tell us what's in your pantry and what's important to you. We'll help you find your next favorite meal.</p><div className="hero-signoff"><span className="avatar">✿</span><span>Less wondering. More cooking.</span></div></div>
          <div className="hero-illustration"><div className="art-heading"><span>THE LITTLE PANTRY</span><span>✳</span></div><PantryShelf pantry={settings.pantry} /><div className="art-caption"><span>A shelf full of possibility</span><span>{settings.pantry.length} ingredients ↗</span></div></div>
        </section>

        <section className="preferences" aria-labelledby="preferences-heading">
          <div className="section-heading"><div><p className="eyebrow">MAKE IT YOURS</p><h2 id="preferences-heading">What feels good to you?</h2></div><span className="section-aside">A little direction goes a long way.</span></div>
          <div className="preferences-grid">
            <fieldset className="goal-field"><legend>Choose a health goal</legend><div className="goal-options">{goals.map((goal) => <button key={goal} className={`goal-button ${settings.goal === goal ? 'selected' : ''}`} onClick={() => updateSettings({ ...settings, goal })} aria-pressed={settings.goal === goal}>{goal}</button>)}</div><p className="helper">{goalDescriptions[settings.goal]}</p></fieldset>
            <fieldset className="allergy-field"><legend>Anything to leave out? <span>OPTIONAL</span></legend><div className="allergy-options">{allergens.map((allergen) => <button key={allergen} className={`allergy-button ${settings.excluded.includes(allergen) ? 'selected' : ''}`} onClick={() => toggleAllergen(allergen)} aria-pressed={settings.excluded.includes(allergen)}>{settings.excluded.includes(allergen) ? '× ' : '+ '}{allergen}</button>)}</div><p className="helper">Filters listed allergens. Always check labels.</p></fieldset>
          </div>
          <button className="primary-button" onClick={() => resultsRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })}>Find my recipes <span aria-hidden="true">↗</span></button>
          <span className="offline-note"><span aria-hidden="true">✳</span> Thoughtfully selected, no internet needed</span>
        </section>

        <section className="results" ref={resultsRef} aria-labelledby="results-heading">
          <div className="section-heading results-heading"><div><p className="eyebrow">A LITTLE SOMETHING FOR YOU</p><h2 id="results-heading">From your shelf to your table<span className="period">.</span></h2><p className="results-intro">Curated recipes, ranked by what you have. Your goal breaks ties.</p></div><span className="results-count">{matches.length} RECIPES TO EXPLORE</span></div>
          {settings.pantry.length === 0 ? <div className="empty-results"><strong>Let's start with your pantry.</strong><p>Add an ingredient to find recipes that use what you have.</p></div> : matches.length === 0 ? <div className="empty-results"><strong>No recipes match your pantry and exclusions.</strong><p>Add different ingredients or reset the demo pantry. Your allergy exclusions stay applied unless you change them.</p></div> : <>
            <div className="recipe-grid">{matches.slice(0, showAll ? undefined : 3).map((match) => <RecipeCard key={match.recipe.id} match={match} open={() => setSelected(match)} />)}</div>
            {matches.length > 3 && <button className="more-button" onClick={() => setShowAll((value) => !value)}>{showAll ? 'Show fewer recipes ↑' : `Explore all ${matches.length} recipes ↓`}</button>}
          </>}
          <p className="disclaimer">Nutrition estimates are illustrative, per serving, and not medical advice. Allergen filters use the listed ingredients only; check labels and cross-contact risks.</p>
        </section>
        <footer><span><Logo /> pantry table</span><span>MADE FOR EVERYDAY COOKING ✳</span></footer>
      </div>
    </main>
    {storageError && <div className="storage-warning" role="status">{storageError} <button onClick={() => setStorageError(null)} aria-label="Dismiss storage message">×</button></div>}
    <RecipeDialog match={selected} close={() => setSelected(null)} />
  </div>
}

export default App
