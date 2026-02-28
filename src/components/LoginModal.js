"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, Eye, EyeOff, Lock, Mail, ArrowRight, User, Phone, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginModal = ({ isOpen, onClose }) => {
  const router = useRouter();
  const { login, signup } = useAuth();
  const [isLoginView, setIsLoginView] = useState(false); // Default to Signup as per "Forced Signup" flow preference
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  useEffect(() => {
    if (isOpen) {
        // Reset state when modal opens
        setIsLoginView(false); // Force signup first view
        setError('');
        setSuccessMessage('');
        setFormData({
            name: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: ''
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (error) setError('');
  };

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (isLoginView) {
        // LOGIN LOGIC
        if (!formData.email || !formData.password) {
            setError('Please fill in all fields');
            return;
        }

        const result = login(formData.email, formData.password);
        
        if (result.success) {
            onClose();
        } else {
            setError(result.error);
        }

    } else {
        // SIGNUP LOGIC
        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Please fill in all required fields');
            return;
        }

        if (!validateEmail(formData.email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Create new user object
        const newUser = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            createdAt: new Date().toISOString()
        };

        const result = signup(newUser);
        
        if (result.success) {
            setSuccessMessage('Account created! Logging you in...');
            
            // Short delay to show success message, then close modal and redirect
            setTimeout(() => {
                onClose();
                // Redirect to 'Get Offer' page (Sell) so they can start immediately
                router.push('/get-offer');
            }, 1500);
        } else {
             setError(result.error);
        }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl transform transition-all overflow-hidden z-10 flex flex-col max-h-[90vh]">
        
        {/* Close Button */}
        <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-white/90 hover:text-white bg-black/20 hover:bg-black/40 rounded-full p-1.5 transition-all backdrop-blur-sm"
        >
            <X size={20} />
        </button>

        {/* Header */}
        <div className={`p-8 text-center relative transition-colors duration-500 ${isLoginView ? 'bg-gradient-to-br from-indigo-600 to-indigo-800' : 'bg-gradient-to-br from-emerald-600 to-emerald-800'}`}>
            <div className="flex justify-center mb-4">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-full shadow-inner border border-white/20">
                    <img src="https://img.icons8.com/color/96/cricket.png" alt="TicketCricket" className="h-12 w-12 object-contain drop-shadow-lg" />
                </div>
            </div>
            
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">
                {isLoginView ? 'Welcome Back!' : 'Join the Club'}
            </h2>
            <p className="text-white/80 text-sm font-medium">
                {isLoginView ? 'Login to manage your tickets and deals' : 'Create an account to start selling and buying'}
            </p>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-white dark:bg-slate-800">
            <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                    <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl text-center font-medium animate-shake dark:bg-red-900/20 dark:border-red-800 dark:text-red-400">
                        {error}
                    </div>
                )}
                
                {successMessage && (
                    <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-600 text-sm rounded-xl text-center font-bold flex items-center justify-center gap-2 animate-bounce">
                        <CheckCircle size={18} />
                        {successMessage}
                    </div>
                )}

                {/* Name Field (Signup Only) */}
                {!isLoginView && (
                    <div className="space-y-1.5 animate-fadeIn">
                        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Full Name <span className="text-red-500">*</span></label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-emerald-600 transition-colors">
                                <User size={18} />
                            </div>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-gray-900 placeholder-gray-400 bg-gray-50 focus:bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400 dark:focus:bg-slate-600"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>
                )}

                <div className="space-y-1.5">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Email Address <span className="text-red-500">*</span></label>
                    <div className="relative group">
                        <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 transition-colors ${isLoginView ? 'group-focus-within:text-indigo-600' : 'group-focus-within:text-emerald-600'}`}>
                            <Mail size={18} />
                        </div>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 ${isLoginView ? 'focus:ring-indigo-500 focus:border-indigo-500' : 'focus:ring-emerald-500 focus:border-emerald-500'} transition-all text-gray-900 placeholder-gray-400 bg-gray-50 focus:bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400 dark:focus:bg-slate-600`}
                            placeholder="you@example.com"
                        />
                    </div>
                </div>

                {/* Phone Field (Signup Only) */}
                {!isLoginView && (
                    <div className="space-y-1.5 animate-fadeIn">
                        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Phone Number</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-emerald-600 transition-colors">
                                <Phone size={18} />
                            </div>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-gray-900 placeholder-gray-400 bg-gray-50 focus:bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400 dark:focus:bg-slate-600"
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>
                    </div>
                )}

                <div className="space-y-1.5">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Password <span className="text-red-500">*</span></label>
                    <div className="relative group">
                        <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 transition-colors ${isLoginView ? 'group-focus-within:text-indigo-600' : 'group-focus-within:text-emerald-600'}`}>
                            <Lock size={18} />
                        </div>
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={`block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 ${isLoginView ? 'focus:ring-indigo-500 focus:border-indigo-500' : 'focus:ring-emerald-500 focus:border-emerald-500'} transition-all text-gray-900 placeholder-gray-400 bg-gray-50 focus:bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400 dark:focus:bg-slate-600`}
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

                {/* Confirm Password (Signup Only) */}
                {!isLoginView && (
                    <div className="space-y-1.5 animate-fadeIn">
                        <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Confirm Password <span className="text-red-500">*</span></label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-emerald-600 transition-colors">
                                <Lock size={18} />
                            </div>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-gray-900 placeholder-gray-400 bg-gray-50 focus:bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400 dark:focus:bg-slate-600"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                )}

                {isLoginView && (
                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center text-gray-600 dark:text-gray-400 cursor-pointer hover:text-gray-900 dark:hover:text-gray-200 transition-colors">
                            <input type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mr-2 dark:bg-slate-700 dark:border-slate-600" />
                            Remember me
                        </label>
                        <a href="#" className="text-indigo-600 hover:text-indigo-800 font-bold hover:underline transition-colors dark:text-indigo-400 dark:hover:text-indigo-300">
                            Forgot password?
                        </a>
                    </div>
                )}

                <button
                    type="submit"
                    className={`w-full flex items-center justify-center gap-2 text-white py-3.5 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1 active:translate-y-0 ${
                        isLoginView 
                            ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200' 
                            : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200'
                    }`}
                >
                    {isLoginView ? 'Login' : 'Create Account'}
                    <ArrowRight size={20} />
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700 text-center">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    {isLoginView ? "Don't have an account?" : "Already have an account?"}{' '}
                    <button
                        onClick={() => {
                            setIsLoginView(!isLoginView);
                            setError('');
                            setSuccessMessage('');
                        }}
                        className={`font-bold hover:underline cursor-pointer transition-colors ${
                            isLoginView ? 'text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300' : 'text-emerald-600 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300'
                        }`}
                    >
                        {isLoginView ? 'Sign Up Now' : 'Login Here'}
                    </button>
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
