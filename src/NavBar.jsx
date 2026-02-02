import "./NavBar.css";
import logo from "./assets/cp-logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Bar from "./Bar";
import { useState } from "react";
import { useAuth } from "./context/AuthContext";

const NavBar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const hideNavRoutes = ["/Signup", "/SignIn"];

  const genres = [
    "Action", "Adventure", "Animation", "Comedy", "Crime",
    "Drama", "Family", "Fantasy", "History", "Horror", "Music", "Mystery",
    "Romance", "Science Fiction", "Thriller", "War", "Western"
  ];

  const years = Array.from({ length: 36 }, (_, i) => 2025 - i);

  if (hideNavRoutes.includes(location.pathname)) return null;

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) {
      params.append('q', searchQuery.trim());
    }
    if (selectedYear) {
      params.append('year', selectedYear);
    }
    if (selectedGenre) {
      params.append('genre', selectedGenre);
    }
    navigate(`/search?${params.toString()}`);
    setShowFilters(false);
  };

  const goToTrending = () => {
    if (location.pathname === "/") {
      window.dispatchEvent(new CustomEvent("scroll-to-trending"));
    } else {
      navigate("/?scroll=trending");
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="navbar">
      <img src={logo} alt="Logo" />
      <ul>
        <li><Link to="">Home</Link></li>
        {!user ? (
          <li><Link to="/signin">Sign In</Link></li>
        ) : (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><button onClick={handleLogout} className="nav-button-link">Logout</button></li>
          </>
        )}
        <li><Link to="/featured">Featured</Link></li>
        <li><button onClick={goToTrending} className="nav-button-link">Trending</button></li>
        <li className="search-container">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="button" className="filter-button" onClick={() => setShowFilters(!showFilters)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
            </button>
            <button type="submit" className="search-button">Search</button>
          </form>
          {showFilters && (
            <div className="filter-popup">
              <div className="filter-section">
                <h3>Year</h3>
                <div className="filter-options">
                  {years.map(year => (
                    <label key={year} className="filter-option">
                      <input
                        type="radio"
                        name="year"
                        value={year}
                        checked={selectedYear === year.toString()}
                        onChange={(e) => setSelectedYear(e.target.value)}
                      />
                      <span>{year}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="filter-section">
                <h3>Genre</h3>
                <div className="filter-options">
                  {genres.map(genre => (
                    <label key={genre} className="filter-option">
                      <input
                        type="radio"
                        name="genre"
                        value={genre}
                        checked={selectedGenre === genre}
                        onChange={(e) => setSelectedGenre(e.target.value)}
                      />
                      <span>{genre}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="filter-actions">
                <button type="button" onClick={() => {
                  setSelectedYear("");
                  setSelectedGenre("");
                }} className="clear-filters">
                  Clear Filters
                </button>
                <button type="button" onClick={() => setShowFilters(false)} className="close-filters">
                  Close
                </button>
              </div>
            </div>
          )}
        </li>
        <Bar></Bar>
      </ul>
    </div>
  );
};

export default NavBar;
