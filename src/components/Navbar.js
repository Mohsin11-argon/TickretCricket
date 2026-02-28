"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { MessageCircle, Menu, X, Home, BadgeDollarSign, Star, List, User, LogOut, LogIn, Sun, Moon } from 'lucide-react';
import MessageDrawer from './MessageDrawer';
import LoginModal from './LoginModal';
import useLocalStorage from '../hooks/useLocalStorage';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoggedIn, logout } = useAuth();
  const isActive = (path) => pathname === path;

  const [isOpen, setIsOpen] = useState(false);
  const [openLoginModal, setOpenLoginModal] = useState(false);
  const [isMessageDrawerOpen, setIsMessageDrawerOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('darkMode', false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Apply dark mode class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogout = () => {
    logout();
  };

  const getUserInitials = () => {
    if (!user || !user.name) return 'U';
    return user.name.substring(0, 2).toUpperCase();
  };

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="https://img.icons8.com/color/96/cricket.png"
              alt="TicketCricket Logo"
              className="h-8 w-8 sm:h-10 sm:w-10 object-contain group-hover:opacity-90 transition-opacity"
            />
            <span className="text-lg sm:text-2xl font-black bg-gradient-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity truncate max-w-[150px] sm:max-w-none">
              TicketCricket
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link href="/" className={`flex items-center gap-2 font-medium transition-colors ${isActive('/') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}>
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link href="/get-offer" className={`flex items-center gap-2 font-medium transition-colors ${isActive('/get-offer') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}>
              <BadgeDollarSign size={18} />
              <span>Get Offer</span>
            </Link>
            <Link href="/about" className={`flex items-center gap-2 font-medium transition-colors ${isActive('/about') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}>
              <Star size={18} />
              <span>Why Choose Us</span>
            </Link>
            <Link href="/my-deals" className={`flex items-center gap-2 font-medium transition-colors ${isActive('/my-deals') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}>
              <List size={18} />
              <span>My Deals</span>
            </Link>
            
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors"
                title={mounted && isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {mounted && isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              
              <button
                onClick={() => setIsMessageDrawerOpen(true)}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-full font-bold transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
              >
                <MessageCircle size={18} />
                <span>Message Us</span>
              </button>
              
              {/* User Profile / Login */}
              {isLoggedIn ? (
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-indigo-200 text-indigo-700 font-bold text-sm cursor-pointer hover:bg-indigo-200 transition-colors" title={user?.name}>
                        {getUserInitials()}
                    </div>
                    <span className="text-sm font-bold text-gray-700 hidden lg:block">{user?.name}</span>
                    <button
                        onClick={handleLogout}
                        className="text-gray-500 hover:text-red-500 transition-colors p-2"
                        title="Logout"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
              ) : (
                <button
                    onClick={() => setOpenLoginModal(true)}
                    className="flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700 transition-colors px-3 py-2 rounded-lg hover:bg-indigo-50"
                >
                    <User size={20} />
                    <span>Login</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="text-gray-600 dark:text-gray-300"
            >
                {mounted && isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

             {isLoggedIn ? (
                <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-indigo-200 text-indigo-700 font-bold text-xs">
                    {getUserInitials()}
                </div>
             ) : (
                <button onClick={() => setOpenLoginModal(true)} className="text-indigo-600 dark:text-indigo-400">
                    <User size={24} />
                </button>
             )}
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-fadeIn">
            <div className="flex flex-col space-y-2">
              <Link
                href="/"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`}
                onClick={() => setIsOpen(false)}
              >
                <Home size={20} />
                <span>Home</span>
              </Link>
              <Link
                href="/get-offer"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/get-offer') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`}
                onClick={() => setIsOpen(false)}
              >
                <BadgeDollarSign size={20} />
                <span>Get Offer</span>
              </Link>
              <Link
                href="/about"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/about') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`}
                onClick={() => setIsOpen(false)}
              >
                <Star size={20} />
                <span>Why Choose Us</span>
              </Link>
              <Link
                href="/my-deals"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/my-deals') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`}
                onClick={() => setIsOpen(false)}
              >
                <List size={20} />
                <span>My Deals</span>
              </Link>
              <div className="p-4 mt-2 border-t border-gray-100 space-y-3">
                <button
                  onClick={() => {
                    setIsMessageDrawerOpen(true);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3 rounded-xl font-bold transition-colors shadow-sm"
                >
                  <MessageCircle size={20} />
                  <span>Message Us</span>
                </button>

                {isLoggedIn ? (
                    <button
                        onClick={() => {
                            handleLogout();
                            setIsOpen(false);
                        }}
                        className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-3 rounded-xl font-bold transition-colors shadow-sm border border-red-100"
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                ) : (
                    <button
                        onClick={() => {
                            setOpenLoginModal(true);
                            setIsOpen(false);
                        }}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 px-4 py-3 rounded-xl font-bold transition-colors shadow-sm border border-indigo-100"
                    >
                        <LogIn size={20} />
                        <span>Login / Sign Up</span>
                    </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
    <MessageDrawer isOpen={isMessageDrawerOpen} onClose={() => setIsMessageDrawerOpen(false)} />
    <LoginModal
        isOpen={openLoginModal}
        onClose={() => setOpenLoginModal(false)}
    />
    </>
  );
};

export default Navbar;
