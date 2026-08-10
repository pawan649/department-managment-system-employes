import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../hooks/useTheme';
import { Sun, Moon, LogOut, Building2, User } from 'lucide-react';
import './Navbar.css';

export const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <div className="brand-icon">
          <Building2 size={22} />
        </div>
        <span className="gradient-text">DeptPulse AI</span>
      </Link>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', fontSize: '0.9rem', fontWeight: 600 }}>
        <Link to="/" style={{ color: 'var(--text-muted)' }}>Home</Link>
        <Link to="/about" style={{ color: 'var(--text-muted)' }}>About</Link>
        <Link to="/contact" style={{ color: 'var(--text-muted)' }}>Contact</Link>
      </div>

      <div className="nav-actions">
        <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Dark/Light Mode">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {isAuthenticated ? (
          <div className="user-badge">
            <div className="user-avatar">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>{user?.name}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{user?.role?.replace('ROLE_', '')}</span>
            </div>
            <button 
              onClick={handleLogout} 
              style={{ background: 'none', border: 'none', color: 'var(--accent-rose)', cursor: 'pointer', marginLeft: '0.5rem' }}
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/login" style={{ padding: '0.5rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 500 }}>
              Sign In
            </Link>
            <Link to="/register" style={{ padding: '0.5rem 1.25rem', borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--primary-500), var(--secondary-500))', color: '#fff', fontSize: '0.9rem', fontWeight: 600, boxShadow: 'var(--shadow-glow)' }}>
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
