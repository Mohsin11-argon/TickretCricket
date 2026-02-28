"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import LoginModal from './LoginModal'; // Import LoginModal to show it instead of redirecting

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, loading } = useAuth();
  const router = useRouter();
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    if (!loading && !isLoggedIn) {
       // Instead of just redirecting, maybe we can show a message or just redirect to home
       router.push('/');
    }
  }, [isLoggedIn, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // If not logged in, we return null (and the useEffect will redirect)
  // Or we could return a "Access Denied" page.
  return isLoggedIn ? children : null;
};

export default ProtectedRoute;
