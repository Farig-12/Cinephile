import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import './SearchResults.css';

// Mock movie database - In a real app, this would come from an API
const moviesDatabase = [
  {
    id: 'doctor-strange',
    title: 'Doctor Strange',
    year: '2016',
    director: 'Scott Derrickson',
    rating: 2,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNShlRKeUxGF9yUZQFNyw5gTtH13FoEMS7JQ&s',
    genre: 'Action, Adventure, Fantasy'
  },
  {
    id: 'inception',
    title: 'Inception',
    year: '2010',
    director: 'Christopher Nolan',
    rating: 4,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOvHjw351NPye4UJ8NqlFz3r8yS6WCwjzPNw&s',
    genre: 'Action, Sci-Fi, Thriller'
  },
  {
    id: 'interstellar',
    title: 'Interstellar',
    year: '2014',
    director: 'Christopher Nolan',
    rating: 5,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOvHjw351NPye4UJ8NqlFz3r8yS6WCwjzPNw&s',
    genre: 'Adventure, Drama, Sci-Fi'
  },
  {
    id: 'the-dark-knight',
    title: 'The Dark Knight',
    year: '2008',
    director: 'Christopher Nolan',
    rating: 5,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOvHjw351NPye4UJ8NqlFz3r8yS6WCwjzPNw&s',
    genre: 'Action, Crime, Drama'
  }
];

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const query = searchParams.get('q') || '';
  const year = searchParams.get('year') || '';
  const genre = searchParams.get('genre') || '';

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const results = moviesDatabase.filter(movie => {
        const matchesQuery = !query || 
          movie.title.toLowerCase().includes(query.toLowerCase()) ||
          movie.director.toLowerCase().includes(query.toLowerCase()) ||
          movie.genre.toLowerCase().includes(query.toLowerCase());
        
        const matchesYear = !year || movie.year === year;
        const matchesGenre = !genre || movie.genre.toLowerCase().includes(genre.toLowerCase());
        
        return matchesQuery && matchesYear && matchesGenre;
      });
      setSearchResults(results);
      setLoading(false);
    }, 500);
  }, [query, year, genre]);

  if (loading) {
    return <div className="loading">Searching...</div>;
  }

  return (
    <div className="search-results">
      <h2>Search Results for "{query}"</h2>
      {year && <h3>Year: {year}</h3>}
      {genre && <h3>Genre: {genre}</h3>}
      {searchResults.length === 0 ? (
        <div className="no-results">
          <p>No movies found matching your search.</p>
          <p>Try searching with different keywords or filters.</p>
        </div>
      ) : (
        <div className="results-grid">
          {searchResults.map(movie => (
            <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-card">
            <div className="movie-poster">
              <img src={movie.poster} alt={movie.title} />
              <div className="movie-overlay">
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <div className="movie-meta">
                    <span>{movie.year}</span>
                    <span>•</span>
                    <span>{movie.director}</span>
                  </div>
                  <div className="movie-rating">
                    {[...Array(5)].map((_, index) => (
                      <span key={index} className={index < movie.rating ? 'star filled' : 'star'}>★</span>
                    ))}
                  </div>
                  <div className="movie-genre">{movie.genre}</div>
                </div>
              </div>
            </div>
          </Link>          
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults; 