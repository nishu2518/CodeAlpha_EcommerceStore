# ShopZone — Full Stack E-Commerce Store
### CodeAlpha Internship — Task 1

A complete full-stack e-commerce application built with **React**, **Node.js/Express**, **Firebase Auth**, and **Cloud Firestore**.

---

## 🛠 Tech Stack

| Layer      | Technology                                  |
|------------|---------------------------------------------|
| Frontend   | React 18, React Router v6, Axios            |
| Auth       | Firebase Authentication (Email/Password)    |
| Database   | Firebase Cloud Firestore                    |
| Backend    | Node.js + Express.js + Firebase Admin SDK   |

---

## ✨ Features

- **Product Listings** — Grid with category filters, search & sort
- **Product Detail Page** — Images, description, quantity selector
- **Shopping Cart** — Add/remove/update quantities, real-time total
- **Firebase Auth** — Register & Login via Firebase Email/Password
- **Order Processing** — Place orders with delivery address & confirmation
- **Order History** — View past orders with status
- **Firestore Backend** — All data stored in Cloud Firestore
- **12 Sample Products** — Auto-seeded on first server start

---

## 🔥 Firebase Setup (Required Before Running)

### Step 1 — Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click **Add project** → give it a name → Continue

### Step 2 — Enable Authentication
1. In Firebase console → **Authentication** → **Get started**
2. Sign-in method → Enable **Email/Password**

### Step 3 — Create Firestore Database
1. **Firestore Database** → **Create database**
2. Choose **Start in test mode** (for development) → Select region → Done

### Step 4 — Backend: Service Account Key
1. Project Settings (⚙️) → **Service accounts** tab
2. Click **Generate new private key** → download the JSON file
3. Open `backend/firebase.config.js` and fill in values from the downloaded JSON

### Step 5 — Frontend: Web App Config
1. Project Settings → **General** tab → scroll to **Your apps**
2. Click **</>** (Web) → Register app
3. Copy the `firebaseConfig` values into `frontend/src/firebase.js`

---

## 🚀 Run the App

### Backend
```bash
cd backend
npm install
node server.js
# Runs on http://localhost:5000
# Auto-seeds 12 products to Firestore on first start
```

### Frontend
```bash
cd frontend
npm install
npm start
# Opens at http://localhost:3000
```

---

## 📁 Project Structure

```
CodeAlpha_EcommerceStore/
├── backend/
│   ├── server.js           # Express API using Firebase Admin SDK
│   ├── firebase.config.js  # 🔑 YOUR SERVICE ACCOUNT CREDENTIALS HERE
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── firebase.js         # 🔑 YOUR WEB APP CONFIG HERE
    │   ├── context/
    │   │   ├── AuthContext.js  # Firebase Auth (login/register/logout)
    │   │   └── CartContext.js  # Cart state via Express API
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── ProductCard.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── ProductDetail.js
    │   │   ├── Cart.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Orders.js
    │   └── App.js
    └── package.json
```

---

## 🔌 API Endpoints (Express + Firebase Admin)

### Products
| Method | Endpoint            | Description                       |
|--------|---------------------|-----------------------------------|
| GET    | /api/products       | List products (filter/search/sort)|
| GET    | /api/products/:id   | Single product                    |
| GET    | /api/categories     | All categories                    |

### Cart (requires Firebase ID Token)
| Method | Endpoint        | Description           |
|--------|-----------------|-----------------------|
| GET    | /api/cart       | Get user's cart       |
| POST   | /api/cart       | Add item              |
| PUT    | /api/cart/:id   | Update quantity       |
| DELETE | /api/cart/:id   | Remove item           |

### Orders (requires Firebase ID Token)
| Method | Endpoint    | Description         |
|--------|-------------|---------------------|
| GET    | /api/orders | Get user's orders   |
| POST   | /api/orders | Place a new order   |

> Auth: Frontend gets a Firebase ID Token after login, sends it as `Authorization: Bearer <token>`. Backend verifies it with Firebase Admin SDK.

---

## 🔒 How Auth Works

```
User logs in via Firebase Auth (frontend)
    ↓
Firebase returns an ID Token
    ↓
Frontend sends token in every API request header
    ↓
Express backend verifies token using Firebase Admin SDK
    ↓
Extracts user UID to scope cart/orders per user
```

---

Made with ❤️ for CodeAlpha Full Stack Internship
