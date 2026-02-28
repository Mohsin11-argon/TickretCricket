"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  Upload,
  MessageCircle,
  CreditCard,
  Ticket,
  BadgeDollarSign
} from 'lucide-react';
import ContactModal from '../components/ContactModal';
import ContactSection from '../components/ContactSection';
import CategoriesSection from '../components/CategoriesSection';

export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 font-sans text-slate-900 dark:text-white relative transition-colors duration-300">
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white min-h-[70vh] flex flex-col justify-center items-center overflow-hidden pt-24 pb-8">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-800/20 rounded-full blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-8 leading-tight max-w-5xl tracking-tight">
            Turn Your Event Tickets into <span className="text-emerald-500">Instant Cash</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl mb-12 text-slate-300 max-w-2xl font-light leading-relaxed">
            Don't let your plans go to waste. Get a competitive offer for your event tickets in minutes. Secure, fast, and hassle-free.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full justify-center max-w-md mx-auto px-4 sm:px-0">
            <Link href="/about" className="w-full sm:w-auto group bg-transparent border border-slate-700 hover:border-slate-500 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-lg text-base sm:text-lg transition-all flex items-center justify-center gap-2">
              <span>How It Works</span>
              <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </Link>
            <Link
              href="/get-offer"
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-lg text-base sm:text-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transform hover:-translate-y-1 flex items-center justify-center"
            >
              Get Offer
            </Link>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-12 bg-slate-900 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white tracking-tight">How It Works</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Selling your tickets has never been easier. Three simple steps to cash.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto relative">
             {/* Steps... */}
             <div className="bg-slate-800 p-10 rounded-2xl border border-slate-700 hover:border-emerald-500/50 hover:-translate-y-2 transition-all duration-300 group">
                <div className="bg-slate-700/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:bg-emerald-500/10 transition-colors">
                  <Upload size={32} className="text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">1. Upload Details</h3>
                <p className="text-slate-400 leading-relaxed">Provide your ticket information including event, date, and seat location.</p>
             </div>
             <div className="bg-slate-800 p-10 rounded-2xl border border-slate-700 hover:border-emerald-500/50 hover:-translate-y-2 transition-all duration-300 group">
                <div className="bg-slate-700/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:bg-emerald-500/10 transition-colors">
                  <MessageCircle size={32} className="text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">2. Get Offer</h3>
                <p className="text-slate-400 leading-relaxed">Receive a competitive offer from our team instantly.</p>
             </div>
             <div className="bg-slate-800 p-10 rounded-2xl border border-slate-700 hover:border-emerald-500/50 hover:-translate-y-2 transition-all duration-300 group">
                <div className="bg-slate-700/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:bg-emerald-500/10 transition-colors">
                  <CreditCard size={32} className="text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">3. Get Paid</h3>
                <p className="text-slate-400 leading-relaxed">Accept the offer and receive payment directly to your account.</p>
             </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <CategoriesSection />

      <ContactSection onContactClick={() => setIsContactModalOpen(true)} />
    </div>
  );
}
