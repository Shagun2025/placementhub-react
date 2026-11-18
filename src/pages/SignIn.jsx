import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/style.css';
import '../styles/auth.css';

// Sign In page component
export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: false, password: false });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const passwordValid = password.length >= 6;

    setErrors({
      email: !emailValid,
      password: !passwordValid
    });

    if (!emailValid || !passwordValid) return;

    setSubmitted(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <div className="auth-page-root">
      <Navbar />

      <main>
        <section className="auth-section">
          <div className="auth-shape auth-shape-1"></div>
          <div className="auth-shape auth-shape-2"></div>
          <div className="auth-shape auth-shape-3"></div>

          <div className="auth-wrapper">
            <div className="auth-card">
              <div className="auth-logo">PlacementHub</div>
              <div className="auth-header">
                <h1>Welcome Back</h1>
                <p>Sign in to continue your placement preparation</p>
              </div>

              <div className={`auth-status success ${submitted ? 'show' : ''}`} id="authStatus">
                <i className="fas fa-circle-check"></i>
                <span>Signed in successfully! Redirecting…</span>
              </div>

              <form className="auth-form" id="signinForm" noValidate onSubmit={handleSubmit}>
                <div className={`form-group ${errors.email ? 'has-error' : ''}`} id="emailGroup">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <p className="form-error">Please enter a valid email address.</p>
                </div>

                <div className={`form-group ${errors.password ? 'has-error' : ''}`} id="passwordGroup">
                  <label className="form-label" htmlFor="password">Password</label>
                  <div className="password-field">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      className="form-input"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Show password"
                    >
                      <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                  <p className="form-error">Password must be at least 6 characters.</p>
                </div>

                <div className="auth-row">
                  <label className="auth-checkbox">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    Remember me
                  </label>
                  <a href="#!" className="auth-forgot">Forgot password?</a>
                </div>

                <button type="submit" className="btn btn-primary auth-submit" disabled={submitted}>
                  Sign In
                </button>
              </form>

              <div className="auth-divider">or continue with</div>

              <div className="auth-social">
                <button type="button" className="btn-social">
                  <i className="fab fa-google"></i> Google
                </button>
                <button type="button" className="btn-social">
                  <i className="fab fa-github"></i> GitHub
                </button>
              </div>

              <p className="auth-footer-text">
                Don't have an account? <Link to="/signup">Sign Up</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
