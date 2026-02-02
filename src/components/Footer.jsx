import React from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";
import './Footer.css';

const Footer = () => {
  const navigate2 = useNavigate();
  const location2 = useLocation();

  const goToTrending = () => {
    if (location2.pathname === "/") {
      //already on home
      window.dispatchEvent(new CustomEvent("scroll-to-trending"));
    } else {
      navigate2("/?scroll=trending");
    }
  };
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <Link to="/">CINE PHILE</Link>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/featured">Featured</Link>
          <button onClick={goToTrending} className="footer-button-link">Trending</button>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 