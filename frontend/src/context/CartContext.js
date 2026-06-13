import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const { user, loading, refreshToken } = useAuth();

  const fetchCart = async () => {
    if (loading) return;
    if (!user) { setCart([]); setCartCount(0); return; }
    try {
      await refreshToken();
      const res = await axios.get('/api/cart');
      setCart(res.data);
      setCartCount(res.data.reduce((sum, item) => sum + item.quantity, 0));
    } catch (e) {
      setCart([]);
      setCartCount(0);
    }
  };

  useEffect(() => { fetchCart(); }, [user, loading]);

  const addToCart = async (productId, quantity = 1) => {
    if (!user) return false;
    try {
      await refreshToken();
      await axios.post('/api/cart', { product_id: productId, quantity });
      await fetchCart();
      return true;
    } catch (e) {
      return false;
    }
  };

  const updateQuantity = async (cartId, quantity) => {
    try {
      await refreshToken();
      await axios.put(`/api/cart/${cartId}`, { quantity });
      await fetchCart();
      return true;
    } catch (e) {
      return false;
    }
  };

  const removeFromCart = async (cartId) => {
    try {
      await refreshToken();
      await axios.delete(`/api/cart/${cartId}`);
      await fetchCart();
      return true;
    } catch (e) {
      return false;
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, cartCount, cartTotal, addToCart, updateQuantity, removeFromCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
