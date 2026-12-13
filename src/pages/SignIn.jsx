import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import '../styles/style.css';
import '../styles/auth.css';

// Sign In page component
export default function SignIn() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, signIn, signOut, demoCredentials } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: false, password: false });
  const [status, setStatus] = useState(() =>
    location.state?.authRequired
      ? { type: 'info', message: 'Please sign in to access your Dashboard and placement prep tools.' }
      : null
  );
  const [submitted, setSubmitted] = useState(false);

  const redirectTarget = location.state?.from || '/dashboard';

  const completeSignIn = (targetEmail, targetPassword, rememberChoice) => {
    const res = signIn(targetEmail, targetPassword, rememberChoice);
    if (!res.ok) {
      setStatus({ type: 'error', message: res.error });
      return;
    }

    setSubmitted(true);
    setStatus({
      type: 'success',
      message: `Signed in as ${res.user.fullName}! Redirecting…`
    });
    setTimeout(() => {
      navigate(redirectTarget, { replace: true });
    }, 650);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const passwordValid = password.length >= 6;

    setErrors({
      email: !emailValid,
      password: !passwordValid
    });

    if (!emailValid || !passwordValid) return;
    completeSignIn(email, password, remember);
  };

  const handleDemoSignIn = () => {
    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);
    setErrors({ email: false, password: false });
    completeSignIn(demoCredentials.email, demoCredentials.password, true);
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

              {isAuthenticated && !submitted ? (
                <>
                  <div className="auth-header">
                    <h1>Already Signed In</h1>
                    <p>
                      You are currently signed in as <strong>{user.fullName}</strong> ({user.email}).
                    </p>
                  </div>
                  <div className="auth-already-actions">
                    <button
                      type="button"
                      className="btn btn-primary auth-submit"
                      onClick={() => navigate('/dashboard')}
                    >
                      Go to Dashboard
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary auth-submit"
                      onClick={signOut}
                    >
                      Sign Out &amp; Switch Account
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="auth-header">
                    <h1>Welcome Back</h1>
                    <p>Sign in to unlock your Dashboard, DSA Sheet, Aptitude &amp; Mock Interviews</p>
                  </div>

                  {status && (
                    <div className={`auth-status ${status.type} show`} id="authStatus">
                      <i
                        className={`fas ${
                          status.type === 'success'
                            ? 'fa-circle-check'
                            : status.type === 'error'
                            ? 'fa-circle-exclamation'
                            : 'fa-circle-info'
                        }`}
                      ></i>
                      <span>{status.message}</span>
                    </div>
                  )}

                  {/* Demo Account Quick Access */}
                  <div className="demo-account-box">
                    <div className="demo-account-header">
                      <span><i className="fas fa-user-shield"></i> Demo Student Account</span>
                      <button
                        type="button"
                        className="demo-login-btn"
                        onClick={handleDemoSignIn}
                        disabled={submitted}
                      >
                        One-Click Demo Sign In
                      </button>
                    </div>
                    <div className="demo-account-creds">
                      <span>ID: <code>{demoCredentials.email}</code></span>
                      <span>Password: <code>{demoCredentials.password}</code></span>
                    </div>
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
                      <button
                        type="button"
                        className="auth-forgot-btn"
                        onClick={() =>
                          setStatus({
                            type: 'info',
                            message: `Demo login: ${demoCredentials.email} / ${demoCredentials.password} — or create a new account via Sign Up.`
                          })
                        }
                      >
                        Forgot password?
                      </button>
                    </div>

                    <button type="submit" className="btn btn-primary auth-submit" disabled={submitted}>
                      {submitted ? 'Signing In…' : 'Sign In'}
                    </button>
                  </form>

                  <p className="auth-footer-text" style={{ marginTop: '20px' }}>
                    Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
                  </p>
                </>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
