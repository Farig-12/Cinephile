import React, { useRef, useState, useEffect } from "react";
import "./MovieBar.css";
import MovieCard from "./MovieCard";

const movies = [
  { id: 1, title: "Paddington in Peru" },
  { id: 2, title: "Mickey 17" },
  { id: 3, title: "The Monkey" },
  { id: 4, title: "The Cell" },
  { id: 5, title: "Little Miss" },
  { id: 6, title: "Parasite" },
  { id: 7, title: "Inception" },
  { id: 8, title: "Inception" },
  { id: 9, title: "Inception" }
];

const MovieBar = () => {
  const scrollRef = useRef(null);
  const [showFadeLeft, setShowFadeLeft] = useState(false);
  const [showFadeRight, setShowFadeRight] = useState(true);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 250; // How much to move per click
      scrollRef.current.scrollTo({
        left: scrollRef.current.scrollLeft + (direction === "left" ? -scrollAmount : scrollAmount),
        behavior: "smooth", // This makes the movement smooth
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollLeft = scrollRef.current.scrollLeft;
      const scrollWidth = scrollRef.current.scrollWidth;
      const clientWidth = scrollRef.current.clientWidth;

      // When the user has scrolled to the left
      if (scrollLeft > 0) {
        setShowFadeLeft(true);
      } else {
        setShowFadeLeft(false);
      }

      // When the user has scrolled to the right (end)
      if (scrollLeft + clientWidth < scrollWidth) {
        setShowFadeRight(true);
      } else {
        setShowFadeRight(false);
      }
    };

    // Add scroll event listener
    if (scrollRef.current) {
      scrollRef.current.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (scrollRef.current) {
        scrollRef.current.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  return (
    <>
      <button className="scroll-btn left" onClick={() => scroll("left")}>
        ◀
      </button>

      {/* Movie container */}
      <div className="movie-bar-container">
         <div className={`fade-left ${showFadeLeft ? "" : "hidden"}`}></div>

        <div className="movie-bar" ref={scrollRef}>
          {movies.map((movie, index) => (
            <MovieCard key={index} title={movie.title} id={movie.id} />
          ))}
        </div>

        <div className={`fade-right ${showFadeRight ? "" : "hidden"}`}></div>
      </div>

      <button className="scroll-btn right" onClick={() => scroll("right")}>
        ▶
      </button>
    </>
  );
};

export default MovieBar;