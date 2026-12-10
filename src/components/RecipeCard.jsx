import IngredientList from './IngredientList';
import '../styles/RecipeCard.css';
import VegIcon from '../assets/icons/vegIcon.jsx';
import NonVegIcon from '../assets/icons/nonVegIcon.jsx';

function RecipeCard({  name, category, time, image, ingredients, veg }) {
  return (
    <article className="card rb-card">
        <div className="recipe-card__media">
            <img src={image} alt={name} />
        </div>
        <div className="recipe-card__badges">
            { category && <span className={`rb-badge rb-badge--${category.toLowerCase()}`}>{category}</span> }
            {veg ? <span className="rb-badge rb-badge--veg"><VegIcon /> Veg</span> : <span className="rb-badge rb-badge--non-veg"><NonVegIcon /> Non-veg</span>}
        </div>
      <h2>{name}</h2>
      <IngredientList ingredients={ingredients} emptyHeading="No ingredients added" time={time} />
    </article>
  );
}

export default RecipeCard;