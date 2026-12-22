import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import Header from "../components/Header.jsx"
import "../styles/RecipePage.css"

function RecipePage(){
    const { id } = useParams()
    const [recipe, setRecipe] = useState(null)
    const [status, setStatus] = useState("loading")

    useEffect(()=>{

        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
            .then(res => {
                if (!res.ok) throw new Error("Could not load recipe")
                return res.json()
            })
            .then(data => {
                const meal = data.meals?.[0]
                if (!meal) {
                    setStatus("not-found")
                    return
                }

                const ingredients = Array.from({ length: 20 }, (_, index) => {
                    const ingredient = meal[`strIngredient${index + 1}`]?.trim()
                    const measure = meal[`strMeasure${index + 1}`]?.trim()
                    return ingredient ? `${measure ? `${measure} ` : ""}${ingredient}` : null
                }).filter(Boolean)

                setRecipe({
                    name: meal.strMeal,
                    category: meal.strCategory,
                    cuisine: meal.strArea,
                    image: meal.strMealThumb,
                    instructions: meal.strInstructions,
                    ingredients
                })
                setStatus("ready")
            })
            .catch(error => {
                if (error.name !== "AbortError") setStatus("error")
            })
    },[id])

    if (status === "loading") {
        return (
            <main className="recipe-detail-container">
                <Header />
                <h2 className="recipe-detail-status">Loading recipe...</h2>
            </main>
        )
    }

    if (status !== "ready" || !recipe) {
        return (
            <main className="recipe-detail-container">
                <Header />
                <div className="recipe-detail-status">
                    <h2>{status === "not-found" ? "Recipe not found" : "Could not load recipe"}</h2>
                    <Link className="recipe-detail-back" to="/">Back to recipes</Link>
                </div>
            </main>
        )
    }

    const instructionSteps = recipe.instructions
        ?.split(/\r?\n/)
        .map(step => step.trim())
        .map(step => step.replace(/^(?:step\s*)?\d+\s*[.):-]\s*/i, ""))
        .filter(Boolean) ?? []

    return(
        <main className="recipe-detail-container">
            <Header />
            <Link className="recipe-detail-back" to="/">&#8592; Back to recipes</Link>

            <article className="recipe-detail">
                <div className="recipe-detail-hero">
                    <img src={recipe.image} alt={recipe.name} />
                </div>

                <div className="recipe-detail-content">
                    <div className="recipe-detail-heading">
                        <h1>{recipe.name}</h1>
                        <div className="recipe-detail-meta">
                            {recipe.category && (
                                <span className={`rb-badge rb-badge--${recipe.category.toLowerCase()}`}>
                                    {recipe.category}
                                </span>
                            )}
                            {recipe.cuisine && (
                                <span className="recipe-detail-cuisine">{recipe.cuisine} cuisine</span>
                            )}
                        </div>
                    </div>

                    <div className="recipe-detail-sections">
                        <section className="recipe-detail-ingredients">
                            <h2>Ingredients</h2>
                            {recipe.ingredients.length > 0 ? (
                                <ul>
                                    {recipe.ingredients.map((ingredient, index) => (
                                        <li key={`${ingredient}-${index}`}>{ingredient}</li>
                                    ))}
                                </ul>
                            ) : <p>No ingredients listed.</p>}
                        </section>

                        <section className="recipe-detail-instructions">
                            <h2>Instructions</h2>
                            {instructionSteps.length > 0 ? (
                                <ol>
                                    {instructionSteps.map((step, index) => (
                                        <li key={`${index}-${step}`}>
                                            <span>{step}</span>
                                        </li>
                                    ))}
                                </ol>
                            ) : <p>No instructions listed.</p>}
                        </section>
                    </div>
                </div>
            </article>
        </main>
    )

}

export default RecipePage;