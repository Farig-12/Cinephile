import React, { useState } from 'react';
import './AdminDashboard.css';
import { Link } from 'react-router-dom';

const AwardCategory = ({ title, movies }) => (
  <div className="award-category">
    <h3>{title}</h3>
    <div className="award-list">
      {movies.map((movie, index) => (
        <div key={index} className="award-item">
          <div className="left">
            <span className="rank">{movie.rank}.</span>
            <span className="title" title={movie.title}>{movie.title}</span>
          </div>
          <div className="right">
            <span className="votes">Votes: {movie.votes}</span>
            <button className="delete-btn">×</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const AdminDashboard = () => {
  const [personalInfo, setPersonalInfo] = useState({
    email: 'mharis4506@gmail.com',
    username: 'Movie_Papa',
    password: '',
    newPassword: '',
    typeAgain: ''
  });

  const [searchQuery, setSearchQuery] = useState('');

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

  const awardsData = {
    movieOfTheYear: [
      { rank: 1, title: 'Doctor Strange', votes: '69k' },
      { rank: 2, title: 'Dolittle', votes: '59k' },
      { rank: 3, title: 'Oppenheimer', votes: '55k' },
      { rank: 4, title: 'Dune', votes: '51k' },
    ],
    bestAction: [
      { rank: 1, title: 'Doctor Strange in the Multiverse of Madness', votes: '69k' },
      { rank: 2, title: 'Dolittle', votes: '55k' },
      { rank: 3, title: 'Oppenheimer', votes: '51k' },
      { rank: 4, title: 'Dune', votes: '45k' },
    ],
    bestAnimation: [
      { rank: 1, title: 'Doctor Strange', votes: '58k' },
      { rank: 2, title: 'Dolittle', votes: '55k' },
      { rank: 3, title: 'Oppenheimer', votes: '52k' },
      { rank: 4, title: 'Dune', votes: '48k' },
    ]
  };

  const userReviews = [
    {
      name: 'Daniel Trump',
      rating: 5,
      likes: '7.6k',
      comment: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.'
    },
    {
      name: 'Putin Escobar',
      rating: 1,
      likes: '7.6k',
      comment: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.'
    },
    // Add more reviews as needed
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="welcome-section">
          <h1>Welcome</h1>
          <h2>Muhammad Haris</h2>
        </div>
        <div className="header-actions">
          <span>Admin</span>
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
                  <input
                    type="password"
                    name="password"
                    value={personalInfo.password}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={personalInfo.newPassword}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Type Again</label>
                  <input
                    type="password"
                    name="typeAgain"
                    value={personalInfo.typeAgain}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <button type="submit" className="update-btn">Update</button>
            </form>
          </div>

          <div className="search-section">
            <input
              type="text"
              placeholder="Search User"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="user-details">
            <h3>User Details</h3>
            <div className="user-info">
              <p>{personalInfo.email}</p>
              <div className="username-display">
                <span>{personalInfo.username}</span>
                <button className="delete-btn">×</button>
              </div>
            </div>
          </div>
        </div>

        <div className="right-section">
          <div className="awards-section">
            <AwardCategory title="Movie Of The Year" movies={awardsData.movieOfTheYear} />
            <AwardCategory title="Best Action Movie" movies={awardsData.bestAction} />
            <AwardCategory title="Best Animation" movies={awardsData.bestAnimation} />
          </div>

          <div className="user-reviews">
            <h3>User Reviews</h3>
            {userReviews.map((review, index) => (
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
                <p className="review-text">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
