"use client";
import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Zap, Heart, BadgeDollarSign, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 transition-colors duration-300 font-sans">
      {/* Hero Section */}
      <div className="relative pt-20 pb-24 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-white">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
              Building the most trusted marketplace for fans to exchange tickets safely and securely.
            </p>
          </motion.div>

          {/* Founder Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto mb-24"
          >
            <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-12 shadow-2xl overflow-hidden relative group">
              <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-10 lg:gap-14">
                
                {/* Image Container */}
                <div className="relative shrink-0 group-hover:scale-[1.02] transition-transform duration-500 ease-out">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-emerald-50 shadow-lg relative z-10">
                    <Image
                      src="/IMG_6156.webp"
                      alt="Shan Najam"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 160px, 224px"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-3 rounded-full shadow-lg z-20 border-4 border-white">
                     <UserCheck size={20} strokeWidth={2.5} />
                  </div>
                  {/* Decorative blob behind image */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-emerald-100 rounded-full blur-xl -z-10 scale-110"></div>
                </div>
                
                {/* Text Content */}
                <div className="text-center lg:text-left flex-1">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight">Shan Najam</h3>
                  <div className="inline-block bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-4 sm:mb-6 border border-emerald-100">
                    Founder
                  </div>
                  <p className="text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                    "Founded by Shan Najam, who has been perfecting this model since 2005, we've built a trusted community of over 5,000 members."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Why Choose TicketCricket?</h2>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 pb-24 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Card 1 */}
          <FeatureCard 
            icon={<BadgeDollarSign size={28} className="text-emerald-500" />}
            title="Fair Value"
            description="We use real-time market data to ensure you get the best possible price for your tickets. No lowball offers, just honest valuation."
            delay={0.1}
          />

          {/* Card 2 */}
          <FeatureCard 
            icon={<Zap size={28} className="text-emerald-500" />}
            title="Same Day Payment"
            description="Once your tickets are verified, we process your payment immediately. Money in your account the same day, not weeks later."
            delay={0.2}
          />

          {/* Card 3 */}
          <FeatureCard 
            icon={<Heart size={28} className="text-emerald-500" />}
            title="No More Headaches"
            description="Forget dealing with flaky buyers or last-minute cancellations. We handle everything from listing to transfer."
            delay={0.3}
          />

          {/* Card 4 */}
          <FeatureCard 
            icon={<ShieldCheck size={28} className="text-emerald-500" />}
            title="Scam-Free Zone"
            description="Our rigorous verification process protects both buyers and sellers. We stand behind every transaction with a 100% guarantee."
            delay={0.4}
          />
        </div>
      </div>

      {/* Bottom Message */}
      <div className="container mx-auto px-4 pb-32 text-center">
         <motion.p 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="text-xl md:text-2xl text-slate-400 font-medium max-w-3xl mx-auto leading-relaxed italic"
         >
           "Once you experience our hassle-free service, we're confident you'll keep coming back. We look forward to working with you!"
         </motion.p>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay }}
      className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-emerald-500/30 hover:bg-slate-800 transition-all duration-300 group"
    >
      <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-emerald-500/20">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
      <p className="text-slate-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
