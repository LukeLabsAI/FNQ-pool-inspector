
import React, { useEffect } from 'react';
import { BUSINESS_INFO } from '../constants';

const Privacy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm font-semibold">{BUSINESS_INFO.name}</p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-6"></div>
        </div>
        
        <div className="prose prose-blue max-w-none text-gray-700 space-y-8 leading-relaxed">
          <p className="italic text-gray-500">Last updated: {new Date().toLocaleDateString('en-AU')}</p>
          
          <section>
            <p>
              <strong>{BUSINESS_INFO.name}</strong> is committed to protecting your privacy and handling your personal information in a responsible and transparent manner. This Privacy Policy explains how we collect, use, store, and protect your personal information in accordance with the <em>Privacy Act 1988 (Cth)</em> and the <em>Australian Privacy Principles (APPs)</em>.
            </p>
            <p className="mt-4">
              A copy of the Australian Privacy Principles can be found on the website of the Office of the Australian Information Commissioner (OAIC) at <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.oaic.gov.au</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm mr-3">1</span>
              What Is Personal Information and Why We Collect It
            </h2>
            <p>
              Personal information is information or an opinion that identifies, or could reasonably identify, an individual. The personal information we may collect includes, but is not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4 marker:text-blue-600">
              <li>Full name</li>
              <li>Residential or site address</li>
              <li>Email address</li>
              <li>Phone number</li>
            </ul>
            <p className="mt-4">
              We collect personal information for the primary purpose of providing <strong>pool fence inspection and compliance services</strong>, responding to enquiries, preparing quotes, managing customer relationships, and improving our services. We may also use your information for secondary purposes closely related to the primary purpose, where you would reasonably expect this use.
            </p>
            <p className="mt-2 text-sm bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
              <strong>Marketing Opt-Out:</strong> You may opt out of marketing communications at any time by contacting us directly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm mr-3">2</span>
              How We Collect Personal Information
            </h2>
            <p>We collect personal information in a number of ways, including:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4 marker:text-blue-600">
              <li>Direct contact (phone, email, or in person during inspections)</li>
              <li>Online quote and contact forms submitted through our website</li>
              <li>Correspondence and enquiries</li>
              <li>Publicly available sources (e.g., real estate listings for pre-sale audits)</li>
              <li>Cookies and website analytics tools</li>
            </ul>
            <p className="mt-4">
              We do not control or accept responsibility for the privacy practices of third-party websites linked to our site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm mr-3">3</span>
              Sensitive Information
            </h2>
            <p>
              Sensitive information includes details such as racial origin, religious beliefs, or health information. <strong>{BUSINESS_INFO.name}</strong> will only collect or use sensitive information where it is:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4 marker:text-blue-600">
              <li>Necessary for the primary purpose for which it was obtained</li>
              <li>Used with your explicit consent</li>
              <li>Required or authorised by Australian law</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm mr-3">4</span>
              Disclosure & Security
            </h2>
            <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Third Parties</h3>
            <p>
              Where reasonable and practical, we collect information directly from you. If information is provided by third parties (e.g., real estate agents), we will take reasonable steps to inform you.
            </p>
            
            <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Security of Personal Information</h3>
            <p>
              We take reasonable steps to protect your personal information from misuse, loss, or unauthorised access. When personal information is no longer required, we destroy or permanently de-identify it. Records are retained for a minimum of <strong>7 years</strong> to meet legal and business obligations.
            </p>
            <p className="mt-4 font-bold text-gray-900 italic">
              We do not sell or trade personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm mr-3">5</span>
              Access and Correction
            </h2>
            <p>
              You may request access to the personal information we hold about you and request corrections if necessary. Identification may be required before releasing information. We do not charge for access requests, but a small administrative fee may apply for providing copies of documents.
            </p>
          </section>

          <section className="bg-slate-50 p-8 rounded-3xl border border-gray-100 mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy Enquiries and Complaints</h2>
            <p className="mb-6">
              If you have any questions, concerns, or complaints regarding this Privacy Policy or how your personal information is handled, please contact:
            </p>
            <div className="bg-white p-6 rounded-2xl shadow-sm space-y-2">
              <p className="font-bold text-gray-900 text-lg">{BUSINESS_INFO.name}</p>
              <p className="flex items-center text-blue-600">
                <i className="fas fa-envelope mr-3"></i>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:underline">{BUSINESS_INFO.email}</a>
              </p>
              <p className="flex items-center text-gray-600">
                <i className="fas fa-phone mr-3 text-blue-600"></i>
                {BUSINESS_INFO.phone}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
