import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/LandingHero.css'
import Header from './Header.jsx'

function PastelSplash() {
  return (
    <svg viewBox="0 0 680 560" aria-hidden="true">
      <path d="M96 314C78 214 176 126 286 142C368 154 402 90 484 114C578 142 624 268 552 368C496 446 378 468 274 446C184 426 112 404 96 314Z" fill="#fff1cd" fillOpacity=".9" />
      <path d="M154 246C146 162 248 92 346 122C424 146 492 104 544 166C606 238 564 364 468 410C374 454 252 426 196 356C166 318 158 282 154 246Z" fill="#e5d6ff" fillOpacity=".82" />
      <path d="M214 396C150 364 116 282 162 222C196 178 258 192 318 176C394 156 462 110 518 164C582 226 534 358 432 402C348 438 268 424 214 396Z" fill="#ffe4ef" fillOpacity=".72" />
      <circle cx="568" cy="142" r="14" fill="#ddf5fb" />
      <circle cx="606" cy="184" r="7" fill="#ffe4ef" />
      <circle cx="118" cy="176" r="9" fill="#e3f7d6" />
      <circle cx="132" cy="402" r="12" fill="#e5d6ff" />
      <circle cx="534" cy="436" r="10" fill="#fff1cd" />
    </svg>
  )
}

function HerbSprig() {
  return (
    <svg viewBox="0 0 110 110" aria-hidden="true">
      <path d="M20 90C40 66 64 42 86 22" stroke="#1c1411" strokeWidth="3" strokeLinecap="round" />
      <path d="M44 64C26 56 22 38 34 30C46 34 52 50 44 64Z" fill="#b8e5a4" stroke="#1c1411" strokeWidth="2.5" />
      <path d="M46 62C64 70 80 62 82 48C68 44 54 50 46 62Z" fill="#e3f7d6" stroke="#1c1411" strokeWidth="2.5" />
      <path d="M64 42C50 32 50 18 64 14C74 20 74 34 64 42Z" fill="#9fd889" stroke="#1c1411" strokeWidth="2.5" />
      <path d="M66 42C80 46 94 36 94 24C82 22 72 30 66 42Z" fill="#b8e5a4" stroke="#1c1411" strokeWidth="2.5" />
    </svg>
  )
}

function Raspberry() {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <ellipse cx="48" cy="82" rx="24" ry="7" fill="#030712" fillOpacity=".08" />
      <path d="M48 22C38 14 26 16 24 24C32 28 40 27 48 22ZM48 22C58 14 70 16 72 24C64 28 56 27 48 22Z" fill="#9ad184" stroke="#1c1411" strokeWidth="2.5" />
      <g fill="#fd1774" stroke="#1c1411" strokeWidth="2.5">
        <circle cx="38" cy="36" r="10" />
        <circle cx="58" cy="36" r="10" />
        <circle cx="48" cy="34" r="10" fill="#ff4791" />
        <circle cx="33" cy="50" r="10" fill="#e01265" />
        <circle cx="63" cy="50" r="10" fill="#e01265" />
        <circle cx="48" cy="49" r="11" />
        <circle cx="40" cy="64" r="9.5" fill="#e01265" />
        <circle cx="56" cy="64" r="9.5" />
        <circle cx="48" cy="72" r="8.5" />
      </g>
      <circle cx="45" cy="45" r="2.5" fill="#fff" fillOpacity=".7" />
      <circle cx="55" cy="33" r="2" fill="#fff" fillOpacity=".65" />
    </svg>
  )
}

function LandingHero({ onBrowseBreakfast }) {
  const navigate = useNavigate()
  const [isLoadingRandomRecipe, setIsLoadingRandomRecipe] = useState(false)
  const [randomRecipeError, setRandomRecipeError] = useState('')

  async function openRandomRecipe() {
    setIsLoadingRandomRecipe(true)
    setRandomRecipeError('')

    try {
      const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php')
      if (!response.ok) throw new Error('Could not fetch a random recipe.')

      const data = await response.json()
      const mealId = data.meals?.[0]?.idMeal
      if (!mealId) throw new Error('No random recipe was returned.')

      navigate(`/meals/${mealId}`)
    } catch {
      setRandomRecipeError('Could not load a random recipe. Please try again.')
    } finally {
      setIsLoadingRandomRecipe(false)
    }
  }

  return (
    <section className="landing-hero" aria-labelledby="landing-hero-title">
      <Header />
      <div className="landing-hero__content">
      <div className="landing-hero__edge-berry" aria-hidden="true">
        <Raspberry />
      </div>

      <div className="landing-hero__copy">
        <div className="landing-hero__heading-group">
          <p className="landing-hero__eyebrow">Real recipes. A little more joy.</p>
          <h1 id="landing-hero-title" className="landing-hero__title">
            SAVE.
            <br />
            SAVOR.
          </h1>
        </div>
        <div className="landing-hero__footer">
          <p className="landing-hero__tagline">
            Recipes that stay
            <br />
            in the family.
          </p>
          <div className="landing-hero__actions">
            <a className="landing-hero__button landing-hero__button--primary" href="#recipe-filters">
              Browse recipes
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
            <button
              type="button"
              className="landing-hero__button landing-hero__button--secondary"
              onClick={openRandomRecipe}
              disabled={isLoadingRandomRecipe}
            >
              {isLoadingRandomRecipe ? 'Finding a recipe...' : 'Surprise me!'}
            </button>
          </div>
          {randomRecipeError && <p className="landing-hero__error" role="alert">{randomRecipeError}</p>}
        </div>
      </div>

      <div className="landing-hero__visual" aria-label="RecipeBox animated mascot">
        <div className="landing-hero__splash">
          <PastelSplash />
        </div>
        <a
          className="landing-hero__recipe-note"
          href="#recipe-filters"
          onClick={onBrowseBreakfast}
          aria-label="Browse breakfast recipes, including Honey Matcha Overnight Oats"
        >
          <span className="landing-hero__note-meta">
            <span>Breakfast</span>
            <span>10 min</span>
          </span>
          <span className="landing-hero__note-title">creamy Southern grits</span>
          <span className="landing-hero__note-lines" aria-hidden="true" />
        </a>
        <div className="landing-hero__herb" aria-hidden="true">
          <HerbSprig />
        </div>
        <div className="landing-hero__berry" aria-hidden="true">
          <Raspberry />
        </div>
        <video className="landing-hero__video" autoPlay muted loop playsInline aria-hidden="true">
          <source src="/assets/recipebox-hero/recipebox-alpha.webm" type="video/webm" />
          <source src="/assets/recipebox-hero/recipebox-fixed.mp4" type="video/mp4" />
        </video>
      </div>
      </div>
    </section>
  )
}

export default LandingHero
