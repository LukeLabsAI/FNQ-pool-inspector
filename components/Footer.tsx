
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Branding */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white font-bold text-xl mb-4">{BUSINESS_INFO.name}</h3>
            <p className="text-sm leading-relaxed mb-4">
              Ensuring safety and compliance for pools across Northern Queensland. Professional, reliable, and thorough.
            </p>
            <div className="flex items-center text-xs space-x-2 bg-gray-800/50 p-3 rounded-lg border border-gray-700 w-fit">
              <i className="fas fa-rainbow text-indigo-400"></i>
              <span className="text-gray-400 font-medium">Proudly LGBTQ+ Friendly & Trans Safe Space</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 underline decoration-blue-600 underline-offset-8">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
              <li><Link to="/services" className="hover:text-blue-400">Services</Link></li>
              <li><Link to="/quote" className="hover:text-blue-400">Get a Quote</Link></li>
              <li><Link to="/privacy" className="hover:text-blue-400">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-semibold mb-4 underline decoration-blue-600 underline-offset-8">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt mt-1 mr-3 text-blue-500"></i>
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone mt-1 mr-3 text-blue-500"></i>
                <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}>{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mt-1 mr-3 text-blue-500"></i>
                <a href={`mailto:${BUSINESS_INFO.email}`}>{BUSINESS_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4 underline decoration-blue-600 underline-offset-8">Hours</h4>
            <ul className="space-y-1 text-sm">
              {BUSINESS_INFO.hours.map((h, i) => (
                <li key={i} className="flex justify-between">
                  <span>{h.day}:</span>
                  <span>{h.time}</span>
                </li>
              ))}
              <li className="mt-2 text-blue-400 font-semibold italic text-xs uppercase tracking-wider">
                <i className="fas fa-clock mr-1"></i> 24/7 Calling Available
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
