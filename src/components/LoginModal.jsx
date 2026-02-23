import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';

const LoginModal = ({ isOpen, onClose, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    // Simple validation
    if (!email.includes('@')) {
        setError('Please enter a valid email address');
        return;
    }

    onLogin(email);
    // Reset form
    setEmail('');
    setPassword('');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl transform transition-all overflow-hidden z-10">
        
        {/* Close Button - Top Right */}
        <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-white/80 hover:text-white bg-black/20 hover:bg-black/30 rounded-full p-1 transition-all"
        >
            <X size={20} />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-emerald-500 p-6 text-center relative">
            <div className="flex justify-center mb-4">
                <div className="bg-white p-3 rounded-full shadow-lg">
                    <img src="https://img.icons8.com/color/96/cricket.png" alt="TicketCricket" className="h-12 w-12 object-contain" />
                </div>
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-1">Welcome Back!</h2>
            <p className="text-indigo-100 text-sm">Login to manage your tickets and deals</p>
        </div>

        {/* Body */}
        <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                    <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg text-center font-medium">
                        {error}
                    </div>
                )}

                <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <Mail size={18} />
                        </div>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-gray-900 placeholder-gray-400"
                            placeholder="you@example.com"
                        />
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <Lock size={18} />
                        </div>
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-gray-900 placeholder-gray-400"
                            placeholder="••••••••"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-gray-600 cursor-pointer">
                        <input type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mr-2" />
                        Remember me
                    </label>
                    <a href="#" className="text-indigo-600 hover:text-indigo-700 font-medium hover:underline">
                        Forgot password?
                    </a>
                </div>

                <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5"
                >
                    Login
                    <ArrowRight size={20} />
                </button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-gray-500 text-sm">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-emerald-600 hover:text-emerald-700 font-bold hover:underline cursor-pointer" onClick={onClose}>
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
