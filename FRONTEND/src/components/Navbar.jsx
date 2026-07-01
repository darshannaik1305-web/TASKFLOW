import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/routes';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate(ROUTES.LOGIN);
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="nav-brand">
        <span>TaskFlow</span>
      </div>

      {isAuthenticated && (
        <button 
          className="hamburger" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      )}

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {isAuthenticated ? (
          <>
            <li className="nav-profile-container">
              <div className="nav-profile">
                <div className="avatar" aria-hidden="true">{getInitials(user?.name)}</div>
                <span>{user?.name}</span>
                <span className="badge" style={{
                  fontSize: '0.65rem',
                  padding: '0.15rem 0.5rem',
                  background: user?.role === 'ADMIN' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                  color: user?.role === 'ADMIN' ? 'var(--color-danger-light)' : 'var(--color-primary)',
                  border: user?.role === 'ADMIN' ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(99, 102, 241, 0.3)',
                  marginLeft: '0.25rem'
                }}>
                  {user?.role}
                </span>
              </div>
            </li>
            <li>
              <NavLink 
                to={ROUTES.DASHBOARD} 
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </NavLink>
            </li>
            {isAdmin && (
              <li>
                <NavLink 
                  to={ROUTES.ADMIN} 
                  className="nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  Admin
                </NavLink>
              </li>
            )}
            <li>
              <button onClick={handleLogout} className="nav-logout-btn">
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink 
                to={ROUTES.LOGIN} 
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink 
                to={ROUTES.REGISTER} 
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
