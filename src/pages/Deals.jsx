import React, { useState } from 'react';
import { 
  RotateCcw, 
  LayoutList, 
  Activity, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  CheckCheck
} from 'lucide-react';

const Deals = () => {
  const [activeTab, setActiveTab] = useState('ongoing');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate data reload
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="container mx-auto px-4 pt-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">My Deals</h1>
            <p className="text-gray-500 text-sm">Track your ticket sales and purchase requests</p>
          </div>
          
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-gray-700 font-semibold">Live</span>
              </span>
              <span className="text-gray-300">|</span>
              <span>Auto-refresh every 1 min</span>
            </div>
            
            <button 
              onClick={handleRefresh}
              className={`p-1.5 hover:bg-gray-100 rounded-full text-gray-400 hover:text-indigo-600 transition-all ${isRefreshing ? 'animate-spin text-indigo-600' : ''}`}
              title="Refresh Deals"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        {/* Statistics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Card 1: Total Deals */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-32 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start w-full">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Total Deals</p>
                <h3 className="text-3xl font-bold text-gray-900">0</h3>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 shrink-0">
                <LayoutList size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-auto">All time deals</p>
          </div>

          {/* Card 2: Active Deals */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-32 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start w-full">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Active Deals</p>
                <h3 className="text-3xl font-bold text-blue-600">0</h3>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 shrink-0">
                <Activity size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-auto">Currently in progress</p>
          </div>

          {/* Card 3: Total Value */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-32 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start w-full">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Total Value</p>
                <h3 className="text-3xl font-bold text-emerald-600">$0.00</h3>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 shrink-0">
                <DollarSign size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-auto">Combined deal value</p>
          </div>

          {/* Card 4: Completed */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-32 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start w-full">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-1">Completed</p>
                <h3 className="text-3xl font-bold text-emerald-600">0</h3>
              </div>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 shrink-0">
                <CheckCircle2 size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-auto">Successfully closed</p>
          </div>
        </div>

        {/* Deals Content Area */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden min-h-[500px] flex flex-col">
          <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-gray-900">Your Deals</h2>
            
            {/* Tabs System - Pill Shaped */}
            <div className="bg-gray-100 p-1 rounded-full inline-flex relative">
              <button 
                onClick={() => setActiveTab('ongoing')}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeTab === 'ongoing' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700 bg-transparent'}`}
              >
                <Clock size={16} />
                Ongoing Deals (0)
              </button>
              <button 
                onClick={() => setActiveTab('past')}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeTab === 'past' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700 bg-transparent'}`}
              >
                <CheckCheck size={16} />
                Past Deals (0)
              </button>
            </div>
          </div>

          {/* Empty State */}
          <div className="flex-grow flex flex-col items-center justify-center p-8 text-center">
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-300 mb-6">
              <Clock size={48} strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {activeTab === 'ongoing' ? 'No ongoing deals' : 'No past deals'}
            </h3>
            <p className="text-gray-500 text-sm max-w-xs mx-auto">
              {activeTab === 'ongoing' 
                ? "You don't have any active deals at the moment." 
                : "You haven't completed any deals yet."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deals;
