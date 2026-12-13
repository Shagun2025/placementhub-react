import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import '../styles/style.css';
import '../styles/auth.css';

// Sign Up page component
export default function SignUp() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false,
    confirm: false,
    terms: false
  });
  const [status, setStatus] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameValid = fullName.trim().length > 1;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const passwordValid = password.length >= 6;
    const confirmValid = passwordValid && confirmPassword === password;
    const termsValid = terms;

    setErrors({
      name: !nameValid,
      email: !emailValid,
      password: !passwordValid,
      confirm: !confirmValid,
      terms: !termsValid
    });

    if (!nameValid || !emailValid || !passwordValid || !confirmValid || !termsValid) {
      return;
    }

    const res = signUp({ fullName, email, password, remember: true });
    if (!res.ok) {
      setStatus({ type: 'error', message: res.error });
      return;
    }

    setSubmitted(true);
    setStatus({ type: 'success', message: 'Account created successfully! Redirecting…' });
    setTimeout(() => {
      navigate('/dashboard', { replace: true });
    }, 650);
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
                <h1>Create Your Account</h1>
                <p>Start your placement preparation journey today</p>
              </div>

              {status && (
                <div className={`auth-status ${status.type} show`} id="authStatus">
                  <i
                    className={`fas ${
                      status.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'
                    }`}
                  ></i>
                  <span>{status.message}</span>
                </div>
              )}

              <form className="auth-form" id="signupForm" noValidate onSubmit={handleSubmit}>
                <div className={`form-group ${errors.name ? 'has-error' : ''}`} id="nameGroup">
                  <label className="form-label" htmlFor="fullName">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    className="form-input"
                    placeholder="Your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                  <p className="form-error">Please enter your full name.</p>
                </div>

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
                      placeholder="Create a password"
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

                <div className={`form-group ${errors.confirm ? 'has-error' : ''}`} id="confirmGroup">
                  <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
                  <div className="password-field">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      className="form-input"
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label="Show password"
                    >
                      <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                  <p className="form-error">Passwords do not match.</p>
                </div>

                <div className={`form-group ${errors.terms ? 'has-error' : ''}`} style={{ marginBottom: '20px' }}>
                  <label className="auth-terms" style={{ marginBottom: 0 }}>
                    <input
                      type="checkbox"
                      id="terms"
                      checked={terms}
                      onChange={(e) => setTerms(e.target.checked)}
                      required
                    />
                    <span>
                      I agree to the Terms of Service and Privacy Policy
                    </span>
                  </label>
                  <p className="form-error">Please accept the terms to continue.</p>
                </div>

                <button type="submit" className="btn btn-primary auth-submit" disabled={submitted}>
                  {submitted ? 'Creating Account…' : 'Create Account'}
                </button>
              </form>

              <p className="auth-footer-text" style={{ marginTop: '20px' }}>
                Already have an account? <Link to="/signin">Sign In</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
