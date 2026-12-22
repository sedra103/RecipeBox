import '../styles/CategoryFilter.css'

const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];
const MIN_TIME = 10;
const MAX_TIME = 60;

function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  showFavouritesOnly,
  favourites,
  setShowFavouritesOnly,
  maxTime,
  setMaxTime,
}) {
  const timeProgress = ((maxTime - MIN_TIME) / (MAX_TIME - MIN_TIME)) * 100;

  return (
    <div className="recipe-filter-controls">
      <div className="category-filter" role="group" aria-label="Filter recipes by category">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`category-filter__btn category-filter__btn--${category.toLowerCase()} ${isActive ? 'category-filter__btn--active' : ''}`}
              onClick={() => onSelectCategory(category)}
              aria-pressed={isActive}
            >
              {category}
            </button>
          )
        })}
      </div>

      <div className="recipe-filter-panel">
        <label className="favourites-toggle">
          <input
            type="checkbox"
            className="favourites-switch"
            checked={showFavouritesOnly}
            onChange={(event) => setShowFavouritesOnly(event.target.checked)}
          />
          <span className="favourites-switch__slider" aria-hidden="true" />
          <span className="favourites-toggle__label">
            Show favourites only <span className="favourites-toggle__count">({favourites.length})</span>
          </span>
        </label>
        
        <label className="time-filter">
          <span className="time-filter__label">Max {maxTime} min</span>
          <input
            className="time-filter__range"
            type="range"
            min={MIN_TIME}
            max={MAX_TIME}
            step="5"
            value={maxTime}
            onChange={(event) => setMaxTime(Number(event.target.value))}
            aria-label="Maximum cooking time"
            style={{ '--range-progress': `${timeProgress}%` }}
          />
        </label>
      </div>
    </div>
  )
}

export default CategoryFilter