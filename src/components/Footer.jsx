import React from 'react';
import { Link } from 'react-router-dom';

// Shared Footer component
export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h4>About PlacementHub</h4>
            <p>
              PlacementHub is your complete placement preparation platform. We help students master DSA, aptitude, and interview skills to land their dream jobs.
            </p>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/dsa">DSA</Link></li>
              <li><Link to="/quiz">Quiz</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/experience">Interview Experiences</Link></li>
              <li><Link to="/aptitude">Aptitude Practice</Link></li>
              <li><a href="/#contact">Contact</a></li>
              <li><a href="#!">Blog</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <div className="footer-contact">
              <p><i className="fas fa-envelope"></i> contact@placementhub.com</p>
              <p><i className="fas fa-phone"></i> +91 (555) 123-4567</p>
              <p><i className="fas fa-map-marker-alt"></i> Bangalore, India</p>
              <div className="footer-social">
                <a href="#!" title="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="#!" title="Twitter"><i className="fab fa-twitter"></i></a>
                <a href="#!" title="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                <a href="#!" title="Instagram"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 PlacementHub. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
