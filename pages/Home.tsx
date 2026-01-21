
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-pool.jpg" 
            alt="Safety fenced swimming pool" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-block bg-blue-600 px-3 py-1 rounded-md text-sm font-semibold tracking-wider uppercase">
                Registered Inspector
              </span>
              <span className="inline-block bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 px-3 py-1 rounded-md text-sm font-semibold tracking-wider uppercase flex items-center shadow-lg">
                <i className="fas fa-rainbow mr-2"></i> LGBTQ+ Friendly
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Expert Pool Fence Inspections for {BUSINESS_INFO.price}
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Fast, reliable safety inspections and compliance certificates across {BUSINESS_INFO.serviceAreas.join(', ')}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/quote" 
                className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all text-center shadow-xl shadow-blue-900/40"
              >
                Book Inspection Now
              </Link>
              <a 
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} 
                className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all text-center"
              >
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-300">
              <span className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-2"></i> 24/7 Phone Support</span>
              <span className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-2"></i> Local QLD Owned</span>
              <span className="flex items-center"><i className="fas fa-transgender text-pink-400 mr-2"></i> Trans Safe Space</span>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-xl flex items-center space-x-4 border border-gray-100">
            <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
              <i className="fas fa-laptop"></i>
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Online Estimates</h4>
              <p className="text-sm text-gray-600">Quick pricing for your property</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-xl flex items-center space-x-4 border border-gray-100">
            <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
              <i className="fas fa-van-shuttle"></i>
            </div>
            <div>
              <h4 className="font-bold text-gray-900">On-site Services</h4>
              <p className="text-sm text-gray-600">We come to you across Far North QLD</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Centered, no image */}
      <section id="about" className="bg-white py-20 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm">About Us</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              Your Local Pool Safety Expert in Far North Queensland
            </h3>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Based in Wonga Beach, <strong>{BUSINESS_INFO.name}</strong> has built a reputation for thoroughness and reliability. We understand that pool safety is more than just a certificate; it's about peace of mind for you and your neighbors.
          </p>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            With extensive knowledge of QLD pool fencing regulations, we provide a stress-free experience from the initial booking to the final certificate lodgement.
          </p>
          
          <div className="p-8 bg-slate-50 rounded-3xl border border-gray-100">
            <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center justify-center">
               <i className="fas fa-shield-heart text-red-500 mr-3"></i> Our Commitment to Inclusion
            </h4>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { label: "Licensed & Insured", icon: "fa-check" },
                { label: "Expert Advice", icon: "fa-check" },
                { label: "Fast Documentation", icon: "fa-check" },
                { label: "Servicing North QLD", icon: "fa-check" },
                { label: "LGBTQ+ Friendly", icon: "fa-rainbow", color: "text-indigo-600" },
                { label: "Transgender Safe Space", icon: "fa-transgender", color: "text-pink-500" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center text-gray-800 font-semibold bg-white px-6 py-3 rounded-xl border border-gray-200 shadow-sm">
                  <i className={`fas ${item.icon} ${item.color || 'text-blue-600'} mr-3`}></i>
                  {item.label}
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-gray-500 max-w-lg mx-auto italic">
              We take pride in providing a professional, respectful, and safe environment for all members of our community, regardless of gender identity or sexual orientation.
            </p>
          </div>

          <div className="pt-8">
            <Link to="/quote" className="inline-block bg-gray-900 text-white px-10 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg">
              Get a Quote Today
            </Link>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden relative">
          <div className="relative z-10 text-white md:max-w-lg text-center md:text-left">
            <h3 className="text-3xl font-bold mb-4 text-white">We Inspect Everywhere!</h3>
            <p className="text-blue-100 mb-6">
              Operating throughout Northern Queensland, we cover residential and commercial properties in:
            </p>
            <div className="grid grid-cols-2 gap-y-2 text-sm font-semibold max-w-xs mx-auto md:mx-0">
              {BUSINESS_INFO.serviceAreas.map((area, idx) => (
                <div key={idx} className="flex items-center">
                  <i className="fas fa-map-marker-alt mr-2"></i> {area}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 md:mt-0 relative z-10 w-full md:w-auto">
             <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <p className="text-white font-bold text-center mb-4">Ready to book?</p>
                <Link 
                  to="/quote" 
                  className="block bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-100 transition-all text-center"
                >
                  Get an Instant Quote
                </Link>
             </div>
          </div>
          <i className="fas fa-globe-asia absolute -right-12 -bottom-12 text-[200px] text-white/5 pointer-events-none"></i>
        </div>
      </section>
    </div>
  );
};

export default Home;
