import '../recipebox-index.css'
import logoImg from '../assets/logo_recipebox.jpg'
import '../styles/Header.css'

function Header() {
  return (
    <header>
        <div className="logo">
            <img src={logoImg} alt="Recipe Box Logo" />
            <div className="logo-text">
                <h1 className="rb-wordmark">RecipeBox</h1>
                <p className="rb-caption">Finder & Meal Planner</p>
            </div>
        </div>
      
    </header>
  );
}

export default Header;