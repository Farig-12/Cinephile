import React from 'react'
import { Link } from 'react-router-dom'
import "./MovieCard.css"

const MovieCard = ({title, id}) => {
  return (
    <Link to={`/movie/${id || 1}`} className="movie-card">
      <div className="movie-placeholder">{title}</div>
    </Link>
  )
}

export default MovieCard