import Header from './components/Header.jsx'
import recipes from './data/recipes.js'
import './App.css'
import RecipeCard from './components/RecipeCard.jsx'

function App() {

  return (
    <div className="App">
      <Header />
      <main className="recipe-grid">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          name={recipe.name}
          category={recipe.category}
          time={recipe.time}
          image={recipe.image}
          ingredients={recipe.ingredients}
          veg={recipe.veg}
        />
      ))}
      </main>
    </div>
  )
}

export default App
