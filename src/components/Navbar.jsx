import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

// Shared navigation bar across PlacementHub pages
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, signOut } = useAuth();
  const pathname = location.pathname;

  // Handle navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('menu-open-lock');
    } else {
      document.body.classList.remove('menu-open-lock');
    }
    return () => document.body.classList.remove('menu-open-lock');
  }, [mobileMenuOpen]);

  const handleSignOut = () => {
    signOut();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const firstName = user?.fullName?.split(/\s+/)[0] || 'User';
  const initials = (user?.fullName || 'U')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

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
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'menu-open' : ''}`}>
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
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-user-pill" title={`Signed in as ${user.email}`}>
                <span className="nav-user-avatar">{initials}</span>
                <span className="nav-user-name">{firstName}</span>
              </Link>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleSignOut}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="btn btn-secondary btn-sm">
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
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

      <div
        className={`mobile-menu-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <Link to="/" className={isHome ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
          Home
        </Link>
        <Link to="/dashboard" className={isDashboard ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
          Dashboard
        </Link>
        <Link to="/dsa" className={isDsa ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
          DSA
        </Link>
        <Link to="/quiz" className={isQuiz ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
          Quiz
        </Link>
        <Link to="/aptitude" className={isAptitude ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
          Aptitude
        </Link>
        <Link to="/experience" className={isExperience ? 'active' : ''} onClick={() => setMobileMenuOpen(false)}>
          Experience
        </Link>
        <div className="mobile-menu-actions">
          {isAuthenticated ? (
            <>
              <div className="mobile-user-info">
                Signed in as <strong>{user.fullName}</strong>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleSignOut}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="btn btn-secondary btn-sm" onClick={() => setMobileMenuOpen(false)}>
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm" onClick={() => setMobileMenuOpen(false)}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}
