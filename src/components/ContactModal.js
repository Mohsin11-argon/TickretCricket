"use client";
import React from 'react';
import { X } from 'lucide-react';
import { FaWhatsapp, FaFacebookMessenger } from 'react-icons/fa6';

const ContactModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Body */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden p-8 transform transition-all">
        
        {/* Header */}
        <div className="text-center mb-8 relative">
          <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
            Contact Support
          </h3>
          <p className="text-slate-400 text-sm">We typically reply within a few minutes.</p>
          <button
            onClick={onClose}
            className="absolute -top-2 -right-2 p-2 text-slate-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

        {/* Buttons */}
        <div className="space-y-4">
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-4 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-6 rounded-lg text-center transition-all hover:scale-[1.02] shadow-lg shadow-green-900/20"
          >
            <FaWhatsapp size={28} />
            <span>Chat on WhatsApp</span>
          </a>
          
          <a
            href="https://m.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-4 w-full bg-[#0084FF] hover:bg-[#0074e0] text-white font-bold py-4 px-6 rounded-lg text-center transition-all hover:scale-[1.02] shadow-lg shadow-blue-900/20"
          >
            <FaFacebookMessenger size={28} />
            <span>Chat on Messenger</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
