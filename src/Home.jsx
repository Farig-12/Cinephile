import { Link } from "react-router-dom";
import "./Home.css";
import MovieTitle from "./MovieTitle";
import ReadButton from "./ReadButton";
import MovieBar from "./MovieBar";
import MovieSlider from "./MovieSlider";
import MovieReviews from "./components/MovieReviews";
import Footer from "./components/Footer";
import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const trendingRef = useRef(null);
  const [searchParams] = useSearchParams();

  const scrollToTrending = () => {
    trendingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (searchParams.get("scroll") === "trending") {
      scrollToTrending();
    }
  }, [searchParams]);

  useEffect(() => {
    const handleScrollEvent = () => scrollToTrending();
    window.addEventListener("scroll-to-trending", handleScrollEvent);
    return () => window.removeEventListener("scroll-to-trending", handleScrollEvent);
  }, []);

  return (
    <>
      <div className="home">
        <MovieTitle />
        <ReadButton className="read" />
        <p className="para1">
          Track films you've watched.<br />
          Save those you want to see. <br />
          Tell your friends what's good.
        </p>
        <p className="para2">Join The Journey</p>
        <Link to="/Signup" className="btn1">Sign UP</Link>
        <p className="para3">Featured</p>
        <p className="para4">Discover our handpicked selection of featured movies, showcasing the best in</p>
        <p className="para5">storytelling and cinematography</p>
        <MovieBar/>
        <p className="para6" ref={trendingRef}>Trending</p>
        <MovieSlider/>
        <p className="para7">Write and share reviews. Compile your own lists. Share your life in film.</p>
        <p className="para8">Below are some latest reviews. <Link to="/Signup" className="p8-Sign" >Sign Up</Link> to create your own.</p>
        <MovieReviews />
      </div>
      <Footer/>
    </>
  );
};

export default Home;