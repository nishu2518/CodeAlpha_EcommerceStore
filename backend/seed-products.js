const admin = require('firebase-admin');
const { FIREBASE_SERVICE_ACCOUNT } = require('./firebase.config');

if (!admin.apps.length) {
  admin.initializeApp({ credential: admin.credential.cert(FIREBASE_SERVICE_ACCOUNT) });
}

const db = admin.firestore();

const products = [
  {
    id: 'wireless-headphones',
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling over-ear headphones with 30hr battery.',
    price: 2999,
    category: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    stock: 50,
  },
  {
    id: 'running-shoes',
    name: 'Running Shoes',
    description: 'Lightweight mesh running shoes with cushioned sole.',
    price: 1499,
    category: 'Footwear',
    image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    stock: 80,
  },
  {
    id: 'travel-backpack-30l',
    name: 'Backpack',
    description: 'Water-resistant 30L travel backpack with USB charging port.',
    price: 899,
    category: 'Bags',
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    stock: 60,
  },
  {
    id: 'smart-watch-gps',
    name: 'Smart Watch',
    description: 'Fitness tracker with heart rate monitor and GPS.',
    price: 4999,
    category: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    stock: 30,
  },
  {
    id: 'organic-cotton-tshirt',
    name: 'Cotton T-Shirt',
    description: 'Premium 100% organic cotton unisex tee, available in 6 colors.',
    price: 399,
    category: 'Clothing',
    image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
    stock: 200,
  },
  {
    id: 'polarized-sunglasses',
    name: 'Sunglasses',
    description: 'UV400 polarized lenses with lightweight titanium frame.',
    price: 799,
    category: 'Accessories',
    image_url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600',
    stock: 45,
  },
  {
    id: 'mechanical-keyboard-tkl',
    name: 'Mechanical Keyboard',
    description: 'TKL mechanical keyboard with RGB backlight and brown switches.',
    price: 3499,
    category: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',
    stock: 25,
  },
  {
    id: 'eco-yoga-mat',
    name: 'Yoga Mat',
    description: 'Non-slip 6mm thick eco-friendly TPE yoga mat.',
    price: 599,
    category: 'Sports',
    image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
    stock: 90,
  },
  {
    id: 'insulated-water-bottle',
    name: 'Water Bottle',
    description: 'Insulated stainless steel bottle keeps drinks cold 24h.',
    price: 349,
    category: 'Sports',
    image_url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
    stock: 120,
  },
  {
    id: 'led-desk-lamp',
    name: 'Desk Lamp',
    description: 'LED desk lamp with touch dimmer and USB charging port.',
    price: 1199,
    category: 'Home',
    image_url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
    stock: 40,
  },
  {
    id: 'slim-fit-jeans',
    name: 'Jeans',
    description: 'Slim-fit stretch denim jeans in classic indigo wash.',
    price: 1299,
    category: 'Clothing',
    image_url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600',
    stock: 70,
  },
  {
    id: 'ceramic-plant-pot-set',
    name: 'Plant Pot Set',
    description: 'Set of 3 ceramic pots with bamboo trays in earth tones.',
    price: 649,
    category: 'Home',
    image_url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600',
    stock: 55,
  },
  {
    id: 'iphone-15-case-clear',
    name: 'Clear iPhone 15 Case',
    description: 'Slim shock-absorbing transparent case with raised camera and screen edges.',
    price: 499,
    category: 'Accessories',
    image_url: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=600',
    stock: 75,
  },
  {
    id: 'bluetooth-speaker-mini',
    name: 'Mini Bluetooth Speaker',
    description: 'Portable wireless speaker with punchy bass, fabric finish, and 12-hour playback.',
    price: 1299,
    category: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600',
    stock: 48,
  },
  {
    id: 'ceramic-coffee-mug',
    name: 'Ceramic Coffee Mug',
    description: 'Matte glazed 350ml mug for coffee, tea, and cozy desk mornings.',
    price: 299,
    category: 'Home',
    image_url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600',
    stock: 120,
  },
  {
    id: 'minimal-wall-clock',
    name: 'Minimal Wall Clock',
    description: 'Silent sweep wall clock with a clean face and natural wood frame.',
    price: 899,
    category: 'Home',
    image_url: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600',
    stock: 34,
  },
  {
    id: 'linen-shirt-olive',
    name: 'Olive Linen Shirt',
    description: 'Breathable relaxed-fit linen blend shirt for warm days and easy layering.',
    price: 1199,
    category: 'Clothing',
    image_url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
    stock: 62,
  },
  {
    id: 'canvas-sneakers-white',
    name: 'White Canvas Sneakers',
    description: 'Everyday low-top canvas sneakers with cushioned insole and rubber outsole.',
    price: 999,
    category: 'Footwear',
    image_url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600',
    stock: 90,
  },
  {
    id: 'leather-wallet-brown',
    name: 'Brown Leather Wallet',
    description: 'Compact bi-fold wallet with card slots, cash sleeve, and premium grain finish.',
    price: 699,
    category: 'Accessories',
    image_url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600',
    stock: 58,
  },
  {
    id: 'duffel-weekender-bag',
    name: 'Weekender Duffel Bag',
    description: 'Spacious overnight duffel with shoe pocket, padded strap, and durable canvas.',
    price: 1899,
    category: 'Bags',
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    stock: 31,
  },
  {
    id: 'adjustable-dumbbell-set',
    name: 'Adjustable Dumbbell Set',
    description: 'Space-saving home workout dumbbells with quick-change weight plates.',
    price: 2499,
    category: 'Sports',
    image_url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
    stock: 22,
  },
  {
    id: 'wireless-mouse-graphite',
    name: 'Graphite Wireless Mouse',
    description: 'Ergonomic silent-click wireless mouse with precision tracking and long battery life.',
    price: 799,
    category: 'Electronics',
    image_url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600',
    stock: 85,
  },
  {
    id: 'desk-organizer-wood',
    name: 'Wood Desk Organizer',
    description: 'Natural wood organizer for stationery, notes, phone, and small desk essentials.',
    price: 549,
    category: 'Home',
    image_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600',
    stock: 44,
  },
  {
    id: 'travel-neck-pillow',
    name: 'Memory Foam Neck Pillow',
    description: 'Soft travel pillow with washable cover and compact carry pouch.',
    price: 649,
    category: 'Travel',
    image_url: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=600',
    stock: 67,
  },
];

const seedProducts = async () => {
  const batch = db.batch();

  products.forEach(({ id, ...product }) => {
    const ref = db.collection('products').doc(id);
    batch.set(
      ref,
      {
        ...product,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  });

  await batch.commit();
  console.log(`Seeded ${products.length} products.`);
};

seedProducts()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
