import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './UserDashboard.css';
import Footer from './Footer';

// Sample movie database with genres
const movieDatabase = [
  { id: 1, title: 'Inception', genre: 'Action', poster: '/assets/inception.jpg', rating: 8.8 },
  { id: 2, title: 'The Dark Knight', genre: 'Action', poster: '/assets/darkknight.jpg', rating: 9.0 },
  { id: 3, title: 'Interstellar', genre: 'Science Fiction', poster: '/assets/interstellar.jpg', rating: 8.6 },
  { id: 4, title: 'The Matrix', genre: 'Science Fiction', poster: '/assets/matrix.jpg', rating: 8.7 },
  { id: 5, title: 'Pulp Fiction', genre: 'Crime', poster: '/assets/pulpfiction.jpg', rating: 8.9 },
  { id: 6, title: 'The Shawshank Redemption', genre: 'Drama', poster: '/assets/shawshank.jpg', rating: 9.3 },
  { id: 7, title: 'Fight Club', genre: 'Drama', poster: '/assets/fightclub.jpg', rating: 8.8 },
  { id: 8, title: 'The Godfather', genre: 'Crime', poster: '/assets/godfather.jpg', rating: 9.2 },
  { id: 9, title: 'Parasite', genre: 'Drama', poster: '/assets/parasite.jpg', rating: 8.5 },
  { id: 10, title: 'Joker', genre: 'Drama', poster: '/assets/joker.jpg', rating: 8.4 }
];

const UserDashboard = () => {
  const [personalInfo, setPersonalInfo] = useState({
    email: 'mharis4506@gmail.com',
    username: 'Movie_Papa',
    password: '',
    newPassword: '',
    typeAgain: ''
  });

  // Sample watchlist - in a real app, this would come from the backend
  const [watchlist, setWatchlist] = useState([
    { id: 1, title: 'Inception', genre: 'Action' },
    { id: 2, title: 'The Matrix', genre: 'Science Fiction' },
    { id: 3, title: 'Pulp Fiction', genre: 'Crime' }
  ]);

  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Get unique genres from watchlist
  const watchlistGenres = [...new Set(watchlist.map(movie => movie.genre))];

  // Generate recommendations based on watchlist genres
  useEffect(() => {
    const getRecommendations = () => {
      // Filter movies that match the genres in watchlist
      const genreMatches = movieDatabase.filter(movie => 
        watchlistGenres.includes(movie.genre)
      );

      // Sort by rating and get top 5
      const sortedRecommendations = genreMatches
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

      setRecommendedMovies(sortedRecommendations);
    };

    getRecommendations();
  }, [watchlistGenres]);

  const reviews = [
    {
      name: 'Donal Trump',
      rating: 4,
      likes: '7.6k',
      text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.'
    },
    {
      name: 'Putin Escobar',
      rating: 1,
      likes: '7.6k',
      text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.'
    },
    {
      name: 'Putin Escobar',
      rating: 5,
      likes: '7.6k',
      text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.'
    },
    {
      name: 'Maryann Rowaz',
      rating: 1,
      likes: '7.6k',
      text: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.'
    }
  ];

  const notifications = [
    { id: 15489, text: 'Liked Your Review', time: '2 mins ago' },
    { id: 15485, text: 'Liked Your Review', time: '2 mins ago' },
    { id: 15487, text: 'Liked Your Review', time: '2 mins ago' },
    { id: 15589, text: 'Liked Your Review', time: '2 mins ago' }
  ];

  const customList = [
    { id: 1, title: 'Area 51' },
    { id: 2, title: 'Bad Bunny' },
    { id: 3, title: 'Oppenheimer' },
    { id: 4, title: 'Dune' },
    { id: 5, title: 'LUCY' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    // Handle update logic here
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % recommendedMovies.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + recommendedMovies.length) % recommendedMovies.length);
  };

  return (
    <>
      <div className="user-dashboard">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome</h1>
            <h2>Muhammad Haris</h2>
          </div>
          <div className="header-actions">
            <Link to="/">Home</Link>
            <button className="logout-btn">→</button>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="left-section">
            <div className="personal-info-card">
              <h3>Personal Info</h3>
              <form onSubmit={handleUpdate}>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={personalInfo.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    name="username"
                    value={personalInfo.username}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="password-section">
                  <div className="form-group">
                    <label>Password</label>
                    <div className="password-input">
                      <input
                        type="password"
                        name="password"
                        value={personalInfo.password}
                        onChange={handleInputChange}
                      />
                      <button type="button" className="show-password">👁</button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>New Password</label>
                    <div className="password-input">
                      <input
                        type="password"
                        name="newPassword"
                        value={personalInfo.newPassword}
                        onChange={handleInputChange}
                      />
                      <button type="button" className="show-password">👁</button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Type Again</label>
                    <div className="password-input">
                      <input
                        type="password"
                        name="typeAgain"
                        value={personalInfo.typeAgain}
                        onChange={handleInputChange}
                      />
                      <button type="button" className="show-password">👁</button>
                    </div>
                  </div>
                </div>
                <button type="submit" className="update-btn">Update</button>
              </form>
            </div>

            <div className="watchlist-section">
              <h3>Your Watchlist</h3>
              <div className="watchlist-movies">
                {watchlist.map((movie) => (
                  <div key={movie.id} className="watchlist-item">
                    <span className="movie-title">{movie.title}</span>
                    <span className="movie-genre">{movie.genre}</span>
                    <button className="remove-btn">×</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="reviews-section">
              <h3>Your Reviews</h3>
              {reviews.map((review, index) => (
                <div key={index} className="review-card">
                  <div className="review-header">
                    <span className="reviewer-name">{review.name}</span>
                    <div className="review-actions">
                      <div className="rating">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < review.rating ? 'star filled' : 'star'}>★</span>
                        ))}
                      </div>
                      <span className="likes">♥ {review.likes}</span>
                      <button className="delete-btn">×</button>
                    </div>
                  </div>
                  <p className="review-text">{review.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="right-section">
            <div className="recommended-section">
              <h3>Recommended Based on Your Watchlist</h3>
              <div className="movie-carousel">
                <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
                <div className="movie-cards">
                  {recommendedMovies.map((movie, index) => (
                    <div 
                      key={movie.id} 
                      className={`movie-card ${index === currentSlide ? 'active' : ''}`}
                    >
                      <img src={movie.poster} alt={movie.title} />
                      <div className="movie-info">
                        <h4>{movie.title}</h4>
                        <p className="movie-genre">{movie.genre}</p>
                        <p className="movie-rating">★ {movie.rating}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="carousel-btn next" onClick={nextSlide}>›</button>
              </div>
            </div>

            <div className="notifications-section">
              <h3>Notifications</h3>
              <div className="notifications-list">
                {notifications.map((notification) => (
                  <div key={notification.id} className="notification-item">
                    <span className="notification-dot">•</span>
                    <span className="notification-text">
                      User_{notification.id} {notification.text}
                    </span>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="custom-list-section">
              <h3>Your Custom List</h3>
              <div className="custom-list">
                {customList.map((item, index) => (
                  <div key={item.id} className="list-item">
                    <span className="item-number">{index + 1}.</span>
                    <span className="item-title">{item.title}</span>
                    {index === 0 && <button className="delete-btn">×</button>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default UserDashboard; 