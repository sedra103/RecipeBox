import { useState } from 'react';
import '../styles/IngredientList.css';
import TimeIcon from '../assets/icons/timeIcon.jsx';

function IngredientList({ ingredients, emptyHeading, limit=3, time }) {
  const count = ingredients.length;
  let heading = emptyHeading;
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleIngredients = isExpanded ? ingredients : ingredients.slice(0, limit);
  if (count > 0) {
    const noun = count > 1 ? 'Ingredients' : 'Ingredient';
    heading = count + ' ' + noun;
  }
  return (
    <section>
        <div className="ingredient-list__header">
            <h2>{heading}</h2>
            {time != null && <span className="ingredient-list__time">
                            <TimeIcon /> {time} min</span> }
      </div>
      <ul>
      {visibleIngredients.map((item,index) =>
        <li key={index}>{item}</li>
      )}
      </ul>
      { (count > limit) && (
        <button type="button" onClick={() => setIsExpanded(prev => !prev) }>
          {isExpanded ? 'Show Less' : `...+ ${count - limit} more`}
        </button>
      )}
    </section>
  );
}

export default IngredientList;