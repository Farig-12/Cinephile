import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import './MovieDetails.css';

// Mock movie database - In a real app, this would come from an API
const moviesDatabase = {
  'doctor-strange': {
    id: 'doctor-strange',
    title: 'Doctor Strange',
    year: '2016',
    director: 'Scott Derrickson',
    tagline: 'THE IMPOSSIBILITIES ARE ENDLESS',
    description: 'After his career is destroyed, a brilliant but arrogant surgeon gets a new lease on life when a sorcerer takes him under her wing and trains him to defend the world against evil.',
    rating: 2,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNShlRKeUxGF9yUZQFNyw5gTtH13FoEMS7JQ&s',
    cast: 'Benedict Cumberbatch, Chiwetel Ejiofor, Rachel McAdams, Benedict Wong, Mads Mikkelsen, Tilda Swinton',
    crew: {
      director: 'Scott Derrickson',
      producer: 'Kevin Feige',
      writer: 'Jon Spaihts, Scott Derrickson, C. Robert Cargill'
    },
    genre: 'Action, Adventure, Fantasy',
    duration: '1h 47m',
    ratings: {
      likes: 19,
      comments: 12
    },
    nominations: [
      { title: 'Doctor Strange', rank: 1, votes: 14 },
      { title: 'Dolitle', rank: 2, votes: 0 },
      { title: 'Oppenheimer', rank: 3, votes: 0 },
      { title: 'Dune', rank: 4, votes: 0 }
    ],
    reviews: [
      {
        author: 'Sarah Yang',
        rating: 5,
        likes: 7,
        time: '2 hours ago',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
      },
      {
        author: 'Ann Franklin',
        rating: 4,
        likes: 7,
        time: '2 hours ago',
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
      }
    ],
    relatedMovies: [
      {
        id: 'doctor-strange-multiverse',
        title: 'Doctor Strange: Multiverse of Madness',
        poster: '/assets/multiverse-of-madness.jpg'
      },
      {
        id: 'avengers-infinity-war',
        title: 'Avengers: Infinity War',
        poster: '/assets/infinity-war.jpg'
      }
    ]
  },
  'inception': {
    id: 'inception',
    title: 'Inception',
    year: '2010',
    director: 'Christopher Nolan',
    tagline: 'YOUR MIND IS THE SCENE OF THE CRIME',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    rating: 4,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOvHjw351NPye4UJ8NqlFz3r8yS6WCwjzPNw&s',
    cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page, Tom Hardy, Ken Watanabe, Cillian Murphy',
    crew: {
      director: 'Christopher Nolan',
      producer: 'Christopher Nolan, Emma Thomas',
      writer: 'Christopher Nolan'
    },
    genre: 'Action, Sci-Fi, Thriller',
    duration: '2h 28m',
    ratings: {
      likes: 25,
      comments: 18
    },
    nominations: [
      { title: 'Inception', rank: 1, votes: 20 },
      { title: 'Doctor Strange', rank: 2, votes: 14 },
      { title: 'Dolitle', rank: 3, votes: 0 },
      { title: 'Dune', rank: 4, votes: 0 }
    ],
    reviews: [
      {
        author: 'John Smith',
        rating: 5,
        likes: 12,
        time: '1 day ago',
        content: 'A masterpiece of modern cinema. The complex narrative and stunning visuals create an unforgettable experience.'
      },
      {
        author: 'Emma Davis',
        rating: 4,
        likes: 8,
        time: '2 days ago',
        content: 'While the plot is complex, the performances and direction make it an engaging watch from start to finish.'
      }
    ],
    relatedMovies: [
      {
        id: 'interstellar',
        title: 'Interstellar',
        poster: '/assets/interstellar.jpg'
      },
      {
        id: 'the-dark-knight',
        title: 'The Dark Knight',
        poster: 'https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@._V1_.jpg'
      }
    ]
  }
  // Add more movies as needed
};

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // API call
    setLoading(true);
    setTimeout(() => {
      const movieData = moviesDatabase[id];
      setMovie(movieData);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!movie) {
    return <div className="error">Movie not found</div>;
  }

  return (
    <div className="movie-details">
      {/* Blurred background */}
      <div className="movie-bg-blur" style={{ backgroundImage: `url(${movie.poster})` }} />
      <div className="movie-details-main">
        {/* Poster */}
        <div className="movie-details-poster">
          <img src={movie.poster} alt={movie.title} />
        </div>
        <div className="movie-details-info">
          <h1 className="movie-title">{movie.title}</h1>
          <div className="movie-meta">
            <span>{movie.year}</span>
            <span>Directed by {movie.director}</span>
          </div>
          <div className="movie-tagline">{movie.tagline}</div>
          <div className="movie-rating-row">
            <div className="rating">
              {[...Array(5)].map((_, index) => (
                <span key={index} className={index < movie.rating ? 'star filled' : 'star'}>★</span>
              ))}
            </div>
            <span className="rating-numbers">{movie.rating}.0</span>
          </div>
          <p className="movie-description">{movie.description}</p>
          <button className="rate-this-movie">Rate this movie</button>
          <button className="add-to-list">ADD TO List</button>
          <div className="movie-details-table">
            <div><b>Cast:</b> <span>{movie.cast}</span></div>
            <div><b>Crew:</b> <span>Director: {movie.crew.director} | Producer: {movie.crew.producer} | Writer: {movie.crew.writer}</span></div>
            <div><b>Genre:</b> <span>{movie.genre}</span></div>
            <div><b>Duration:</b> <span>{movie.duration}</span></div>
          </div>
        </div>
        <div className="movie-details-nominations">
          <h3>Nominated For<br />Movie Of The Year</h3>
          <ol className="nominations-list">
            {movie.nominations.map((nom, index) => (
              <li key={index} className={`nomination-item ${index === 0 ? 'leading' : ''}`}>
                <span className="rank">{nom.rank}.</span>
                <span className="title">{nom.title}</span>
                <span className="votes">{nom.votes}</span>
              </li>
            ))}
          </ol>
          <button className="vote-btn">vote</button>
        </div>
      </div>
      {/* Reviews and Related Movies */}
      <div className="movie-details-bottom">
        <div className="movie-details-reviews">
          <div className="enjoying-box">
            <h4>Enjoying our mini reviews?</h4>
            <p>Join us to write your own!</p>
            <button className="share-link">Share Link</button>
          </div>
          <h2>Recent Reviews</h2>
          <div className="reviews-list">
            {movie.reviews.map((review, index) => (
              <div key={index} className="review-card">
                <div className="review-header">
                  <div className="review-author">
                    <span className="author-name">{review.author}</span>
                    <div className="rating">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < review.rating ? 'star filled' : 'star'}>★</span>
                      ))}
                    </div>
                  </div>
                  <div className="review-meta">
                    <span className="likes">♥ {review.likes}</span>
                    <span className="time">{review.time}</span>
                  </div>
                </div>
                <p className="review-content">{review.content}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="movie-details-related">
          <h3>Related Movies</h3>
          <div className="related-movies-grid">
            {movie.relatedMovies && movie.relatedMovies.map((rel, idx) => (
              <Link to={`/movie/${rel.id}`} key={rel.id} className="related-movie-card">
                <img src={rel.poster} alt={rel.title} />
                <div>{rel.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails; 