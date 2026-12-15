import '../recipebox-index.css'
import '../styles/Header.css'

function Header() {
  return (
    <header>
        <div className="logo">
            <div className="logo-text">
                <p className="rb-wordmark">RecipeBox</p>
                <p className="rb-caption">Finder & Meal Planner</p>
            </div>
        </div>
      
    </header>
  );
}

export default Header;