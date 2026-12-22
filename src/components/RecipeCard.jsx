import IngredientList from './IngredientList';
import '../styles/RecipeCard.css';
import VegIcon from '../assets/icons/vegIcon.jsx';
import NonVegIcon from '../assets/icons/nonVegIcon.jsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';

function RecipeCard({  id, name, category, time, image, ingredients, veg, isFavourite, onToggleFavourite }) {
  return (
    <article className="card rb-card">
        <div className="recipe-card__media">
              <button
              type="button"
              className={`recipe-card__fav${isFavourite ? ' recipe-card__fav--active' : ''}`}
              onClick={(event) => {
                event.preventDefault()
                event.stopPropagation()
                onToggleFavourite(id)
              }}
              aria-label={isFavourite ? `Remove ${name} from favourites` : `Add ${name} to favourites`}
              aria-pressed={isFavourite}>
              <FontAwesomeIcon icon={isFavourite ? faHeartSolid : faHeartRegular}/>
              </button>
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