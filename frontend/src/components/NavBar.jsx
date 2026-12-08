import { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function NavBar() {
  const { token, role, customer, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <Link to={token ? '/my-parcels' : '/'} className="brand-link">
            <span className="logo-mark" aria-hidden="true" />
            <span>SwiftParcel</span>
          </Link>

          {token && (
            <nav className="navbar-links">
              <Link
                to="/book"
                className={`nav-link ${location.pathname === '/book' ? 'active' : ''}`}
              >
                Book Parcel
              </Link>
              <Link
                to="/my-parcels"
                className={`nav-link ${location.pathname === '/my-parcels' ? 'active' : ''}`}
              >
                My Parcels
              </Link>
              {role === 'agent' && (
                <Link
                  to="/agent"
                  className={`nav-link ${location.pathname === '/agent' ? 'active' : ''}`}
                >
                  Agent Panel
                </Link>
              )}
            </nav>
          )}
        </div>

        {token && (
          <div className="navbar-right">
            <span className="nav-user">{customer?.name || 'User'}</span>
            <span className="role-badge">{role}</span>
            <button type="button" onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
