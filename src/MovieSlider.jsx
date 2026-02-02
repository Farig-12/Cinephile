import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./MovieSlider.css";

const movies = [
  {
    title: "CAPTAIN AMERICA: BRAVE NEW WORLD",
    image: "https://movies.sterkinekor.co.za/CDN/media/entity/get/FilmTitleGraphic/HO00003393?referenceScheme=HeadOffice&allowPlaceHolder=true", 
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat...",
  },
  {
    title: "MARCO",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCnOmU1E3ofJhgmLpe3lQISfgmunDj9pvVAQ&s", 
    description: "Second movie description here...",
  },
  // Add more movies 
];

const MovieSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
  };

  return (
    <div className="slider-container">
      <button className="nav-btn left" onClick={prevSlide}>
        ◀
      </button>
      <div className="slider-content">
        <div className="movie-image">
          <img src={movies[currentIndex].image} />
        </div>
        <div className="movie-detail">
          <h1 className="movie-title1">{movies[currentIndex].title}</h1>
          <p className="movie-description">{movies[currentIndex].description}</p>
          <Link to="/movie/:id">
            <button className="read-btn">READ</button>
          </Link>
        </div>
      </div>
      <button className="nav-btn right" onClick={nextSlide}>
        ▶
      </button>
    </div>
  );
};

export default MovieSlider;
