import '../styles/SearchBar.css'


function SearchBar({ searchQuery, onSearchChange }) {
    return(

        <label className="search-card">
            <div className="search-bar">
            <div className="icon">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#657789" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="feather feather-search"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
            <div className="input-container">
                <form>
                    <input type="search" className="search-bar__input"
             value={searchQuery}
             onChange={(e)=> onSearchChange(e.target.value)}
             placeholder="Search recipes by name..."
             aria-label="Search recipes by name">
            </input>
                </form>
                
            </div>
            
        </div>
        </label>
    )
}

export default SearchBar;