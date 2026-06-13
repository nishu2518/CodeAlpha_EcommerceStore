import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const firstName = (user?.name || user?.email || 'User').split(' ')[0];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>ShopZone</Link>

        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Products</Link>
          {user ? (
            <>
              <Link to="/orders" style={styles.link}>My Orders</Link>
              <span style={styles.username}>Hi, {firstName}</span>
              <button onClick={handleLogout} style={styles.btnOutline}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.btnPrimary}>Sign Up</Link>
            </>
          )}
          <Link to="/cart" style={styles.cartBtn}>
            🛒 <span style={styles.badge}>{cartCount}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    background: '#0f0f0f',
    borderBottom: '1px solid #222',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backdropFilter: 'blur(10px)',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 24px',
    height: '64px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.6rem',
    color: '#f5c518',
    textDecoration: 'none',
    fontWeight: 700,
    letterSpacing: '-0.5px',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  link: {
    color: '#ccc',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: 500,
    transition: 'color 0.2s',
  },
  username: {
    color: '#888',
    fontSize: '0.85rem',
  },
  btnPrimary: {
    background: '#f5c518',
    color: '#0f0f0f',
    padding: '8px 18px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  btnOutline: {
    background: 'transparent',
    border: '1px solid #333',
    color: '#ccc',
    padding: '7px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
  cartBtn: {
    position: 'relative',
    textDecoration: 'none',
    fontSize: '1.2rem',
    background: '#1a1a1a',
    padding: '8px 12px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  badge: {
    background: '#f5c518',
    color: '#0f0f0f',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.75rem',
    fontWeight: 700,
  },
};

export default Navbar;
