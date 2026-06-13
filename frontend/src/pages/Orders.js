import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Orders = () => {
  const { user, loading: authLoading, refreshToken } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate('/login'); return; }

    const fetchOrders = async () => {
      try {
        await refreshToken();
        const res = await axios.get('/api/orders');
        setOrders(res.data);
      } catch (e) {
        setError(e.response?.data?.error || 'Unable to load orders. Please make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, authLoading, navigate, refreshToken]);

  const statusColor = (s) => ({
    processing: '#f5c518',
    shipped: '#60a5fa',
    delivered: '#4ade80',
  }[s] || '#888');

  if (authLoading || loading) return (
    <div style={styles.center}><span style={styles.loadingText}>Loading orders...</span></div>
  );

  if (error) return (
    <div style={styles.center}>
      <p style={{ color: '#f87171' }}>Error: {error}</p>
      <button onClick={() => window.location.reload()} style={styles.btn}>Retry</button>
    </div>
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>My Orders</h1>
        {orders.length === 0 ? (
          <div style={styles.empty}>
            <div style={{ fontSize: '3rem' }}>📦</div>
            <p style={styles.emptyText}>No orders yet.</p>
            <Link to="/" style={styles.btn}>Start Shopping</Link>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} style={styles.order}>
              <div style={styles.orderHeader}>
                <div>
                  <span style={styles.orderId}>Order #{order.id.slice(0, 8)}...</span>
                  <span style={styles.date}>
                    {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
                <div style={styles.right}>
                  <span style={styles.status(statusColor(order.status))}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                  <span style={styles.total}>₹{order.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div style={styles.items}>
                {order.items.map((item, i) => (
                  <div key={i} style={styles.item}>
                    <img src={item.image_url} alt={item.name} style={styles.img}
                      onError={e => { e.target.src = 'https://via.placeholder.com/56'; }} />
                    <span style={styles.itemName}>{item.name}</span>
                    <span style={styles.itemQty}>× {item.quantity}</span>
                    <span style={styles.itemPrice}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              <div style={styles.addressRow}>
                <span style={styles.addressLabel}>📍 Deliver to:</span>
                <span style={styles.address}>{order.address}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#0a0a0a', minHeight: '100vh', padding: '32px 24px' },
  container: { maxWidth: '800px', margin: '0 auto' },
  title: { color: '#fff', fontFamily: "'Playfair Display', serif", fontSize: '2rem', marginBottom: '24px' },
  order: { background: '#111', border: '1px solid #1f1f1f', borderRadius: '12px', marginBottom: '16px', overflow: 'hidden' },
  orderHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #1a1a1a', flexWrap: 'wrap', gap: '8px' },
  orderId: { color: '#eee', fontWeight: 600, marginRight: '12px' },
  date: { color: '#555', fontSize: '0.82rem' },
  right: { display: 'flex', alignItems: 'center', gap: '16px' },
  status: (color) => ({ background: `${color}22`, color, padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700 }),
  total: { color: '#f5c518', fontWeight: 700, fontSize: '1.05rem' },
  items: { padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '10px' },
  item: { display: 'flex', alignItems: 'center', gap: '12px' },
  img: { width: '48px', height: '48px', objectFit: 'cover', borderRadius: '6px', background: '#0a0a0a' },
  itemName: { color: '#ccc', flex: 1, fontSize: '0.88rem' },
  itemQty: { color: '#555', fontSize: '0.82rem' },
  itemPrice: { color: '#999', fontSize: '0.88rem', minWidth: '80px', textAlign: 'right' },
  addressRow: { padding: '12px 20px', borderTop: '1px solid #1a1a1a', display: 'flex', gap: '8px', alignItems: 'flex-start' },
  addressLabel: { color: '#555', fontSize: '0.78rem', whiteSpace: 'nowrap' },
  address: { color: '#666', fontSize: '0.82rem', lineHeight: 1.5 },
  empty: { textAlign: 'center', padding: '80px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' },
  emptyText: { color: '#555' },
  btn: { background: '#f5c518', color: '#0f0f0f', padding: '12px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, border: 'none', cursor: 'pointer', fontSize: '0.95rem' },
  center: { minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', background: '#0a0a0a' },
  loadingText: { color: '#555' },
};

export default Orders;