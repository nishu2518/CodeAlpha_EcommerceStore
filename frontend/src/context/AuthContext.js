import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import { firebaseAuth } from '../firebase';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Set axios auth header whenever Firebase user changes
  const setAxiosToken = async (firebaseUser, forceRefresh = false) => {
    if (firebaseUser) {
      const token = await firebaseUser.getIdToken(forceRefresh);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          await setAxiosToken(firebaseUser);
          setUser({
            id: firebaseUser.uid,
            name: firebaseUser.displayName || firebaseUser.email || 'User',
            email: firebaseUser.email,
          });
        } else {
          await setAxiosToken(null);
          setUser(null);
        }
      } catch (error) {
        await setAxiosToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  // Refresh token before API calls (tokens expire after 1h)
  const refreshToken = async () => {
    const firebaseUser = firebaseAuth.currentUser;
    if (firebaseUser) await setAxiosToken(firebaseUser, true);
  };

  const register = async (name, email, password) => {
    const cred = await createUserWithEmailAndPassword(firebaseAuth, email, password);
    await updateProfile(cred.user, { displayName: name });
    await setAxiosToken(cred.user, true);
    setUser({ id: cred.user.uid, name: name || email || 'User', email });
  };

  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(firebaseAuth, email, password);
    await setAxiosToken(cred.user, true);
    setUser({
      id: cred.user.uid,
      name: cred.user.displayName || cred.user.email || 'User',
      email: cred.user.email,
    });
  };

  const logout = async () => {
    await signOut(firebaseAuth);
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, refreshToken, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
