import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Shared sidebar for DSA section pages (dsa, notes, progress, saved, mock-interview)
export default function DsaNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  const isDsaActive = pathname === '/dsa' || pathname === '/dsa.html';
  const isNotesActive = pathname === '/notes' || pathname === '/notes.html';
  const isProgressActive = pathname === '/progress' || pathname === '/progress.html';
  const isSavedActive = pathname === '/saved' || pathname === '/saved.html';
  const isMockActive = pathname === '/mock-interview' || pathname === '/mock-interview.html';

  const toggleSidebar = (e) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <aside className={`dsa-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-toggle" onClick={toggleSidebar} title="Toggle Sidebar">
        <i className={`fas ${isOpen ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
      </div>
      <nav className="sidebar-nav">
        <Link
          to="/dsa"
          className={`sidebar-link ${isDsaActive ? 'active' : ''}`}
          onClick={handleLinkClick}
        >
          <i className="fas fa-code"></i>
          <span>DSA Sheet</span>
        </Link>
        <Link
          to="/notes"
          className={`sidebar-link ${isNotesActive ? 'active' : ''}`}
          onClick={handleLinkClick}
        >
          <i className="fas fa-book"></i>
          <span>Downloadable Notes</span>
        </Link>
        <Link
          to="/progress"
          className={`sidebar-link ${isProgressActive ? 'active' : ''}`}
          onClick={handleLinkClick}
        >
          <i className="fas fa-chart-line"></i>
          <span>Progress Tracker</span>
        </Link>
        <Link
          to="/saved"
          className={`sidebar-link ${isSavedActive ? 'active' : ''}`}
          onClick={handleLinkClick}
        >
          <i className="fas fa-bookmark"></i>
          <span>Saved Problems</span>
        </Link>
        <Link
          to="/mock-interview"
          className={`sidebar-link ${isMockActive ? 'active' : ''}`}
          onClick={handleLinkClick}
        >
          <i className="fas fa-robot"></i>
          <span>AI Mock Interview</span>
        </Link>
      </nav>
    </aside>
  );
}
