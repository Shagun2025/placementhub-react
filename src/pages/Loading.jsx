import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/loading.css';

// Loading page with automated 3-second redirect to home
export default function Loading() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add('loading-page-active');
    const timer = setTimeout(() => {
      navigate('/');
    }, 3000);

    return () => {
      document.body.classList.remove('loading-page-active');
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <div className="loading-container">
      {/* Animated background shapes */}
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>

      {/* Main loading content */}
      <div className="loading-content">
        {/* Logo */}
        <div className="loading-logo">
          <span className="logo-text">PlacementHub</span>
        </div>

        {/* Animated tagline */}
        <p className="loading-tagline">Your Complete Placement Preparation Platform</p>

        {/* Animated loading spinner */}
        <div className="spinner">
          <div className="spinner-ring"></div>
        </div>

        {/* Loading text */}
        <p className="loading-text">Preparing your platform...</p>
      </div>

      {/* Progress bar */}
      <div className="progress-container">
        <div className="progress-bar"></div>
      </div>
    </div>
  );
}
