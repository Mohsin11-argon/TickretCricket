import React from 'react';
import Link from 'next/link';
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a1a] text-slate-400 relative py-8 w-full">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-10 pt-4">
          {/* Left Column (Brand Info) */}
          <div className="col-span-1 md:col-span-2 pr-8">
            <Link href="/" className="inline-block mb-6">
              <img src="https://img.icons8.com/color/96/cricket.png" alt="TicketCricket Logo" className="h-10 w-auto" />
            </Link>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-emerald-400 text-xs font-bold tracking-wider">TICKETCRICKET • COMMUNITY</span>
              </div>
            </div>
            
            <h3 className="text-white text-3xl font-bold mb-4">
              Built with <span className="text-red-500">♥</span> in Seattle, USA
            </h3>
            
            <p className="text-slate-500 mb-8 max-w-sm leading-relaxed">
              The safest marketplace for fans to buy and sell tickets. We verify every ticket to ensure your peace of mind.
            </p>
            
            <div className="flex flex-col gap-2">
              <div>
                <span className="text-slate-400 mr-2">Contact us:</span>
                <a href="mailto:general@ticketcricket.com" className="text-emerald-400 font-medium hover:text-emerald-300 transition-colors">
                  general@ticketcricket.com
                </a>
              </div>
              <div className="text-sm text-slate-600">
                Founded by <span className="text-slate-500 hover:text-emerald-400 transition-colors cursor-default">Shan Najam</span>
              </div>
            </div>
          </div>

          {/* Middle Column (Legal) */}
          <div>
            <h4 className="text-slate-500 font-bold mb-8 text-sm tracking-widest">LEGAL</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 group cursor-pointer">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-400 transition-colors"></div>
                <span className="text-slate-400 group-hover:text-white transition-colors">Privacy Policy</span>
              </li>
              <li className="flex items-center gap-3 group cursor-pointer">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-400 transition-colors"></div>
                <span className="text-slate-400 group-hover:text-white transition-colors">Terms and Conditions</span>
              </li>
            </ul>
          </div>

          {/* Right Column (Connect) */}
          <div>
            <h4 className="text-slate-500 font-bold mb-8 text-sm tracking-widest">CONNECT</h4>
            <div className="flex gap-3">
              <a href="#" className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-8 text-center">
          <p className="text-slate-600 text-sm">
            &copy; 2026 TicketCricket. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
