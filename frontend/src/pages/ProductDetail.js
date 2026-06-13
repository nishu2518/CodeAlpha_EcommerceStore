import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then(r => { setProduct(r.data); })
      .catch(() => { setProduct(null); })
      .finally(() => { setLoading(false); });
  }, [id]);

  const handleAdd = async () => {
    if (!user) { navigate('/login'); return; }
    const success = await addToCart(product.id, qty);
    if (success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!product) return <div style={styles.loading}>Product not found.</div>;

  return (
    <div style={styles.page}>
      <button onClick={() => navigate(-1)} style={styles.back}>← Back</button>
      <div style={styles.container}>
        <div style={styles.imgWrap}>
          <img
            src={product.image_url}
            alt={product.name}
            style={styles.img}
            onError={e => { e.target.src = 'https://via.placeholder.com/600?text=Product'; }}
          />
        </div>
        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.title}>{product.name}</h1>
          <p style={styles.desc}>{product.description}</p>
          <div style={styles.priceLine}>
            <span style={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
            <span style={styles.stock}>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
          </div>

          <div style={styles.qtyRow}>
            <label style={styles.qtyLabel}>Quantity</label>
            <div style={styles.qtyControl}>
              <button style={styles.qtyBtn} onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span style={styles.qtyNum}>{qty}</span>
              <button style={styles.qtyBtn} onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
            </div>
          </div>

          <div style={styles.actions}>
            <button onClick={handleAdd} style={styles.addBtn} disabled={product.stock === 0}>
              {added ? '✓ Added to Cart' : '🛒 Add to Cart'}
            </button>
            <button onClick={() => { handleAdd(); setTimeout(() => navigate('/cart'), 500); }} style={styles.buyBtn} disabled={product.stock === 0}>
              Buy Now
            </button>
          </div>

          <div style={styles.features}>
            <div style={styles.feature}><span>🚚</span> Free delivery on orders above ₹999</div>
            <div style={styles.feature}><span>↩️</span> 7-day easy returns</div>
            <div style={styles.feature}><span>🔒</span> Secure payment guaranteed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#0a0a0a', minHeight: '100vh', padding: '32px 24px' },
  loading: { color: '#555', textAlign: 'center', padding: '80px' },
  back: { background: 'none', border: '1px solid #222', color: '#888', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', marginBottom: '24px', fontSize: '0.85rem' },
  container: { maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' },
  imgWrap: { borderRadius: '16px', overflow: 'hidden', background: '#111', aspectRatio: '1/1' },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  info: { display: 'flex', flexDirection: 'column', gap: '16px' },
  category: { color: '#f5c518', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' },
  title: { color: '#fff', fontFamily: "'Playfair Display', serif", fontSize: '2rem', margin: 0, lineHeight: 1.2 },
  desc: { color: '#888', lineHeight: 1.7, margin: 0 },
  priceLine: { display: 'flex', alignItems: 'center', gap: '16px' },
  price: { color: '#f5c518', fontSize: '2rem', fontWeight: 700 },
  stock: { color: '#4ade80', fontSize: '0.85rem', background: '#0a2010', padding: '4px 12px', borderRadius: '20px' },
  qtyRow: { display: 'flex', alignItems: 'center', gap: '16px' },
  qtyLabel: { color: '#888', fontSize: '0.9rem' },
  qtyControl: { display: 'flex', alignItems: 'center', gap: '0', background: '#1a1a1a', borderRadius: '8px', border: '1px solid #2a2a2a' },
  qtyBtn: { background: 'none', border: 'none', color: '#eee', padding: '8px 16px', cursor: 'pointer', fontSize: '1.1rem' },
  qtyNum: { color: '#fff', fontSize: '1rem', padding: '0 12px', minWidth: '32px', textAlign: 'center' },
  actions: { display: 'flex', gap: '12px' },
  addBtn: { flex: 1, background: '#f5c518', color: '#0f0f0f', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem' },
  buyBtn: { flex: 1, background: 'transparent', color: '#f5c518', border: '1px solid #f5c518', padding: '14px', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '0.95rem' },
  features: { display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid #1a1a1a', paddingTop: '20px' },
  feature: { color: '#666', fontSize: '0.85rem', display: 'flex', gap: '8px' },
};

export default ProductDetail;
