import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const friendlyError = (code) => ({
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/weak-password': 'Password must be at least 6 characters.',
  }[code] || 'Registration failed. Please try again.');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setError(''); setLoading(true);
    try {
      await register(form.name, form.email, form.password);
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
        <h2 style={styles.title}>Create account</h2>
        <p style={styles.sub}>Join ShopZone today</p>
        <form onSubmit={handleSubmit} style={styles.form}>
          {[
            { key: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
            { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
            { key: 'password', label: 'Password', type: 'password', placeholder: 'Min. 6 characters' },
            { key: 'confirm', label: 'Confirm Password', type: 'password', placeholder: 'Repeat password' },
          ].map(f => (
            <div key={f.key} style={styles.field}>
              <label style={styles.label}>{f.label}</label>
              <input type={f.type} style={styles.input} placeholder={f.placeholder}
                value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} required />
            </div>
          ))}
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" disabled={loading} style={styles.btn}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p style={styles.footer}>
          Already have an account? <Link to="/login" style={styles.link}>Sign in</Link>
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
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { color: '#888', fontSize: '0.82rem' },
  input: { background: '#0a0a0a', border: '1px solid #222', color: '#eee', padding: '12px 16px', borderRadius: '8px', fontSize: '0.9rem', outline: 'none' },
  error: { color: '#f87171', fontSize: '0.82rem', margin: 0, background: '#1a0a0a', padding: '10px', borderRadius: '6px' },
  btn: { background: '#f5c518', color: '#0f0f0f', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '1rem' },
  footer: { textAlign: 'center', color: '#555', fontSize: '0.85rem', marginTop: '20px' },
  link: { color: '#f5c518', textDecoration: 'none', fontWeight: 600 },
};

export default Register;
