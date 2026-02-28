import React from 'react';

const ContactSection = ({ onContactClick }) => {
  return (
    <div className="w-full bg-slate-900 py-24 px-4 border-t border-slate-800">
      <div className="container mx-auto flex justify-center">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 rounded-2xl p-12 md:p-16 max-w-4xl w-full text-center shadow-2xl relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500">
           {/* Decorational glow */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
           
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight relative z-10">
            Don't see your event listed? No problem!
          </h2>
          <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed relative z-10">
            We're interested in tickets for all types of events. Reach out to us directly.
          </p>
          
          <button
            onClick={onContactClick}
            className="relative z-10 bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 px-10 rounded-lg text-lg shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transform hover:-translate-y-1 transition-all duration-300"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
