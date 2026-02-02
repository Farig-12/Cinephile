import React from 'react';
import './MovieReviews.css';

const reviews = [
    /*here have to make it dynamic */
  {
    id: 1,
    movieTitle: 'The Parasite',
    movieImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOvHjw351NPye4UJ8NqlFz3r8yS6WCwjzPNw&s',
    rating: 4,
    reviewerName: 'David Rose',
    review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.'
  },
  {
    id: 2,
    movieTitle: 'The Cell',
    movieImage: '/assets/cell.jpg',
    rating: 2,
    reviewerName: 'John Smith',
    review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.'
  },
  {
    id: 3,
    movieTitle: 'Paddington In Peru',
    movieImage: '/assets/paddington.jpg',
    rating: 4,
    reviewerName: 'Chris Davis',
    review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.'
  },
  {
    id: 4,
    movieTitle: 'Little Miss Sunshine',
    movieImage: '/assets/littlemiss.jpg',
    rating: 4,
    reviewerName: 'Sarah Wilson',
    review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.'
  }
];

const MovieReviews = () => {
  return (
    <div className="movie-reviews">
      {reviews.map(review => (
        <div key={review.id} className="review-item">
          <div className="review-image">
            <img src={review.movieImage} />
          </div>
          <div className="review-content">
            <div className="review-header">
              <h3>{review.movieTitle}</h3>
              <div className="rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < review.rating ? 'star filled' : 'star'}>★</span>
                ))}
              </div>
            </div>
            <div className="review-info">
              <span className="reviewer-name">{review.reviewerName}</span>
            </div>
            <p className="review-text">{review.review}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MovieReviews; 