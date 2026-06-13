import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [hover, setHover] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    const success = await addToCart(product.id);
    if (success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  };

  return (
    <Link to={`/product/${product.id}`} style={styles.card(hover)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}>
      <div style={styles.imgWrap}>
        <img
          src={product.image_url}
          alt={product.name}
          style={styles.img}
          onError={e => { e.target.src = 'https://via.placeholder.com/400x300?text=Product'; }}
        />
        <span style={styles.category}>{product.category}</span>
      </div>
      <div style={styles.body}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.desc}>{product.description?.substring(0, 70)}...</p>
        <div style={styles.footer}>
          <span style={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
          <button onClick={handleAdd} style={styles.btn(added)}>
            {added ? '✓ Added' : '+ Cart'}
          </button>
        </div>
      </div>
    </Link>
  );
};

const styles = {
  card: (hover) => ({
    background: '#141414',
    border: `1px solid ${hover ? '#f5c518' : '#222'}`,
    borderRadius: '12px',
    overflow: 'hidden',
    textDecoration: 'none',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.2s',
    transform: hover ? 'translateY(-4px)' : 'none',
    boxShadow: hover ? '0 8px 32px rgba(245,197,24,0.1)' : 'none',
  }),
  imgWrap: {
    position: 'relative',
    aspectRatio: '4/3',
    overflow: 'hidden',
    background: '#0a0a0a',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s',
  },
  category: {
    position: 'absolute',
    top: '10px',
    left: '10px',
    background: 'rgba(0,0,0,0.8)',
    color: '#f5c518',
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '0.72rem',
    fontWeight: 600,
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  body: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    flex: 1,
  },
  name: {
    color: '#eee',
    fontSize: '0.95rem',
    fontWeight: 600,
    margin: 0,
  },
  desc: {
    color: '#666',
    fontSize: '0.8rem',
    margin: 0,
    lineHeight: 1.5,
    flex: 1,
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '8px',
  },
  price: {
    color: '#f5c518',
    fontSize: '1.05rem',
    fontWeight: 700,
  },
  btn: (added) => ({
    background: added ? '#22c55e' : '#f5c518',
    color: '#0f0f0f',
    border: 'none',
    padding: '7px 14px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.82rem',
    fontWeight: 700,
    transition: 'all 0.2s',
  }),
};

export default ProductCard;
