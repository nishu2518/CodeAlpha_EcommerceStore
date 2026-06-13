const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
const { FIREBASE_SERVICE_ACCOUNT } = require('./firebase.config');

const app = express();
const PORT = process.env.PORT || 5001;

// ─── FIREBASE ADMIN INIT ─────────────────────────────────────────────────────
admin.initializeApp({ credential: admin.credential.cert(FIREBASE_SERVICE_ACCOUNT) });
const db = admin.firestore();
const auth = admin.auth();

app.use(cors());
app.use(express.json());

// ─── SEED PRODUCTS (runs once if collection empty) ───────────────────────────
const seedProducts = async () => {
  const snap = await db.collection('products').limit(1).get();
  if (!snap.empty) return;

  const products = [
    { name: 'Wireless Headphones', description: 'Premium noise-cancelling over-ear headphones with 30hr battery.', price: 2999, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 50 },
    { name: 'Running Shoes', description: 'Lightweight mesh running shoes with cushioned sole.', price: 1499, category: 'Footwear', image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', stock: 80 },
    { name: 'Backpack', description: 'Water-resistant 30L travel backpack with USB charging port.', price: 899, category: 'Bags', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 60 },
    { name: 'Smart Watch', description: 'Fitness tracker with heart rate monitor and GPS.', price: 4999, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 30 },
    { name: 'Cotton T-Shirt', description: 'Premium 100% organic cotton unisex tee, available in 6 colors.', price: 399, category: 'Clothing', image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', stock: 200 },
    { name: 'Sunglasses', description: 'UV400 polarized lenses with lightweight titanium frame.', price: 799, category: 'Accessories', image_url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', stock: 45 },
    { name: 'Mechanical Keyboard', description: 'TKL mechanical keyboard with RGB backlight and brown switches.', price: 3499, category: 'Electronics', image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', stock: 25 },
    { name: 'Yoga Mat', description: 'Non-slip 6mm thick eco-friendly TPE yoga mat.', price: 599, category: 'Sports', image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400', stock: 90 },
    { name: 'Water Bottle', description: 'Insulated stainless steel bottle keeps drinks cold 24h.', price: 349, category: 'Sports', image_url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', stock: 120 },
    { name: 'Desk Lamp', description: 'LED desk lamp with touch dimmer and USB charging port.', price: 1199, category: 'Home', image_url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', stock: 40 },
    { name: 'Jeans', description: 'Slim-fit stretch denim jeans in classic indigo wash.', price: 1299, category: 'Clothing', image_url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', stock: 70 },
    { name: 'Plant Pot Set', description: 'Set of 3 ceramic pots with bamboo trays in earth tones.', price: 649, category: 'Home', image_url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400', stock: 55 },
  ];

  const batch = db.batch();
  products.forEach(p => {
    const ref = db.collection('products').doc();
    batch.set(ref, { ...p, createdAt: admin.firestore.FieldValue.serverTimestamp() });
  });
  await batch.commit();
  console.log('✅ Products seeded to Firestore');
};
seedProducts().catch(console.error);

// ─── AUTH MIDDLEWARE (verifies Firebase ID token) ────────────────────────────
const verifyToken = async (req, res, next) => {
  const token = req.headers.authorization?.split('Bearer ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    const decoded = await auth.verifyIdToken(token);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

// ─── PRODUCT ROUTES ───────────────────────────────────────────────────────────
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = db.collection('products');

    if (category && category !== 'All') {
      query = query.where('category', '==', category);
    }

    let products = (await query.get()).docs.map(d => ({ id: d.id, ...d.data() }));

    if (search) {
      const s = search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s)
      );
    }

    if (sort === 'price_asc') products.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') products.sort((a, b) => b.price - a.price);

    res.json(products);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const doc = await db.collection('products').doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ error: 'Product not found' });
    res.json({ id: doc.id, ...doc.data() });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const snap = await db.collection('products').get();
    const cats = [...new Set(snap.docs.map(d => d.data().category))].sort();
    res.json(['All', ...cats]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── CART ROUTES ──────────────────────────────────────────────────────────────
app.get('/api/cart', verifyToken, async (req, res) => {
  try {
    const snap = await db.collection('carts').doc(req.user.uid).collection('items').get();
    const items = await Promise.all(snap.docs.map(async d => {
      const cartItem = d.data();
      const productDoc = await db.collection('products').doc(cartItem.product_id).get();
      const product = productDoc.data();
      return { id: d.id, ...cartItem, name: product.name, price: product.price, image_url: product.image_url, stock: product.stock };
    }));
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/cart', verifyToken, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;
    const cartRef = db.collection('carts').doc(req.user.uid).collection('items');
    const existing = await cartRef.where('product_id', '==', product_id).limit(1).get();

    if (!existing.empty) {
      const doc = existing.docs[0];
      await doc.ref.update({ quantity: doc.data().quantity + quantity });
    } else {
      await cartRef.add({ product_id, quantity });
    }
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/cart/:id', verifyToken, async (req, res) => {
  try {
    const { quantity } = req.body;
    const ref = db.collection('carts').doc(req.user.uid).collection('items').doc(req.params.id);
    if (quantity <= 0) {
      await ref.delete();
    } else {
      await ref.update({ quantity });
    }
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.delete('/api/cart/:id', verifyToken, async (req, res) => {
  try {
    await db.collection('carts').doc(req.user.uid).collection('items').doc(req.params.id).delete();
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── ORDER ROUTES ─────────────────────────────────────────────────────────────

// CREATE ORDER
app.post('/api/orders', verifyToken, async (req, res) => {
  try {
    const { address } = req.body;
    if (!address) return res.status(400).json({ error: 'Delivery address required' });

    const cartSnap = await db.collection('carts').doc(req.user.uid).collection('items').get();
    if (cartSnap.empty) return res.status(400).json({ error: 'Cart is empty' });

    const cartItems = await Promise.all(
      cartSnap.docs.map(async (d) => {
        const item = d.data();
        const productDoc = await db.collection('products').doc(item.product_id).get();
        return {
          cartDocId: d.id,
          ...item,
          ...productDoc.data(),
          product_id: item.product_id,
        };
      })
    );

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const orderRef = await db.collection('orders').add({
      user_id: req.user.uid,
      user_email: req.user.email,
      total,
      address,
      status: 'processing',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      items: cartItems.map((i) => ({
        product_id: i.product_id,
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        image_url: i.image_url,
      })),
    });

    const batch = db.batch();
    cartItems.forEach((item) => {
      batch.update(db.collection('products').doc(item.product_id), {
        stock: admin.firestore.FieldValue.increment(-item.quantity),
      });
      batch.delete(
        db.collection('carts').doc(req.user.uid).collection('items').doc(item.cartDocId)
      );
    });
    await batch.commit();

    res.json({ success: true, order_id: orderRef.id, total });
  } catch (e) {
    console.error('Create Order Error:', e);
    res.status(500).json({ error: e.message });
  }
});

// GET ORDERS — filter by user_id in code (avoids composite index requirement)
// GET ORDERS
app.get('/api/orders', verifyToken, async (req, res) => {
  try {
    const snap = await db.collection('orders')
      .where('user_id', '==', req.user.uid)
      .get();

    const orders = snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          created_at: data.createdAt?.toDate?.().toISOString() || new Date().toISOString(),
        };
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    res.json(orders);
  } catch (e) {
    console.error('Get Orders Error:', e);
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));