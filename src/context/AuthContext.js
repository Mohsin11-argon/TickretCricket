"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkLoginStatus();
    
    // Listen for storage events (in case of multi-tab changes)
    window.addEventListener('storage', checkLoginStatus);
    // Listen for custom event
    window.addEventListener('storage-update', checkLoginStatus);
    
    return () => {
      window.removeEventListener('storage', checkLoginStatus);
      window.removeEventListener('storage-update', checkLoginStatus);
    };
  }, []);

  const checkLoginStatus = () => {
    try {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      if (loggedIn) {
        const userData = localStorage.getItem('user_data');
        if (userData) {
          setUser(JSON.parse(userData));
        }
        setIsLoggedIn(true);
      } else {
        setUser(null);
        setIsLoggedIn(false);
      }
    } catch (error) {
      console.error("Error checking login status:", error);
      setUser(null);
      setIsLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };

  const login = (email, password) => {
    try {
      const storedUserData = localStorage.getItem('user_data');
      if (!storedUserData) {
        throw new Error('No account found. Please sign up first.');
      }

      const storedUser = JSON.parse(storedUserData);
      
      if (storedUser.email === email && storedUser.password === password) {
        localStorage.setItem('isLoggedIn', 'true');
        setUser(storedUser);
        setIsLoggedIn(true);
        window.dispatchEvent(new Event('storage-update'));
        return { success: true };
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const signup = (userData) => {
    try {
        // Save to localStorage
        localStorage.setItem('user_data', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        
        setUser(userData);
        setIsLoggedIn(true);
        window.dispatchEvent(new Event('storage-update'));
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('isLoggedIn');
    setUser(null);
    setIsLoggedIn(false);
    window.dispatchEvent(new Event('storage-update'));
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
