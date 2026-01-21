
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS_INFO } from '../constants';

interface ContactProps {
  defaultSubject?: string;
}

const Contact: React.FC<ContactProps> = ({ defaultSubject = "Quote Request" }) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: defaultSubject,
    message: '',
    address: ''
  });

  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Simulate API call for demonstration
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-check text-4xl"></i>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Received!</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Thanks for reaching out, {formData.name}. {BUSINESS_INFO.name} will prepare your quote and get back to you shortly.
          </p>
          <button 
            onClick={() => setStatus('idle')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
          >
            Send Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Quote Information */}
        <div className="space-y-12">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Request a Quote</h1>
            <p className="text-xl text-gray-600">
              Complete the form below and we'll provide a detailed quote for your pool fence inspection.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-6 shrink-0">
                <i className="fas fa-phone"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Talk to Us</h3>
                <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-blue-600 text-xl font-bold hover:underline">
                  {BUSINESS_INFO.phone}
                </a>
                <p className="text-sm text-gray-500 mt-1">Available 24/7 for urgent quotes</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-6 shrink-0">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Email Us Directly</h3>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-gray-600 hover:text-blue-600 break-all font-medium">
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100">
            <h4 className="font-bold text-blue-900 mb-2">Our Standard Pricing</h4>
            <p className="text-blue-800 text-xl font-bold mb-2">{BUSINESS_INFO.price}</p>
            <p className="text-blue-700 text-sm leading-relaxed">
              Standard residential inspections start at {BUSINESS_INFO.price}. This includes local travel and your compliance certificate upon passing.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Quote Form
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  placeholder="0400 000 000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Property Address</label>
              <input 
                type="text" 
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                placeholder="Street, Suburb"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Details</label>
              <textarea 
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none"
                placeholder="e.g. Number of pools, special access instructions..."
              ></textarea>
            </div>

            <button 
              type="submit"
              disabled={status === 'loading'}
              className={`w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center ${status === 'loading' ? 'opacity-75 cursor-not-allowed' : ''}`}
            >
              {status === 'loading' ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-3"></i> Sending...
                </>
              ) : (
                'Request My Quote'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
