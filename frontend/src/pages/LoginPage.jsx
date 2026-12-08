import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Email and password are required.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'Login failed. Please check your credentials.');
        return;
      }

      login(data.customer, data.token, data.role);
      navigate(data.role === 'agent' ? '/agent' : '/my-parcels');
    } catch {
      setError('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-split">
      <section className="login-brand-panel">
        <div className="login-brand-inner">
          <div className="login-brand-name">
            <span className="logo-mark" aria-hidden="true" />
            <span>SwiftParcel</span>
          </div>
          <h1 className="login-headline">Courier booking and tracking, simplified.</h1>
          <ul className="login-features">
            <li>
              <span className="login-feature-dot" aria-hidden="true" />
              <span>Book parcels in seconds</span>
            </li>
            <li>
              <span className="login-feature-dot" aria-hidden="true" />
              <span>Track every status update</span>
            </li>
            <li>
              <span className="login-feature-dot" aria-hidden="true" />
              <span>Fast and secure</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="login-form-panel">
        <div className="login-form-box">
          <h2 className="login-heading">Sign in</h2>
          <p className="login-subtext">Enter your credentials to continue</p>

          {error && <div className="error-banner">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@swiftparcel.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
