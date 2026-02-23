import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Menu, X, Home, BadgeDollarSign, Star, List, User, LogOut, LogIn } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import MessageDrawer from './MessageDrawer';
import LoginModal from './LoginModal';
import useLocalStorage from '../hooks/useLocalStorage';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const [isOpen, setIsOpen] = useState(false);
  const [isMessageDrawerOpen, setIsMessageDrawerOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // LocalStorage Logic
  const [user, setUser] = useLocalStorage('ticketCricketUser', {
    isLoggedIn: false,
    email: ''
  });

  const handleLogin = (email) => {
    setUser({
      isLoggedIn: true,
      email: email
    });
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setUser({
      isLoggedIn: false,
      email: ''
    });
  };

  const getUserInitials = () => {
    if (!user.email) return 'U';
    return user.email.substring(0, 2).toUpperCase();
  };

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="https://img.icons8.com/color/96/cricket.png"
              alt="TicketCricket Logo"
              className="h-10 w-10 object-contain group-hover:opacity-90 transition-opacity"
            />
            <span className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">
              TicketCricket
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link to="/" className={`flex items-center gap-2 font-medium transition-colors ${isActive('/') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}>
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link to="/sell" className={`flex items-center gap-2 font-medium transition-colors ${isActive('/sell') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}>
              <BadgeDollarSign size={18} />
              <span>Get Offer</span>
            </Link>
            <Link to="/about" className={`flex items-center gap-2 font-medium transition-colors ${isActive('/about') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}>
              <Star size={18} />
              <span>Why Choose Us</span>
            </Link>
            <Link to="/deals" className={`flex items-center gap-2 font-medium transition-colors ${isActive('/deals') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}>
              <List size={18} />
              <span>My Deals</span>
            </Link>
            
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
              <button
                onClick={() => setIsMessageDrawerOpen(true)}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-full font-bold transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
              >
                <MessageCircle size={18} />
                <span>Message Us</span>
              </button>
              
              {/* User Profile / Login */}
              {user.isLoggedIn ? (
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-indigo-200 text-indigo-700 font-bold text-sm cursor-pointer hover:bg-indigo-200 transition-colors" title={user.email}>
                        {getUserInitials()}
                    </div>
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
                    onClick={() => setIsLoginModalOpen(true)}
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
             {user.isLoggedIn ? (
                <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center border-2 border-indigo-200 text-indigo-700 font-bold text-xs">
                    {getUserInitials()}
                </div>
             ) : (
                <button onClick={() => setIsLoginModalOpen(true)} className="text-indigo-600">
                    <User size={24} />
                </button>
             )}
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-indigo-600 focus:outline-none p-2"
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
                to="/"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`}
                onClick={() => setIsOpen(false)}
              >
                <Home size={20} />
                <span>Home</span>
              </Link>
              <Link
                to="/sell"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/sell') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`}
                onClick={() => setIsOpen(false)}
              >
                <BadgeDollarSign size={20} />
                <span>Get Offer</span>
              </Link>
              <Link
                to="/about"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/about') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`}
                onClick={() => setIsOpen(false)}
              >
                <Star size={20} />
                <span>Why Choose Us</span>
              </Link>
              <Link
                to="/deals"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/deals') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`}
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

                {user.isLoggedIn ? (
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
                            setIsLoginModalOpen(true);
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
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
    />
    </>
  );
};

export default Navbar;
