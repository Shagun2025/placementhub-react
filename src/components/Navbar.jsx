import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

// Shared navigation bar across PlacementHub pages
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  // Handle navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Determine active states
  const isHome = pathname === '/' || pathname === '/index.html';
  const isDashboard = pathname === '/dashboard' || pathname === '/dashboard.html';
  const isDsa =
    pathname.startsWith('/dsa') ||
    pathname.startsWith('/notes') ||
    pathname.startsWith('/progress') ||
    pathname.startsWith('/saved') ||
    pathname.startsWith('/mock-interview');
  const isQuiz = pathname === '/quiz' || pathname === '/quiz.html';
  const isAptitude = pathname === '/aptitude' || pathname === '/aptitude.html';
  const isExperience =
    pathname.startsWith('/experience') || pathname.startsWith('/share-experience');

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="navbar-logo">
        PlacementHub
      </Link>

      <div className={`navbar-center ${mobileMenuOpen ? 'active' : ''}`}>
        <Link to="/" className={`nav-link ${isHome ? 'active' : ''}`}>
          Home
        </Link>
        <Link to="/dashboard" className={`nav-link ${isDashboard ? 'active' : ''}`}>
          Dashboard
        </Link>
        <Link to="/dsa" className={`nav-link ${isDsa ? 'active' : ''}`}>
          DSA
        </Link>
        <Link to="/quiz" className={`nav-link ${isQuiz ? 'active' : ''}`}>
          Quiz
        </Link>
        <Link to="/aptitude" className={`nav-link ${isAptitude ? 'active' : ''}`}>
          Aptitude
        </Link>
        <Link to="/experience" className={`nav-link ${isExperience ? 'active' : ''}`}>
          Experience
        </Link>
      </div>

      <div className="navbar-right">
        <ThemeToggle />
        <Link to="/signin" className="btn btn-secondary btn-sm">
          Sign In
        </Link>
        <Link to="/signup" className="btn btn-primary btn-sm">
          Sign Up
        </Link>
      </div>

      <div
        className="hamburger"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle Navigation Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
