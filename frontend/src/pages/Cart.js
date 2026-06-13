import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Cart = () => {
  const { cart, cartTotal, updateQuantity, removeFromCart, fetchCart } = useCart();
  const { user, refreshToken } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [ordering, setOrdering] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');

  const handleOrder = async () => {
    if (!address.trim()) { setError('Please enter a delivery address.'); return; }
    setOrdering(true);
    setError('');
    try {
      await refreshToken();
      const res = await axios.post('/api/orders', { address });
      await fetchCart();
      setSuccess(res.data);
    } catch (e) {
      setError(e.response?.data?.error || 'Order failed. Please try again.');
    } finally {
      setOrdering(false);
    }
  };

  if (!user) return (
    <div style={styles.center}>
      <h2 style={styles.heading}>Please log in to view your cart</h2>
      <Link to="/login" style={styles.btnPrimary}>Login</Link>
    </div>
  );

  if (success) return (
    <div style={styles.center}>
      <div style={styles.successBox}>
        <div style={styles.checkIcon}>✓</div>
        <h2 style={styles.heading}>Order Placed Successfully!</h2>
        <p style={styles.orderInfo}>Order #{success.order_id}</p>
        <p style={styles.orderTotal}>Total: ₹{success.total.toLocaleString('en-IN')}</p>
        <p style={styles.orderSub}>We'll send updates to {user.email}</p>
        <div style={styles.btnRow}>
          <button onClick={() => navigate('/orders')} style={styles.btnPrimary}>View Orders</button>
          <button onClick={() => navigate('/')} style={styles.btnOutline}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );

  if (cart.length === 0) return (
    <div style={styles.center}>
      <div style={{ fontSize: '4rem' }}>🛒</div>
      <h2 style={styles.heading}>Your cart is empty</h2>
      <Link to="/" style={styles.btnPrimary}>Browse Products</Link>
    </div>
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.left}>
          <h1 style={styles.title}>Shopping Cart <span style={styles.count}>({cart.length} items)</span></h1>
          {cart.map(item => (
            <div key={item.id} style={styles.item}>
              <img src={item.image_url} alt={item.name} style={styles.img}
                onError={e => { e.target.src = 'https://via.placeholder.com/80'; }} />
              <div style={styles.itemInfo}>
                <Link to={`/product/${item.product_id}`} style={styles.itemName}>{item.name}</Link>
                <span style={styles.itemPrice}>₹{item.price.toLocaleString('en-IN')}</span>
              </div>
              <div style={styles.qtyControl}>
                <button style={styles.qBtn} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span style={styles.qNum}>{item.quantity}</span>
                <button style={styles.qBtn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <span style={styles.subtotal}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              <button style={styles.removeBtn} onClick={() => removeFromCart(item.id)}>✕</button>
            </div>
          ))}
        </div>

        <div style={styles.right}>
          <div style={styles.summary}>
            <h2 style={styles.summaryTitle}>Order Summary</h2>
            {cart.map(item => (
              <div key={item.id} style={styles.summaryRow}>
                <span style={styles.summaryName}>{item.name} × {item.quantity}</span>
                <span style={styles.summaryAmt}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
            <div style={styles.divider} />
            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Total</span>
              <span style={styles.totalAmt}>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            <label style={styles.label}>Delivery Address *</label>
            <textarea
              style={styles.textarea}
              placeholder="Enter your full delivery address..."
              value={address}
              onChange={e => setAddress(e.target.value)}
              rows={3}
            />

            {error && <p style={styles.error}>{error}</p>}

            <button onClick={handleOrder} disabled={ordering} style={styles.orderBtn}>
              {ordering ? 'Placing Order...' : '🎯 Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#0a0a0a', minHeight: '100vh', padding: '32px 24px' },
  container: { maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 360px', gap: '32px', alignItems: 'start' },
  left: {},
  title: { color: '#fff', fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', marginBottom: '24px' },
  count: { color: '#555', fontSize: '1rem', fontWeight: 400 },
  item: { background: '#111', border: '1px solid #1f1f1f', borderRadius: '10px', padding: '16px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '16px' },
  img: { width: '72px', height: '72px', objectFit: 'cover', borderRadius: '8px', background: '#0a0a0a' },
  itemInfo: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' },
  itemName: { color: '#eee', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem' },
  itemPrice: { color: '#888', fontSize: '0.82rem' },
  qtyControl: { display: 'flex', alignItems: 'center', background: '#1a1a1a', borderRadius: '6px', border: '1px solid #222' },
  qBtn: { background: 'none', border: 'none', color: '#eee', padding: '6px 12px', cursor: 'pointer', fontSize: '1rem' },
  qNum: { color: '#fff', padding: '0 8px', minWidth: '24px', textAlign: 'center', fontSize: '0.9rem' },
  subtotal: { color: '#f5c518', fontWeight: 700, minWidth: '80px', textAlign: 'right' },
  removeBtn: { background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontSize: '0.9rem', padding: '4px 8px' },
  right: { position: 'sticky', top: '80px' },
  summary: { background: '#111', border: '1px solid #1f1f1f', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' },
  summaryTitle: { color: '#fff', fontSize: '1.1rem', fontWeight: 700, margin: '0 0 4px' },
  summaryRow: { display: 'flex', justifyContent: 'space-between', gap: '8px' },
  summaryName: { color: '#666', fontSize: '0.82rem' },
  summaryAmt: { color: '#999', fontSize: '0.82rem', whiteSpace: 'nowrap' },
  divider: { border: 'none', borderTop: '1px solid #1f1f1f', margin: '4px 0' },
  totalRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: '#ccc', fontWeight: 600 },
  totalAmt: { color: '#f5c518', fontSize: '1.3rem', fontWeight: 700 },
  label: { color: '#888', fontSize: '0.82rem', marginBottom: '-6px' },
  textarea: { background: '#0a0a0a', border: '1px solid #222', color: '#eee', borderRadius: '8px', padding: '10px', fontSize: '0.85rem', resize: 'vertical', fontFamily: 'Inter, sans-serif' },
  orderBtn: { background: '#f5c518', color: '#0f0f0f', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '1rem' },
  error: { color: '#f87171', fontSize: '0.82rem', margin: 0 },
  center: { minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', background: '#0a0a0a', color: '#fff' },
  heading: { fontFamily: "'Playfair Display', serif", color: '#fff', margin: 0 },
  btnPrimary: { background: '#f5c518', color: '#0f0f0f', padding: '12px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, cursor: 'pointer', border: 'none', fontSize: '0.95rem' },
  btnOutline: { background: 'transparent', border: '1px solid #333', color: '#ccc', padding: '12px 28px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.95rem' },
  btnRow: { display: 'flex', gap: '12px', marginTop: '8px' },
  successBox: { background: '#111', border: '1px solid #1f1f1f', borderRadius: '16px', padding: '40px', textAlign: 'center', maxWidth: '440px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' },
  checkIcon: { background: '#22c55e', color: '#fff', width: '56px', height: '56px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700 },
  orderInfo: { color: '#888', margin: 0 },
  orderTotal: { color: '#f5c518', fontSize: '1.5rem', fontWeight: 700, margin: 0 },
  orderSub: { color: '#555', fontSize: '0.85rem', margin: 0 },
};

export default Cart;
