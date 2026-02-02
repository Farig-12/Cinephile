import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './SignIn.css';

// Dummy users for frontend-only login
const dummyUsers = [
  {
    email: 'user1@example.com',
    password: 'password123',
    name: 'User One'
  },
  {
    email: 'user2@example.com',
    password: 'password456',
    name: 'User Two'
  }
];

const SignIn = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Dummy user check
    const user = dummyUsers.find(
      (u) => u.email === formData.email && u.password === formData.password
    );
    if (user) {
      // Simulate successful login (set user in localStorage or context if needed)
      localStorage.setItem('cinephile_dummy_user', JSON.stringify(user));
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
      setIsLoading(false);
      return;
    }

    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        const from = location.state?.from?.pathname || '/';
        navigate(from, { replace: true });
      } else {
        setError(result.error || 'Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signin-container">
      <Link to="/" className="back-home">
        ← Back to Home
      </Link>
      <div className="signin-card">
        <h1 className="welcome-text">Welcome To</h1>
        <div className="logo-text">
          <span className="cine">CINE</span>
          <span className="phile">PHILE</span>
        </div>
        
        <div className="auth-tabs">
          <Link to="/signin" className="tab active">Login</Link>
          <Link to="/signup" className="tab">Signup</Link>
        </div>

        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit} className="signin-form">
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <button 
            type="submit" 
            className="login-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignIn; 