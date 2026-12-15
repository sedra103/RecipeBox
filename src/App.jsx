import recipes from './data/recipes.js'
import './App.css'
import RecipeCard from './components/RecipeCard.jsx'
import { useState } from 'react'
import SearchBar from './components/SearchBar.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import LandingHero from './components/LandingHero.jsx'

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favourites, setFavourites] = useState([]);
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);
  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const [maxTime, setMaxTime] = useState(120);

//filtering recipes by search, category and the favourites check
  const filteredRecipes = recipes.filter((recipe) => {

    const matchesSearch =
      recipe.name.toLowerCase().includes(normalizedSearchQuery) ||
      recipe.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(normalizedSearchQuery)
      )
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory
    const matchesFavorites = !showFavouritesOnly || favourites.includes(recipe.id)
    const matchesTime = Number(recipe.time) <= maxTime;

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
      
      {filteredRecipes.length === 0 ?  (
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
        <RecipeCard
          key={recipe.id}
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
      ))}
      </main>
      )}
       
    </div>
  )
}

export default App
