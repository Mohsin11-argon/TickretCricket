"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Ticket, 
  ListFilter, 
  DollarSign, 
  CheckCircle2,
  Inbox,
  RefreshCw,
  Check,
  X
} from 'lucide-react';
import ProtectedRoute from '../../components/ProtectedRoute';

// Deal Status Tracker Component
const DealStatusTracker = ({ status, onAccept, onDecline }) => {
  const steps = [
    { id: 'received', label: 'Request Received' },
    { id: 'offer_sent', label: 'Offer Sent' },
    { id: 'transferred', label: 'Tickets Transferred' },
    { id: 'payment_disbursed', label: 'Payment Disbursed' }
  ];

  // Map deal status to step index
  const getStepIndex = (status) => {
    switch (status) {
      case 'received': return 0;
      case 'offer_sent': return 1;
      case 'transferred': return 2;
      case 'payment_disbursed': 
      case 'completed': 
      case 'success': return 3;
      default: return 0; // Default to first step
    }
  };

  const currentStepIndex = getStepIndex(status);

  return (
    <div className="w-full">
      {/* Desktop Horizontal Stepper */}
      <div className="hidden md:flex items-center justify-between w-full relative">
        {/* Connecting Line */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-200 dark:bg-slate-700 -z-10"></div>
        <div 
            className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-emerald-500 transition-all duration-500 ease-in-out -z-10"
            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
        ></div>

        {steps.map((step, index) => {
          const isCompleted = index <= currentStepIndex;
          const isCurrent = index === currentStepIndex;

          return (
            <div key={step.id} className="flex flex-col items-center gap-2 relative bg-white dark:bg-slate-800 px-2">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${isCompleted 
                    ? 'bg-emerald-500 border-emerald-500 text-white' 
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-300'
                  }
                  ${isCurrent ? 'ring-4 ring-emerald-500/20 animate-pulse' : ''}
                `}
              >
                {isCompleted ? <Check size={16} strokeWidth={3} /> : <span className="text-xs font-bold">{index + 1}</span>}
              </div>
              <span className={`text-xs font-medium text-center max-w-[100px] ${isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile Vertical Stepper */}
      <div className="md:hidden flex flex-col gap-6 pl-4 border-l-2 border-slate-200 dark:border-slate-700 ml-3 py-2">
        {steps.map((step, index) => {
           const isCompleted = index <= currentStepIndex;
           const isCurrent = index === currentStepIndex;
           
           return (
             <div key={step.id} className="relative flex items-center gap-4">
                <div 
                    className={`absolute -left-[21px] w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300
                    ${isCompleted 
                        ? 'bg-emerald-500 border-emerald-500 text-white' 
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-300'
                    }
                    ${isCurrent ? 'ring-4 ring-emerald-500/20 animate-pulse' : ''}
                    `}
                >
                    {isCompleted ? <Check size={14} strokeWidth={3} /> : <span className="text-xs font-bold">{index + 1}</span>}
                </div>
                <span className={`text-sm font-medium ${isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                    {step.label}
                </span>
             </div>
           )
        })}
      </div>

      {/* Action Buttons for Offer Sent */}
      {status === 'offer_sent' && (
        <div className="mt-6 flex flex-wrap gap-3 justify-end border-t border-slate-100 dark:border-slate-700/50 pt-4">
            <button 
                onClick={onDecline}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors dark:bg-red-900/20 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/40"
            >
                <X size={16} />
                Decline
            </button>
            <button 
                onClick={onAccept}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm shadow-emerald-200 dark:shadow-none transition-all"
            >
                <Check size={16} />
                Accept Offer
            </button>
        </div>
      )}
    </div>
  );
};


export default function MyDeals() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ongoing');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadDeals = () => {
    try {
        const storedDeals = JSON.parse(localStorage.getItem('ticketRequests') || '[]');
        // For demo purposes, let's ensure some deals have different statuses if they don't have one
        const enhancedDeals = storedDeals.map(d => ({
            ...d,
            status: d.status || 'received' // Default to 'received'
        }));
        setDeals(enhancedDeals);
    } catch (error) {
        console.error("Error loading deals", error);
        setDeals([]);
    } finally {
        setLoading(false);
        setIsRefreshing(false);
    }
  };

  // Load deals from localStorage
  useEffect(() => {
    loadDeals();
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate a small delay for better UX
    setTimeout(() => {
        loadDeals();
    }, 500);
  };

  const handleAcceptOffer = (dealId) => {
      // Logic to update deal status to 'transferred' (demo)
      const updatedDeals = deals.map(d => 
          d.id === dealId ? { ...d, status: 'transferred' } : d
      );
      setDeals(updatedDeals);
      localStorage.setItem('ticketRequests', JSON.stringify(updatedDeals));
  };

  const handleDeclineOffer = (dealId) => {
       // Logic to update deal status to 'cancelled' (demo)
       const updatedDeals = deals.map(d => 
        d.id === dealId ? { ...d, status: 'cancelled' } : d
    );
    setDeals(updatedDeals);
    localStorage.setItem('ticketRequests', JSON.stringify(updatedDeals));
  };

  // Calculate Stats
  const totalDeals = deals.length;
  const activeDealsCount = deals.filter(d => d.status !== 'completed' && d.status !== 'cancelled').length;
  const completedDealsCount = deals.filter(d => d.status === 'completed' || d.status === 'success' || d.status === 'payment_disbursed').length;
  const totalValue = deals.reduce((acc, deal) => acc + (Number(deal.price) || Number(deal.offerPrice) || 0), 0);

  // Filter deals based on active tab
  const filteredDeals = deals.filter(deal => {
    const isCompleted = deal.status === 'completed' || deal.status === 'cancelled' || deal.status === 'success' || deal.status === 'payment_disbursed';
    return activeTab === 'ongoing' ? !isCompleted : isCompleted;
  });

  if (loading) {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        </div>
    );
  }

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 py-12">
        
        {/* Header */}
        <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">My Deals</h1>
                <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-1">Manage your ticket sales and offers</p>
            </div>
            
            {/* Live Status Control Bar */}
            <div className="self-start md:self-auto flex items-center gap-3 sm:gap-4 bg-white dark:bg-slate-800 px-3 sm:px-4 py-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                <span className="text-xs text-slate-400 dark:text-slate-500 hidden sm:inline-block">Auto-refresh every 1 min</span>
                <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
                
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Live</span>
                </div>
                
                <div className="h-4 w-px bg-slate-200 dark:bg-slate-700"></div>
                
                <button
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors disabled:opacity-50"
                >
                    <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
                    <span>Refresh</span>
                </button>
            </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Total Deals */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col gap-4 border border-slate-200 dark:border-slate-700 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Ticket size={80} className="text-emerald-600 dark:text-emerald-400 transform rotate-12" />
                </div>
                <div className="flex items-center gap-4">
                     <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl dark:bg-emerald-900/20 dark:text-emerald-400 shadow-sm shadow-emerald-100 dark:shadow-none">
                        <Ticket size={24} />
                    </div>
                    <div>
                        <span className="text-sm text-slate-500 dark:text-slate-400 font-medium block">Total Deals</span>
                        <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{totalDeals}</h3>
                    </div>
                </div>
            </div>

            {/* Active Deals */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col gap-4 border border-slate-200 dark:border-slate-700 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <ListFilter size={80} className="text-blue-600 dark:text-blue-400 transform rotate-12" />
                </div>
                 <div className="flex items-center gap-4">
                     <div className="p-3 bg-blue-50 text-blue-600 rounded-xl dark:bg-blue-900/20 dark:text-blue-400 shadow-sm shadow-blue-100 dark:shadow-none">
                        <ListFilter size={24} />
                    </div>
                    <div>
                        <span className="text-sm text-slate-500 dark:text-slate-400 font-medium block">Active Deals</span>
                        <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{activeDealsCount}</h3>
                    </div>
                </div>
            </div>

            {/* Total Value */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col gap-4 border border-slate-200 dark:border-slate-700 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <DollarSign size={80} className="text-emerald-600 dark:text-emerald-400 transform rotate-12" />
                </div>
                 <div className="flex items-center gap-4">
                     <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl dark:bg-emerald-900/20 dark:text-emerald-400 shadow-sm shadow-emerald-100 dark:shadow-none">
                        <DollarSign size={24} />
                    </div>
                    <div>
                        <span className="text-sm text-slate-500 dark:text-slate-400 font-medium block">Total Value</span>
                        <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">${totalValue}</h3>
                    </div>
                </div>
            </div>

            {/* Completed */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col gap-4 border border-slate-200 dark:border-slate-700 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <CheckCircle2 size={80} className="text-emerald-600 dark:text-emerald-400 transform rotate-12" />
                </div>
                 <div className="flex items-center gap-4">
                     <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl dark:bg-emerald-900/20 dark:text-emerald-400 shadow-sm shadow-emerald-100 dark:shadow-none">
                        <CheckCircle2 size={24} />
                    </div>
                    <div>
                        <span className="text-sm text-slate-500 dark:text-slate-400 font-medium block">Completed</span>
                        <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{completedDealsCount}</h3>
                    </div>
                </div>
            </div>
        </div>

        {/* Tab Navigation & Filters */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-0">
            <div className="flex items-center gap-8">
                <button
                    onClick={() => setActiveTab('ongoing')}
                    className={`pb-4 text-sm font-semibold transition-all relative ${
                        activeTab === 'ongoing'
                        ? 'text-emerald-600 dark:text-emerald-400 after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-emerald-500 after:rounded-t-full'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                >
                    Ongoing
                </button>
                <button
                    onClick={() => setActiveTab('past')}
                    className={`pb-4 text-sm font-semibold transition-all relative ${
                        activeTab === 'past'
                        ? 'text-emerald-600 dark:text-emerald-400 after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-emerald-500 after:rounded-t-full'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                >
                    Past Deals
                </button>
            </div>

            {/* Search/Filter Stub - Can be functional later */}
            <div className="pb-2 hidden sm:flex items-center gap-3">
                 <div className="relative">
                    <input 
                        type="text" 
                        placeholder="Search deals..." 
                        className="pl-9 pr-4 py-1.5 text-sm bg-slate-100 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-emerald-500/50 text-slate-900 dark:text-white w-48 transition-all hover:bg-slate-200 dark:hover:bg-slate-700"
                    />
                    <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>
        </div>

        {/* Deals List */}
        <div className="space-y-6">
            {filteredDeals.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm min-h-[400px] border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-center p-12">
                    <div className="bg-emerald-50 dark:bg-slate-700/30 p-8 rounded-full mb-6 ring-8 ring-emerald-50/50 dark:ring-slate-700/20">
                         {/* Enhanced Empty State SVG */}
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500/60 dark:text-emerald-400/60">
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="M7 15h0" />
                            <path d="M2 9.5h20" />
                            <path d="M7 4v16" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                        {activeTab === 'ongoing' ? 'No ongoing deals found' : 'No past deals history'}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-md mb-8 leading-relaxed">
                        {activeTab === 'ongoing'
                            ? "Your active ticket sale requests will appear here once submitted."
                            : "Your completed and cancelled deals will show up here. Start selling to build your history!"}
                    </p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {filteredDeals.map((deal, index) => (
                        <div key={deal.id || index} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 transition-all hover:shadow-md">
                            {/* Deal Header */}
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{deal.eventName || 'Support Request'}</h3>
                                    <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                                        <span>{deal.venue}</span>
                                        <span>•</span>
                                        <span>{deal.submittedAt ? new Date(deal.submittedAt).toLocaleDateString() : 'Date N/A'}</span>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-4">
                                     <div className="text-right">
                                        <div className="text-sm text-slate-500 dark:text-slate-400">Quantity</div>
                                        <div className="font-semibold text-slate-900 dark:text-white">{deal.quantity}</div>
                                     </div>
                                     <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 hidden md:block"></div>
                                     <div className="text-right">
                                        <div className="text-sm text-slate-500 dark:text-slate-400">Price</div>
                                        <div className="font-bold text-emerald-600 dark:text-emerald-400 text-lg">
                                            {deal.price || deal.offerPrice ? `$${deal.price || deal.offerPrice}` : 'Pending'}
                                        </div>
                                     </div>
                                </div>
                            </div>

                            {/* Status Tracker */}
                            <DealStatusTracker 
                                status={deal.status} 
                                onAccept={() => handleAcceptOffer(deal.id)}
                                onDecline={() => handleDeclineOffer(deal.id)}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>

      </div>
    </div>
    </ProtectedRoute>
  );
}
