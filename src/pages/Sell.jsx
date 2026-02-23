import React, { useState } from 'react';
import { Ticket, Headset, Plus, MessageCircle, ChevronDown, Calendar, MapPin, Armchair, Hash, X, Save } from 'lucide-react';
import useLocalStorage from '../hooks/useLocalStorage';

const Sell = () => {
  const [requestType, setRequestType] = useState('sell'); // 'sell' or 'support'
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  
  const initialFormState = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    paypalAccount: '',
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
    console.log('Form submitted:', { requestType, ...formData });
    alert('Request submitted! We will contact you shortly.');
    // Clear form data from local storage after successful submit
    setFormData(initialFormState);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8 font-sans relative">
      {/* Ticket Details Modal */}
      {isTicketModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsTicketModalOpen(false)}></div>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-200">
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
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Event Name</label>
                  <input
                    type="text"
                    name="eventName"
                    value={ticketModalData.eventName}
                    onChange={handleTicketChange}
                    placeholder="e.g., ICC Champions Trophy 2025"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                {/* Event Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
                    <Calendar size={14} className="text-blue-600" /> Event Date
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={ticketModalData.eventDate}
                    onChange={handleTicketChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                {/* Venue */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
                    <MapPin size={14} className="text-blue-600" /> Venue/Stadium
                  </label>
                  <input
                    type="text"
                    name="venue"
                    value={ticketModalData.venue}
                    onChange={handleTicketChange}
                    placeholder="e.g., Gaddafi Stadium"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                {/* Section */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
                    <Armchair size={14} className="text-blue-600" /> Section
                  </label>
                  <input
                    type="text"
                    name="section"
                    value={ticketModalData.section}
                    onChange={handleTicketChange}
                    placeholder="e.g., A"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                {/* Row */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
                    <Hash size={14} className="text-blue-600" /> Row
                  </label>
                  <input
                    type="text"
                    name="row"
                    value={ticketModalData.row}
                    onChange={handleTicketChange}
                    placeholder="e.g., 12"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                {/* Seat Number */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
                    <Armchair size={14} className="text-blue-600" /> Seat Number(s)
                  </label>
                  <input
                    type="text"
                    name="seatNumber"
                    value={ticketModalData.seatNumber}
                    onChange={handleTicketChange}
                    placeholder="e.g., 14-16"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1 flex items-center gap-1">
                    <Hash size={14} className="text-blue-600" /> Quantity
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={ticketModalData.quantity}
                    onChange={handleTicketChange}
                    placeholder="e.g., 2"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-100">
              <button
                onClick={() => setIsTicketModalOpen(false)}
                className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors"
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
      <div className="max-w-6xl mx-auto">
        
        {/* Main Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-blue-900 mb-3">
            How Can We Help You?
          </h1>
          <p className="text-gray-500 font-medium">
            Select the type of request below and fill out the form. Our team will get back to you as soon as possible.
          </p>
        </div>

        {/* Main Card Container */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 relative">
          
          <div className="p-8 pb-8">
             {/* Request Type Selector */}
            <div className="mb-8 relative z-50">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Select request type:
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full pl-4 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-900 shadow-sm flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    {requestType === 'sell' ? (
                      <>
                        <div className="bg-blue-100 p-1.5 rounded text-blue-600">
                          <Ticket className="h-5 w-5" />
                        </div>
                        <span className="font-medium">Sell Us Tickets</span>
                      </>
                    ) : (
                      <>
                        <div className="bg-emerald-100 p-1.5 rounded text-emerald-600">
                          <Headset className="h-5 w-5" />
                        </div>
                        <span className="font-medium">Sales Support</span>
                      </>
                    )}
                  </div>
                  <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <button
                      type="button"
                      onClick={() => {
                        setRequestType('sell');
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors ${requestType === 'sell' ? 'bg-blue-50/50' : ''}`}
                    >
                      <div className="bg-blue-100 p-1.5 rounded text-blue-600">
                        <Ticket className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">Sell Us Tickets</div>
                        <div className="text-xs text-gray-500">I have tickets I want to sell</div>
                      </div>
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setRequestType('support');
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors ${requestType === 'support' ? 'bg-emerald-50/50' : ''}`}
                    >
                      <div className="bg-emerald-100 p-1.5 rounded text-emerald-600">
                        <Headset className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">Sales Support</div>
                        <div className="text-xs text-gray-500">I need help with a purchase</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky 'Need Help' Banner */}
            <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
              <div className="flex items-center gap-3">
                 <div>
                    <h3 className="font-bold text-gray-900 text-sm">Need Immediate Help?</h3>
                    <p className="text-gray-600 text-sm">Chat directly with our support team...</p>
                 </div>
              </div>
              <button className="whitespace-nowrap bg-[#059669] text-white hover:bg-emerald-700 font-semibold py-2 px-6 rounded shadow-sm text-sm transition-colors ml-auto">
                Message Us
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {requestType === 'sell' ? (
              /* ==================== BLUE FORM (SELL) ==================== */
              <div>
                {/* Header */}
                <div className="bg-[#1d4ed8] py-4 px-8 flex items-center gap-3 w-full">
                  <Ticket className="h-6 w-6 text-white" />
                  <h2 className="text-xl font-bold text-white">Sell Your Tickets</h2>
                </div>

                <div className="p-8 pt-6 space-y-6">
                  {/* Info Box */}
                  <div className="bg-blue-50 text-blue-800 px-4 py-3 rounded border border-blue-100 text-sm font-medium">
                    Sell Your Tickets - Let us know which event tickets you want to sell...
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                        required
                      />
                    </div>
                    {/* Last Name */}
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                        required
                      />
                    </div>
                  
                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                        required
                      />
                    </div>
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                      />
                    </div>
                  </div>

                  {/* PayPal */}
                  <div>
                    <label htmlFor="paypalAccount" className="block text-sm font-semibold text-gray-700 mb-1">
                      PayPal Account <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="email"
                      id="paypalAccount"
                      name="paypalAccount"
                      value={formData.paypalAccount}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                      placeholder="email@example.com"
                    />
                  </div>

                  {/* Add Ticket Details Button */}
                  <div>
                    {!formData.eventName ? (
                      <button
                        type="button"
                        onClick={openTicketModal}
                        className="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded shadow transition-colors"
                      >
                        <Plus className="h-5 w-5 mr-2" />
                        Add Ticket Details
                      </button>
                    ) : (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between group cursor-pointer hover:border-blue-300 transition-all" onClick={openTicketModal}>
                        <div className="flex items-center gap-4">
                           <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                              <Ticket size={24} />
                           </div>
                           <div>
                              <h4 className="font-bold text-gray-900">{formData.eventName}</h4>
                              <p className="text-sm text-gray-500">
                                {formData.quantity} Tickets • {formData.section ? `Sec ${formData.section}, ` : ''} {formData.row ? `Row ${formData.row}` : ''}
                              </p>
                           </div>
                        </div>
                        <button type="button" className="text-blue-600 font-medium text-sm hover:underline">Edit</button>
                      </div>
                    )}
                  </div>

                  {/* Additional Details */}
                  <div>
                    <label htmlFor="additionalDetails" className="block text-sm font-semibold text-gray-700 mb-1">
                      Additional Details
                    </label>
                    <textarea
                      id="additionalDetails"
                      name="additionalDetails"
                      value={formData.additionalDetails}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#94a3b8] hover:bg-slate-500 text-white font-bold py-4 px-6 rounded text-lg transition-colors shadow-sm"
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
                <div className="bg-[#059669] py-4 px-8 flex items-center gap-3 w-full">
                  <Headset className="h-6 w-6 text-white" />
                  <h2 className="text-xl font-bold text-white">Sales Support</h2>
                </div>

                <div className="p-8 pt-6 space-y-6">
                  {/* Info Box */}
                  <div className="bg-emerald-50 text-emerald-800 px-4 py-3 rounded border border-emerald-100 text-sm font-medium">
                    Having issues with a ticket purchase? Let us know...
                  </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm"
                        required
                      />
                    </div>
                    {/* Last Name */}
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm"
                        required
                      />
                    </div>
                  
                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm"
                        required
                      />
                    </div>
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm"
                      />
                    </div>
                  </div>

                   {/* Additional Details / Message */}
                  <div>
                    <label htmlFor="supportMessage" className="block text-sm font-semibold text-gray-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="supportMessage"
                      name="supportMessage"
                      value={formData.supportMessage}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-2 rounded border border-gray-300 focus:ring-emerald-500 focus:border-emerald-500 shadow-sm"
                      placeholder="Describe your issue..."
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#94a3b8] hover:bg-slate-500 text-white font-bold py-4 px-6 rounded text-lg transition-colors shadow-sm"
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
  );
};

export default Sell;
