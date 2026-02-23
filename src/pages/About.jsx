import React from 'react';
import { CheckCircle, ShieldCheck, Zap, Heart, UserCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 to-purple-700 pt-20 pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white mb-16">
            <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 font-medium max-w-2xl mx-auto leading-relaxed">
              Building the most trusted marketplace for fans to exchange tickets safely and securely.
            </p>
          </div>

          {/* Founder Card */}
          <div className="max-w-3xl mx-auto mb-20">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 md:p-10 shadow-xl flex flex-col md:flex-row items-center gap-8 text-white relative overflow-hidden group hover:bg-white/15 transition-all duration-300">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all"></div>
              
              <div className="relative shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/30 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80"
                    alt="Mohsin Khan"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 bg-green-500 p-2 rounded-full border-2 border-purple-700 shadow-md">
                   <UserCheck size={16} className="text-white" />
                </div>
              </div>
              
              <div className="text-center md:text-left relative z-10">
                <h3 className="text-2xl font-bold mb-1">Mohsin Khan</h3>
                <p className="text-blue-200 font-medium mb-4 uppercase tracking-wider text-sm">Founder & CEO</p>
                <p className="text-blue-50 leading-relaxed italic">
                  "I started TicketCricket after being scammed trying to buy concert tickets online. I knew there had to be a better, safer way for fans to connect. Our promise is simple: fair prices, verified tickets, and zero headaches."
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mb-10">
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Why Choose TicketCricket?</h2>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-20 -mt-20 relative z-20">
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <BadgeDollarSignIcon className="text-emerald-600" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Fair Value</h3>
            <p className="text-gray-600 leading-relaxed">
              We use real-time market data to ensure you get the best possible price for your tickets. No lowball offers, just honest valuation.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Zap className="text-blue-600" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Same Day Payment</h3>
            <p className="text-gray-600 leading-relaxed">
              Once your tickets are verified, we process your payment immediately. Money in your account the same day, not weeks later.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Heart className="text-purple-600" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">No More Headaches</h3>
            <p className="text-gray-600 leading-relaxed">
              Forget dealing with flaky buyers or last-minute cancellations. We handle everything from listing to transfer.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="text-rose-600" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Scam-Free Zone</h3>
            <p className="text-gray-600 leading-relaxed">
              Our rigorous verification process protects both buyers and sellers. We stand behind every transaction with a 100% guarantee.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Message */}
      <div className="container mx-auto px-4 pb-24 text-center">
         <p className="text-xl md:text-2xl text-gray-700 font-medium max-w-3xl mx-auto leading-relaxed italic">
           "Once you experience our hassle-free service, we're confident you'll keep coming back. We look forward to working with you!"
         </p>
      </div>
    </div>
  );
};

// Helper component for the icon since I didn't import it directly to avoid conflict or need to check what lucide exports specifically for dollar sign badge
const BadgeDollarSignIcon = ({ size, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.78 4.78 4 4 0 0 1-6.74 0 4 4 0 0 1-4.78-4.78 4 4 0 0 1 0-6.74Z" />
    <path d="M12 8v8" />
    <path d="M9.5 10.5c.5-1.5 2.5-1.5 2.5 0s-2 1.5-2 3 2.5 1.5 2.5 3c0 1.5-2 1.5-2.5 0" />
  </svg>
);

export default About;
