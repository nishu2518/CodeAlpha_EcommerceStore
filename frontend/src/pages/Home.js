import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/categories')
      .then(r => setCategories(r.data))
      .catch(() => setCategories(['All']));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'All') params.append('category', category);
    if (search) params.append('search', search);
    if (sort) params.append('sort', sort);

    axios.get(`/api/products?${params}`)
      .then(r => setProducts(r.data))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category, search, sort]);

  return (
    <div style={styles.page}>
      {/* Hero */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Discover <span style={styles.heroAccent}>Premium</span> Products
        </h1>
        <p style={styles.heroSub}>Quality items, unbeatable prices — delivered to your door.</p>
        <div style={styles.searchWrap}>
          <input
            style={styles.searchInput}
            placeholder="Search for products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span style={styles.searchIcon}>🔍</span>
        </div>
      </div>

      {/* Filters */}
      <div style={styles.filtersBar}>
        <div style={styles.catWrap}>
          {categories.map(cat => (
            <button
              key={cat}
              style={styles.catBtn(cat === category)}
              onClick={() => setCategory(cat)}
            >{cat}</button>
          ))}
        </div>
        <select
          style={styles.sortSelect}
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="">Sort: Default</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <div style={styles.loading}>Loading products...</div>
      ) : products.length === 0 ? (
        <div style={styles.empty}>No products found. Try a different search.</div>
      ) : (
        <div style={styles.grid}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { background: '#0a0a0a', minHeight: '100vh', paddingBottom: '60px' },
  hero: {
    background: 'linear-gradient(160deg, #141414 0%, #1a1206 100%)',
    borderBottom: '1px solid #1f1f1f',
    padding: '64px 24px 48px',
    textAlign: 'center',
  },
  heroTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    color: '#fff',
    margin: '0 0 12px',
    fontWeight: 700,
  },
  heroAccent: { color: '#f5c518' },
  heroSub: { color: '#666', fontSize: '1rem', marginBottom: '32px' },
  searchWrap: {
    position: 'relative',
    maxWidth: '480px',
    margin: '0 auto',
  },
  searchInput: {
    width: '100%',
    padding: '14px 48px 14px 20px',
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '30px',
    color: '#eee',
    fontSize: '0.95rem',
    outline: 'none',
    boxSizing: 'border-box',
  },
  searchIcon: {
    position: 'absolute',
    right: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '1rem',
  },
  filtersBar: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '24px 24px 0',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
  },
  catWrap: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
  catBtn: (active) => ({
    background: active ? '#f5c518' : '#1a1a1a',
    color: active ? '#0f0f0f' : '#888',
    border: `1px solid ${active ? '#f5c518' : '#2a2a2a'}`,
    padding: '7px 16px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.82rem',
    fontWeight: active ? 700 : 400,
    transition: 'all 0.2s',
  }),
  sortSelect: {
    background: '#1a1a1a',
    border: '1px solid #2a2a2a',
    color: '#888',
    padding: '8px 14px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    cursor: 'pointer',
  },
  grid: {
    maxWidth: '1280px',
    margin: '24px auto',
    padding: '0 24px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '20px',
  },
  loading: { textAlign: 'center', color: '#555', padding: '80px', fontSize: '1rem' },
  empty: { textAlign: 'center', color: '#555', padding: '80px', fontSize: '1rem' },
};

export default Home;
