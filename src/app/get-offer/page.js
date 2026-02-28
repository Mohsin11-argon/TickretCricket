'use client';

import React, { useState } from 'react';
import { Ticket, Headset, Plus, MessageCircle, ChevronDown, Calendar, MapPin, Armchair, Hash, X, Save, CreditCard, DollarSign, Smartphone } from 'lucide-react';
import useLocalStorage from '../../hooks/useLocalStorage';
import ProtectedRoute from '../../components/ProtectedRoute';

const Sell = () => {
  const [requestType, setRequestType] = useState('sell'); // 'sell' or 'support'
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('paypal'); // 'paypal', 'zelle', 'venmo'

  const initialFormState = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    paymentHandle: '', // consolidated field for paypal/zelle/venmo handle
    additionalDetails: '',
    supportMessage: '', // Added for support form
    // Ticket Details
    eventName: '',
    eventDate: '',
    venue: '',
    section: '',
    row: '',
    seatNumber: '',
    quantity: ''
  };

  const [formData, setFormData] = useLocalStorage('ticketCricket_sellForm', initialFormState);

  // Temporary state for the modal inputs before saving
  const [ticketModalData, setTicketModalData] = useState({
    eventName: '',
    eventDate: '',
    venue: '',
    section: '',
    row: '',
    seatNumber: '',
    quantity: ''
  });

  // Initialize modal data from stored formData when opening
  const openTicketModal = () => {
    setTicketModalData({
      eventName: formData.eventName || '',
      eventDate: formData.eventDate || '',
      venue: formData.venue || '',
      section: formData.section || '',
      row: formData.row || '',
      seatNumber: formData.seatNumber || '',
      quantity: formData.quantity || ''
    });
    setIsTicketModalOpen(true);
  };

  const handleTicketChange = (e) => {
    const { name, value } = e.target;
    setTicketModalData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveTicketDetails = () => {
    setFormData((prev) => ({
      ...prev,
      ...ticketModalData
    }));
    setIsTicketModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', { requestType, paymentMethod, ...formData });
    alert('Request submitted! We will contact you shortly.');
    // Clear form data from local storage after successful submit
    setFormData(initialFormState);
  };

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8 font-sans relative dark:bg-slate-900 transition-colors duration-300">
      {/* Ticket Details Modal */}
      {isTicketModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsTicketModalOpen(false)}></div>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-200 dark:bg-slate-800 transition-colors duration-300">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex justify-between items-center text-white">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Ticket size={20} />
                Enter Ticket Details
              </h3>
              <button onClick={() => setIsTicketModalOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Event Name - Full Width */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">Event Name</label>
                  <input
                    type="text"
                    name="eventName"
                    value={ticketModalData.eventName}
                    onChange={handleTicketChange}
                    placeholder="e.g., ICC Champions Trophy 2025"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400"
                  />
                </div>

                {/* Event Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1 dark:text-gray-300">
                    <Calendar size={14} className="text-blue-600 dark:text-blue-400" /> Event Date
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={ticketModalData.eventDate}
                    onChange={handleTicketChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                  />
                </div>

                {/* Venue */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1 dark:text-gray-300">
                    <MapPin size={14} className="text-blue-600 dark:text-blue-400" /> Venue/Stadium
                  </label>
                  <input
                    type="text"
                    name="venue"
                    value={ticketModalData.venue}
                    onChange={handleTicketChange}
                    placeholder="e.g., Gaddafi Stadium"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400"
                  />
                </div>

                {/* Section */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1 dark:text-gray-300">
                    <Armchair size={14} className="text-blue-600 dark:text-blue-400" /> Section
                  </label>
                  <input
                    type="text"
                    name="section"
                    value={ticketModalData.section}
                    onChange={handleTicketChange}
                    placeholder="e.g., A"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400"
                  />
                </div>

                {/* Row */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1 dark:text-gray-300">
                    <Hash size={14} className="text-blue-600 dark:text-blue-400" /> Row
                  </label>
                  <input
                    type="text"
                    name="row"
                    value={ticketModalData.row}
                    onChange={handleTicketChange}
                    placeholder="e.g., 12"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400"
                  />
                </div>

                {/* Seat Number */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1 dark:text-gray-300">
                    <Armchair size={14} className="text-blue-600 dark:text-blue-400" /> Seat Number(s)
                  </label>
                  <input
                    type="text"
                    name="seatNumber"
                    value={ticketModalData.seatNumber}
                    onChange={handleTicketChange}
                    placeholder="e.g., 14-16"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400"
                  />
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1 dark:text-gray-300">
                    <Hash size={14} className="text-blue-600 dark:text-blue-400" /> Quantity
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={ticketModalData.quantity}
                    onChange={handleTicketChange}
                    placeholder="e.g., 2"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400"
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-100 dark:bg-slate-700/50 dark:border-slate-600">
              <button
                onClick={() => setIsTicketModalOpen(false)}
                className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={saveTicketDetails}
                className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-md transition-all flex items-center gap-2"
              >
                <Save size={18} />
                Save Details
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Main Container - Centered and constrained width */}
      <div className="max-w-4xl mx-auto">
        
        {/* Main Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-blue-900 mb-3 dark:text-blue-400 transition-colors duration-300">
            How Can We Help You?
          </h1>
          <p className="text-gray-500 font-medium dark:text-gray-400 transition-colors duration-300">
            Select the type of request below and fill out the form. Our team will get back to you as soon as possible.
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 relative dark:bg-slate-800 dark:border-slate-700 transition-colors duration-300">
          
          <div className="p-8 pb-8">
             {/* Request Type Selector */}
            <div className="relative z-50">
              <label className="block text-sm font-bold text-gray-700 mb-2 dark:text-gray-300">
                Select request type:
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full pl-4 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white text-gray-900 shadow-sm flex items-center justify-between text-left dark:bg-slate-700 dark:border-slate-600 dark:text-white transition-colors duration-300"
                >
                  <div className="flex items-center gap-3">
                    {requestType === 'sell' ? (
                      <>
                        <div className="bg-emerald-100 p-1.5 rounded text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                          <Ticket className="h-5 w-5" />
                        </div>
                        <span className="font-medium">Sell Us Tickets</span>
                      </>
                    ) : (
                      <>
                        <div className="bg-emerald-100 p-1.5 rounded text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                          <Headset className="h-5 w-5" />
                        </div>
                        <span className="font-medium">Sales Support</span>
                      </>
                    )}
                  </div>
                  <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-100 dark:bg-slate-700 dark:border-slate-600">
                    <button
                      type="button"
                      onClick={() => {
                        setRequestType('sell');
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors ${requestType === 'sell' ? 'bg-emerald-50/50 dark:bg-emerald-900/20' : 'dark:hover:bg-slate-600'}`}
                    >
                      <div className="bg-emerald-100 p-1.5 rounded text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                        <Ticket className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900 dark:text-white">Sell Us Tickets</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">I have tickets I want to sell</div>
                      </div>
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setRequestType('support');
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors ${requestType === 'support' ? 'bg-emerald-50/50 dark:bg-emerald-900/20' : 'dark:hover:bg-slate-600'}`}
                    >
                      <div className="bg-emerald-100 p-1.5 rounded text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                        <Headset className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900 dark:text-white">Sales Support</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">I need help with a purchase</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
          {requestType === 'sell' ? (
            /* ==================== EMERALD FORM (SELL) ==================== */
            <div>
              {/* Header */}
              <div className="bg-[#10b981] py-4 px-8 flex items-center gap-3 w-full dark:bg-emerald-600">
                <Ticket className="h-6 w-6 text-white" />
                <h2 className="text-xl font-bold text-white">Sell Your Tickets</h2>
              </div>

              <div className="p-8 pt-6 space-y-8">
                {/* Info Box */}
                <div className="bg-emerald-50 text-emerald-800 px-4 py-3 rounded border border-emerald-100 text-sm font-medium dark:bg-emerald-900/30 dark:border-emerald-800 dark:text-emerald-200">
                  Sell Your Tickets - Let us know which event tickets you want to sell...
                </div>

                <div className="space-y-6">
                  {/* Name Group */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                        required
                      />
                    </div>
                    {/* Last Name */}
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  {/* Contact Group */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                        required
                      />
                    </div>
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Ticket Details - Dropzone Style */}
                <div className="border-t border-gray-100 pt-4 dark:border-slate-700">
                   <label className="block text-sm font-bold text-gray-700 mb-3 dark:text-gray-300">
                      Ticket Information
                   </label>
                   {!formData.eventName ? (
                    <button
                      type="button"
                      onClick={openTicketModal}
                      className="w-full group relative overflow-hidden bg-emerald-50/50 border-2 border-dashed border-emerald-300 text-emerald-600 hover:border-emerald-500 hover:bg-emerald-50 transition-all duration-300 rounded-xl py-8 flex flex-col items-center justify-center gap-3 dark:bg-emerald-900/10 dark:border-emerald-700 dark:hover:bg-emerald-900/20"
                    >
                       <div className="bg-emerald-100 p-4 rounded-full group-hover:scale-110 transition-transform duration-300 dark:bg-emerald-800">
                         <Plus className="h-8 w-8 text-emerald-600 dark:text-emerald-300" />
                       </div>
                       <div className="text-center">
                         <span className="block text-lg font-bold text-gray-800 dark:text-gray-200">Add Ticket Details</span>
                         <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Click to enter event, seat, and pricing info</span>
                       </div>
                    </button>
                  ) : (
                    <div className="bg-white border-2 border-emerald-500 rounded-xl p-6 flex items-center justify-between shadow-sm relative overflow-hidden dark:bg-slate-800 dark:border-emerald-600">
                       <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
                       <div className="flex items-start gap-4">
                          <div className="bg-emerald-100 p-3 rounded-lg text-emerald-600 dark:bg-emerald-900 dark:text-emerald-300 mt-1">
                             <Ticket size={24} />
                          </div>
                          <div>
                             <h4 className="font-bold text-lg text-gray-900 dark:text-white">{formData.eventName}</h4>
                             <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-600 dark:text-gray-400">
                               <span className="flex items-center gap-1"><Hash size={12} /> Qty: {formData.quantity}</span>
                               {formData.venue && <span className="flex items-center gap-1"><MapPin size={12} /> {formData.venue}</span>}
                               {formData.eventDate && <span className="flex items-center gap-1"><Calendar size={12} /> {formData.eventDate}</span>}
                             </div>
                             <div className="mt-2 text-xs font-mono bg-gray-100 inline-block px-2 py-1 rounded dark:bg-slate-700 dark:text-gray-300">
                               {formData.section ? `Sec ${formData.section}` : ''} 
                               {formData.row ? ` • Row ${formData.row}` : ''} 
                               {formData.seatNumber ? ` • Seat ${formData.seatNumber}` : ''}
                             </div>
                          </div>
                       </div>
                       <div className="flex flex-col gap-2">
                          <button type="button" onClick={openTicketModal} className="px-4 py-2 bg-emerald-50 text-emerald-700 text-sm font-bold rounded-lg hover:bg-emerald-100 transition-colors dark:bg-emerald-900/30 dark:text-emerald-300 dark:hover:bg-emerald-900/50">Edit</button>
                       </div>
                    </div>
                  )}
                </div>

                {/* Payment Method Section */}
                <div className="border-t border-gray-100 pt-4 dark:border-slate-700">
                  <label className="block text-sm font-bold text-gray-700 mb-3 dark:text-gray-300">
                      Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('paypal')}
                      className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${paymentMethod === 'paypal' ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300' : 'border-gray-200 hover:border-emerald-300 text-gray-600 dark:border-slate-600 dark:text-gray-400'}`}
                    >
                      <CreditCard className="mb-2" size={24} />
                      <span className="text-sm font-bold">PayPal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('zelle')}
                      className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${paymentMethod === 'zelle' ? 'border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300' : 'border-gray-200 hover:border-purple-300 text-gray-600 dark:border-slate-600 dark:text-gray-400'}`}
                    >
                      <DollarSign className="mb-2" size={24} />
                      <span className="text-sm font-bold">Zelle</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('venmo')}
                      className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${paymentMethod === 'venmo' ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300' : 'border-gray-200 hover:border-blue-300 text-gray-600 dark:border-slate-600 dark:text-gray-400'}`}
                    >
                      <Smartphone className="mb-2" size={24} />
                      <span className="text-sm font-bold">Venmo</span>
                    </button>
                  </div>
                  
                  {/* Dynamic Payment Input */}
                  <div>
                    <label htmlFor="paymentHandle" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                      {paymentMethod === 'paypal' ? 'PayPal Email' : paymentMethod === 'zelle' ? 'Zelle Phone/Email' : 'Venmo Handle'}
                    </label>
                    <input
                      type={paymentMethod === 'paypal' ? 'email' : 'text'}
                      id="paymentHandle"
                      name="paymentHandle"
                      value={formData.paymentHandle}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-gray-400"
                      placeholder={paymentMethod === 'paypal' ? 'email@example.com' : paymentMethod === 'zelle' ? 'Phone number or email' : '@username'}
                      required
                    />
                  </div>
                </div>

                {/* Additional Details */}
                <div>
                  <label htmlFor="additionalDetails" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                    Additional Details
                  </label>
                  <textarea
                    id="additionalDetails"
                    name="additionalDetails"
                    value={formData.additionalDetails}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-[0.99]"
                  >
                    Submit Ticket Sale Request
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ==================== GREEN FORM (SUPPORT) ==================== */
            <div>
              {/* Header */}
              <div className="bg-[#10b981] py-4 px-8 flex items-center gap-3 w-full dark:bg-emerald-700">
                <Headset className="h-6 w-6 text-white" />
                <h2 className="text-xl font-bold text-white">Sales Support</h2>
              </div>

              <div className="p-8 pt-6 space-y-6">
                {/* Info Box */}
                <div className="bg-emerald-50 text-emerald-800 px-4 py-3 rounded border border-emerald-100 text-sm font-medium dark:bg-emerald-900/30 dark:border-emerald-800 dark:text-emerald-200">
                  Having issues with a ticket purchase? Let us know...
                </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      required
                    />
                  </div>
                  {/* Last Name */}
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      required
                    />
                  </div>
                
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      required
                    />
                  </div>
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                  </div>
                </div>

                 {/* Additional Details / Message */}
                <div>
                  <label htmlFor="supportMessage" className="block text-sm font-semibold text-gray-700 mb-1 dark:text-gray-300">
                    Message
                  </label>
                  <textarea
                    id="supportMessage"
                    name="supportMessage"
                    value={formData.supportMessage}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    placeholder="Describe your issue..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#10b981] hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all shadow-md hover:shadow-lg dark:bg-emerald-600 dark:hover:bg-emerald-500 transform hover:-translate-y-0.5"
                  >
                    Submit Support Request
                  </button>
                </div>
              </div>
            </div>
          )}
        </form>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
};

export default Sell;
