import React from 'react';
import { ICONS } from '../constants';

const ApplyForm: React.FC = () => {
  return (
    <section id="apply" className="py-20 relative bg-white">
      {/* Background illustration */}
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="fill-knf-blue">
            <path d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.3C87.4,-33.5,90.1,-17.9,86.9,-3.3C83.7,11.3,74.6,24.9,64.2,35.7C53.8,46.5,42.1,54.5,30.3,59.9C18.5,65.3,6.6,68.1,-4.3,75.6C-15.2,83,-25.1,95.1,-35.3,94.2C-45.5,93.4,-56,79.5,-64.1,66.4C-72.2,53.3,-77.9,41,-80.6,28.3C-83.3,15.6,-83,2.5,-78.3,-8.6C-73.6,-19.7,-64.5,-28.9,-54.2,-37.2C-43.9,-45.5,-32.4,-52.9,-20.6,-56.9C-8.8,-60.9,3.3,-61.5,15.3,-62.4" transform="translate(100 100)" />
          </svg>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          
          <div className="md:w-5/12 bg-knf-teal p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 font-sans">Apply for Help</h3>
              <h3 className="text-2xl font-urdu mb-6">امداد کے لیے درخواست دیں</h3>
              <p className="text-teal-100 mb-8">
                If you or someone you know is in need, please fill out this form. We verify all requests within 48 hours.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <ICONS.Shield className="shrink-0" />
                  <span className="text-sm">Your identity remains 100% confidential.</span>
                </li>
                <li className="flex items-center gap-3">
                  <ICONS.MapPin className="shrink-0" />
                  <span className="text-sm">We serve all major cities in Pakistan.</span>
                </li>
              </ul>
            </div>
            {/* Pattern */}
            <div className="absolute top-0 right-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
          </div>

          <div className="md:w-7/12 p-10">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-knf-teal outline-none" placeholder="Ali Khan" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-knf-teal outline-none" placeholder="0300-1234567" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type of Assistance Needed</label>
                <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-knf-teal outline-none">
                  <option>Ration (Food)</option>
                  <option>Medical Support</option>
                  <option>School Fees</option>
                  <option>Emergency Cash</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Brief Description of Situation</label>
                <textarea rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-knf-teal outline-none" placeholder="Please describe your situation..."></textarea>
              </div>

              <button type="button" className="w-full bg-knf-blue hover:bg-blue-800 text-white font-bold py-3 rounded-lg transition-colors">
                Submit Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ApplyForm;
