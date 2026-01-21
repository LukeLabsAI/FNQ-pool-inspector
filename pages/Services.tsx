
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="py-12 md:py-20 bg-slate-50">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h1>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Professional Services</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Comprehensive pool safety solutions to keep your family safe and your property compliant with QLD legislation.
          </p>
        </div>

        {/* Core Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "Standard Inspection",
              price: "$195",
              desc: "A thorough evaluation of your pool barrier to ensure it meets current safety standards. We look at gates, latches, fence heights, and non-climbable zones.",
              icon: "fa-clipboard-check",
            },
            {
              title: "Compliance Certificate",
              price: "Included*",
              desc: "Upon passing, we issue your official Form 23 pool safety certificate for the register. This is essential for selling or leasing your property.",
              icon: "fa-certificate",
            },
            {
              title: "Pre-Sale Audits",
              price: "Custom",
              desc: "Selling your home? We ensure your pool is ready for handover and settlement, identifying potential issues before they delay your contract.",
              icon: "fa-home",
            }
          ].map((service, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <i className={`fas ${service.icon} text-3xl`}></i>
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h4>
              <p className="text-2xl font-bold text-blue-600 mb-4">{service.price}</p>
              <p className="text-gray-600 leading-relaxed mb-8">{service.desc}</p>
              <Link to="/quote" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors inline-block text-center w-full">
                Book Service
              </Link>
            </div>
          ))}
        </div>

        {/* Service Options Highlight */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden group">
              <div className="relative z-10 flex items-start space-x-6">
                <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                  <i className="fas fa-laptop text-3xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Online Estimates</h3>
                  <p className="text-blue-100 leading-relaxed">
                    Get a fast, obligation-free quote online. Simply provide your property details and we'll send you an estimate within 24 hours.
                  </p>
                </div>
              </div>
              <i className="fas fa-file-invoice-dollar absolute -bottom-4 -right-4 text-white/5 text-9xl group-hover:scale-110 transition-transform"></i>
            </div>
            
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm relative overflow-hidden group">
              <div className="relative z-10 flex items-start space-x-6">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl">
                  <i className="fas fa-van-shuttle text-3xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">On-site Services</h3>
                  <p className="text-gray-600 leading-relaxed">
                    We bring our expertise to you. All inspections are performed on-site at your convenience across the Far North Queensland region.
                  </p>
                </div>
              </div>
              <i className="fas fa-map-location-dot absolute -bottom-4 -right-4 text-gray-100 text-9xl group-hover:scale-110 transition-transform"></i>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">What's included in an inspection?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700">
            <ul className="space-y-4">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                <span>Verification of gate self-closing and self-latching mechanisms.</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                <span>Measurement of fence height and gap spacing.</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                <span>Assessment of Non-Climbable Zones (NCZ).</span>
              </li>
            </ul>
            <ul className="space-y-4">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                <span>Detailed report with photos if repairs are needed.</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                <span>Lodgement of certificate to the state register.</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                <span>Peace of mind that your family is safe.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
