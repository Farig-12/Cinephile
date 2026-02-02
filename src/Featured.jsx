import React from "react";
import { Link } from "react-router-dom";
import "./Featured.css";

const featuredMovie = {
  id: "inception",
  title: "Inception",
  year: "2010",
  genre: "Action, Sci-Fi, Thriller",
  poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOvHjw351NPye4UJ8NqlFz3r8yS6WCwjzPNw&s",
  description: "A mind-bending thriller that blurs the line between dream and reality.",
};

const topPicks = [
  {
    id: "doctor-strange",
    title: "Doctor Strange",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNShlRKeUxGF9yUZQFNyw5gTtH13FoEMS7JQ&s",
  },
  {
    id: "parasite",
    title: "Parasite",
    poster: "https://m.media-amazon.com/images/I/91KkWf50SoL._AC_SY679_.jpg",
  },
  {
    id: "the-dark-knight",
    title: "The Dark Knight",
    poster: "https://m.media-amazon.com/images/I/51EbJjlLw-L._AC_.jpg",
  },
  {
    id: "interstellar",
    title: "Interstellar",
    poster: "https://m.media-amazon.com/images/I/71n58Yhj2GL._AC_SY679_.jpg",
  },
  {
    id: "your-name",
    title: "Your Name",
    poster: "https://m.media-amazon.com/images/I/81nCqK8QJwL._AC_SY679_.jpg",
  },
  {
    id: "coco",
    title: "Coco",
    poster: "https://m.media-amazon.com/images/I/81zA5WQnQ-L._AC_SY679_.jpg",
  },
];

const genres = [
  {
    name: "Action",
    movies: [topPicks[0], topPicks[2]],
  },
  {
    name: "Drama",
    movies: [topPicks[1], topPicks[3]],
  },
  {
    name: "Animation",
    movies: [topPicks[4], topPicks[5]],
  },
];

const community = [
  { user: "@MovieBuff123", text: "Inception blew my mind!" },
  { user: "@CineFan", text: "Doctor Strange's visuals are next level." },
];

const Featured = () => (
  <div className="featured-page">
    <section className="featured-hero">
      <h1>Discover the Best in Cinema</h1>
      <p>Handpicked selections, trending hits, and hidden gems – all in one place.</p>
      <Link to="/Signup" className="featured-cta">Join CinePhile</Link>
    </section>

    <section className="featured-movie">
      <h2>Featured Movie of the Week</h2>
      <div className="featured-movie-card">
        <img src={featuredMovie.poster} alt={featuredMovie.title} />
        <div className="featured-movie-info">
          <h3>{featuredMovie.title} <span>({featuredMovie.year})</span></h3>
          <div className="featured-movie-genre">{featuredMovie.genre}</div>
          <p>{featuredMovie.description}</p>
          <Link to={`/movie/${featuredMovie.id}`} className="read-more-btn">Read More</Link>
        </div>
      </div>
    </section>

    <section className="top-picks">
      <h2>Top Picks</h2>
      <div className="top-picks-grid">
        {topPicks.map(movie => (
          <Link to={`/movie/${movie.id}`} className="top-pick-card" key={movie.id}>
            <img src={movie.poster} alt={movie.title} />
            <div className="top-pick-title">{movie.title}</div>
          </Link>
        ))}
      </div>
    </section>

    <section className="genres-spotlight">
      <h2>Genres Spotlight</h2>
      <div className="genres-list">
        {genres.map(genre => (
          <div className="genre-block" key={genre.name}>
            <h4>{genre.name}</h4>
            <div className="genre-movies">
              {genre.movies.map(movie => (
                <Link to={`/movie/${movie.id}`} className="genre-movie-card" key={movie.id}>
                  <img src={movie.poster} alt={movie.title} />
                  <div>{movie.title}</div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="curation-blurb">
      <h2>Why These Movies?</h2>
      <p>Our featured list is curated by film lovers and industry experts, blending critical acclaim, audience favorites, and trending titles. Updated weekly!</p>
    </section>

    <section className="community-highlights">
      <h2>Community Highlights</h2>
      <div className="community-list">
        {community.map((item, idx) => (
          <div className="community-item" key={idx}>
            <span className="community-user">{item.user}</span>
            <span className="community-text">{item.text}</span>
          </div>
        ))}
      </div>
    </section>

    <section className="featured-cta-section">
      <h2>Ready to join the conversation?</h2>
      <Link to="/Signup" className="featured-cta">Sign Up</Link>
      <Link to="/search" className="featured-cta secondary">Browse All Movies</Link>
    </section>
  </div>
);

export default Featured; 