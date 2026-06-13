import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const friendlyError = (code) => ({
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/too-many-requests': 'Too many attempts. Try again later.',
    'auth/invalid-credential': 'Invalid email or password.',
  }[code] || 'Login failed. Please try again.');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logoWrap}><Link to="/" style={styles.logo}>ShopZone</Link></div>
        <h2 style={styles.title}>Welcome back</h2>
        <p style={styles.sub}>Sign in to your account</p>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input type="email" style={styles.input} placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input type="password" style={styles.input} placeholder="Your password"
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p style={styles.footer}>
          Don't have an account? <Link to="/register" style={styles.link}>Sign up</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#0a0a0a', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' },
  card: { background: '#111', border: '1px solid #1f1f1f', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '420px' },
  logoWrap: { textAlign: 'center', marginBottom: '24px' },
  logo: { fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#f5c518', textDecoration: 'none', fontWeight: 700 },
  title: { color: '#fff', fontSize: '1.5rem', fontFamily: "'Playfair Display', serif", margin: '0 0 6px', textAlign: 'center' },
  sub: { color: '#555', fontSize: '0.88rem', textAlign: 'center', marginBottom: '28px' },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { color: '#888', fontSize: '0.82rem' },
  input: { background: '#0a0a0a', border: '1px solid #222', color: '#eee', padding: '12px 16px', borderRadius: '8px', fontSize: '0.9rem', outline: 'none' },
  error: { color: '#f87171', fontSize: '0.82rem', margin: 0, background: '#1a0a0a', padding: '10px', borderRadius: '6px' },
  btn: { background: '#f5c518', color: '#0f0f0f', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '1rem' },
  footer: { textAlign: 'center', color: '#555', fontSize: '0.85rem', marginTop: '20px' },
  link: { color: '#f5c518', textDecoration: 'none', fontWeight: 600 },
};

export default Login;
