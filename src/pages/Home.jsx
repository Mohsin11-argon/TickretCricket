import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  Upload,
  MessageCircle,
  CreditCard,
  Twitter,
  Mail,
  ShieldCheck,
  Zap,
  TrendingUp,
  X,
  MessageSquare
} from 'lucide-react';

const Home = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 relative">
      {/* Contact Us Modal */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsContactModalOpen(false)}
          ></div>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden animate-in zoom-in-95 duration-200 p-6 sm:p-8">
            <button
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
            >
              <X size={24} />
            </button>
            
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Choose how to contact us</h3>
              <p className="text-gray-500 text-sm">Select your preferred messaging platform to get in touch with our team.</p>
            </div>
            
            <div className="space-y-4">
              <a
                href="https://wa.me/your-number"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-colors shadow-lg hover:shadow-[#25D366]/30 transform hover:-translate-y-0.5"
              >
                <MessageCircle size={24} fill="white" className="text-white" />
                <span className="text-lg">Chat on WhatsApp</span>
              </a>
              
              <a
                href="https://facebook.com/ticketcricket"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-colors shadow-lg hover:shadow-[#1877F2]/30 transform hover:-translate-y-0.5"
              >
                <MessageSquare size={24} fill="white" className="text-white" />
                <span className="text-lg">Chat on Facebook Messenger</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 text-white min-h-[90vh] flex flex-col justify-center items-center overflow-hidden">
        {/* Background Overlay Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-400 via-gray-900 to-black"></div>
        
        <div className="container mx-auto px-4 z-10 text-center flex flex-col items-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-indigo-800/50 border border-indigo-700 backdrop-blur-sm text-indigo-200 text-sm font-medium animate-fade-in-up">
            
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight max-w-5xl tracking-tight">
            Turn Your Event Tickets into <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Instant Cash</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 text-indigo-200 max-w-2xl font-light leading-relaxed">
            Don't let your plans go to waste. Get a competitive offer for your event tickets in minutes. Secure, fast, and hassle-free.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 w-full justify-center max-w-md mx-auto">
            <button className="group bg-transparent border-2 border-white/20 hover:border-white text-white font-bold py-4 px-8 rounded-xl text-lg transition-all flex items-center justify-center gap-2 backdrop-blur-sm hover:bg-white/10">
              <span>How It Works</span>
              <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </button>
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transform hover:-translate-y-1"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-indigo-300/50">
          <ArrowDown size={32} />
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-24 bg-gray-50 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4 text-slate-900">How It Works</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              Selling your tickets has never been easier. Three simple steps to cash.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto relative">
             {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-indigo-200 via-emerald-200 to-indigo-200 -z-0 border-t-2 border-dashed border-slate-200"></div>

            {/* Step 1 */}
            <div className="relative group">
              <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-100 z-10 relative h-full flex flex-col items-center text-center">
                <div className="absolute -top-6 bg-yellow-400 text-yellow-900 font-black w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md text-lg transform group-hover:scale-110 transition-transform">1</div>
                <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:rotate-6 transition-transform duration-300">
                  <Upload size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-800">Upload Details</h3>
                <p className="text-slate-500 leading-relaxed">
                  Provide your ticket information including event, date, and seat location securely.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-100 z-10 relative h-full flex flex-col items-center text-center">
                <div className="absolute -top-6 bg-yellow-400 text-yellow-900 font-black w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md text-lg transform group-hover:scale-110 transition-transform">2</div>
                <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:-rotate-6 transition-transform duration-300">
                  <MessageCircle size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-800">Get Offer</h3>
                <p className="text-slate-500 leading-relaxed">
                  Receive a competitive offer from our team instantly. No hidden fees or waiting.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-100 z-10 relative h-full flex flex-col items-center text-center">
                <div className="absolute -top-6 bg-yellow-400 text-yellow-900 font-black w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md text-lg transform group-hover:scale-110 transition-transform">3</div>
                <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:rotate-6 transition-transform duration-300">
                  <CreditCard size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-800">Get Paid</h3>
                <p className="text-slate-500 leading-relaxed">
                  Accept the offer and receive payment directly to your preferred account fast.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* We Buy All Event Tickets Section */}
      <div className="py-24 bg-gradient-to-r from-blue-900 to-emerald-900 text-white overflow-hidden relative pb-48">
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black mb-6">We Buy All Event Tickets</h2>
              <p className="text-xl text-slate-300">
                From sports to concerts, we offer the best prices for your premium seats.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {/* Card 1: NFL */}
            <div className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1566577739112-5180d4bf9390?q=80&w=1000&auto=format&fit=crop" 
                alt="NFL Tickets" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <div className="text-emerald-400 font-bold mb-1 tracking-wider text-sm uppercase">Sports</div>
                <h3 className="text-3xl font-black text-white mb-2">NFL Tickets</h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100">
                  <p className="text-slate-300 text-sm">Sell your NFL tickets for top dollar. All teams, all stadiums.</p>
                </div>
              </div>
            </div>

            {/* Card 2: MLB */}
            <div className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=1000&auto=format&fit=crop" 
                alt="MLB Baseball" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <div className="text-emerald-400 font-bold mb-1 tracking-wider text-sm uppercase">Sports</div>
                <h3 className="text-3xl font-black text-white mb-2">MLB Baseball</h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100">
                  <p className="text-slate-300 text-sm">Can't make the game? Turn your MLB tickets into cash quickly.</p>
                </div>
              </div>
            </div>

            {/* Card 3: NBA */}
            <div className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80"
                alt="NBA Basketball" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <div className="text-emerald-400 font-bold mb-1 tracking-wider text-sm uppercase">Sports</div>
                <h3 className="text-3xl font-black text-white mb-2">NBA Basketball</h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100">
                  <p className="text-slate-300 text-sm">Get the best value for your NBA game tickets with TicketCricket.</p>
                </div>
              </div>
            </div>

            {/* Card 4: Concerts */}
            <div className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1000&auto=format&fit=crop" 
                alt="Concerts & Shows" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <div className="text-purple-400 font-bold mb-1 tracking-wider text-sm uppercase">Music</div>
                <h3 className="text-3xl font-black text-white mb-2">Concerts & Shows</h3>
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100">
                  <p className="text-slate-300 text-sm">Plans changed? Sell your concert tickets for a fair price.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Card Box */}
          <div className="bg-sky-500/10 backdrop-blur-md rounded-2xl p-10 text-center border border-sky-400/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Don't see your event listed? No problem! We're interested in tickets for all types of events.
            </h3>
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="inline-flex items-center justify-center bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-300 hover:to-orange-400 text-black font-black py-4 px-10 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-lg"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
