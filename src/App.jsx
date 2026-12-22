import './App.css'
import RecipeCard from './components/RecipeCard.jsx'
import { useState,useEffect } from 'react'
import {Link} from 'react-router-dom'
import SearchBar from './components/SearchBar.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import LandingHero from './components/LandingHero.jsx'

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favourites, setFavourites] = useState([]);
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);
  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const [maxTime, setMaxTime] = useState(60);
  const [recipes,setRecipes] = useState([])
  const [fetchError, setFetchError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=', {
      signal: controller.signal
    })
    .then(response => {
      if (!response.ok) throw new Error('Recipe request failed')
      return response.json()
    })
    .then(data => {
      setRecipes((data.meals ?? []).map((meal) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          category: meal.strCategory,
          time: null,
          image: meal.strMealThumb,
          veg: ['Vegan', 'Vegetarian'].includes(meal.strCategory),
          ingredients: Array.from({ length: 20 }, (_, index) =>
            meal[`strIngredient${index + 1}`]?.trim()
          ).filter(Boolean),
      })))
      setFetchError('')
    })
    .catch(requestError => {
      if (requestError.name !== 'AbortError') {
        setFetchError("We couldn't load the recipes. Please check your connection and try again.")
      }
    })

    return () => controller.abort()
  }, [retryCount])

//filtering recipes by search, category and the favourites check
  const filteredRecipes = recipes.filter((recipe) => {

    const matchesSearch =
      recipe.name.toLowerCase().includes(normalizedSearchQuery) ||
      recipe.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(normalizedSearchQuery)
      )
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory
    const matchesFavorites = !showFavouritesOnly || favourites.includes(recipe.id)
    const matchesTime = recipe.time == null || Number(recipe.time) <= maxTime;

    return matchesSearch && matchesCategory && matchesFavorites && matchesTime;
  })

//manage toggle favorite button
  function toggleFavoriteButton(recipeId) {
    setFavourites((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    )
  }

  function browseBreakfast() {
    setSelectedCategory('Breakfast')
  }

  function handleResetFilters() {
    setSearchQuery('')
    setSelectedCategory('All')
    setShowFavouritesOnly(false)
  }

  return (
    <div className="App">
      <LandingHero onBrowseBreakfast={browseBreakfast} />
      <section className='recipe-filters' id="recipe-filters">
          <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            showFavouritesOnly={showFavouritesOnly}
            favourites={favourites}
            setShowFavouritesOnly={setShowFavouritesOnly}
            maxTime={maxTime}
            setMaxTime={setMaxTime}
          />
      </section>
      
      {fetchError ? (
        <div className="empty-state" role="alert">
          <p className="empty-state__title">Recipes aren't available right now</p>
          <p className="empty-state__text">{fetchError}</p>
          <button
            type="button"
            className="empty-state__reset"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Try again
          </button>
        </div>
      ) : filteredRecipes.length === 0 ?  (
        <div className="empty-state" role="status">
    <p className="empty-state__title">No recipes found</p>
    <p className="empty-state__text">
      Try adjusting your search, switching categories, or turning off the favourites filter.
    </p>
    <button
      type="button"
      className="empty-state__reset"
      onClick={handleResetFilters}
    >
      Reset filters
    </button>
  </div>
      ): (
      <main className="recipe-grid">
        {filteredRecipes.map((recipe) => (
          <Link className="recipe-card-link" key={recipe.id} to={`/meals/${recipe.id}`}>
          <RecipeCard
          id={recipe.id}
          name={recipe.name}
          category={recipe.category}
          time={recipe.time}
          image={recipe.image}
          ingredients={recipe.ingredients}
          veg={recipe.veg}
          isFavourite={favourites.includes(recipe.id)}
          onToggleFavourite={toggleFavoriteButton}
        />
          </Link>
        
      ))}
      </main>
      )}
       
    </div>
  )
}

export default App
