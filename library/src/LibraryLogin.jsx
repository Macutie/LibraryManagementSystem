import { useState } from 'react';
import './LibraryLogin.css';

function LibraryLogin({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('20244201');
  const [password, setPassword] = useState('········');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) onLogin();
  };

  return (
    <div className="ll-page">
      {/* ── Navbar ── */}
      <header className="ll-navbar">
        <div className="ll-nav-brand">
          <span className="ll-nav-logo">
            {/* bar-chart icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="18" y="3" width="4" height="18" rx="1"/>
              <rect x="10" y="8" width="4" height="13" rx="1"/>
              <rect x="2"  y="13" width="4" height="8"  rx="1"/>
            </svg>
          </span>
          Library Management
        </div>
        <nav className="ll-nav-links">
          <a href="#catalog" className="ll-nav-link">Catalog</a>
          <a href="#help"    className="ll-nav-link">Help Center</a>
          <button className="ll-btn-register">Register</button>
        </nav>
      </header>

      {/* ── Main ── */}
      <main className="ll-main">
        <div className="ll-card">
          {/* Lock icon */}
          <div className="ll-icon-circle">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2d1b69" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>

          <h1 className="ll-title">Welcome Back</h1>
          <p className="ll-subtitle">Access your library dashboard</p>

          <form className="ll-form" onSubmit={handleSubmit}>
            {/* Username */}
            <div className="ll-field">
              <label className="ll-label">Username or Card ID</label>
              <div className="ll-input-wrap">
                <span className="ll-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2"/>
                    <line x1="2" y1="10" x2="22" y2="10"/>
                  </svg>
                </span>
                <input
                  id="ll-username"
                  type="text"
                  className="ll-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="20244201"
                />
              </div>
            </div>

            {/* Password */}
            <div className="ll-field">
              <label className="ll-label">Password</label>
              <div className="ll-input-wrap">
                <span className="ll-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  id="ll-password"
                  type={showPassword ? 'text' : 'password'}
                  className="ll-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                />
                <button
                  type="button"
                  className="ll-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="ll-row-options">
              <label className="ll-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  id="ll-remember"
                />
                <span>Remember Me</span>
              </label>
              <a href="#forgot" className="ll-forgot">Forgot Password?</a>
            </div>

            {/* Sign In button */}
            <button type="submit" className="ll-btn-signin" id="ll-signin-btn">
              Sign In
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                <polyline points="10 17 15 12 10 7"/>
                <line x1="15" y1="12" x2="3" y2="12"/>
              </svg>
            </button>
          </form>

          {/* Divider */}
          <hr className="ll-divider" />

          <p className="ll-legal">
            Authorized library staff and registered patrons only. By signing
            in you agree to our{' '}
            <a href="#terms" className="ll-terms-link">Terms of Use</a>.
          </p>
        </div>

        {/* Sub-links below card */}
        <div className="ll-sub-links">
          <a href="#status"  className="ll-sub-link">Library Status</a>
          <span className="ll-dot">·</span>
          <a href="#support" className="ll-sub-link">Technical Support</a>
          <span className="ll-dot">·</span>
          <a href="#contact" className="ll-sub-link">Contact Librarian</a>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="ll-footer">
        <span className="ll-footer-ssl">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Secure 256-bit SSL Encrypted Connection
        </span>
        <span className="ll-footer-copy">
          © 2026 Library Management System. All rights reserved.
        </span>
      </footer>
    </div>
  );
}

export default LibraryLogin;
