import React from 'react';
import { ICONS } from '../constants';

const IdentityProtection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block p-3 rounded-full bg-knf-teal/10 text-knf-teal mb-4">
            <ICONS.EyeOff size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-knf-blue mb-6">
            We Protect Identities. <br />
            <span className="text-knf-teal">We Protect Dignity.</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            In our culture, asking for help is difficult. KNF ensures that every family receives support silently. No cameras, no photo ops, no public lists.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center transition-transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-knf-blue mb-6">
              <ICONS.Shield size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">100% Private Data</h3>
            <p className="text-gray-600 text-sm">
              Beneficiary records are encrypted and accessible only to core verification officers.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-knf-blue p-8 rounded-2xl shadow-xl shadow-blue-900/20 flex flex-col items-center text-center transform md:scale-110 relative z-10">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-knf-gold mb-6 backdrop-blur-sm">
              <ICONS.Heart size={32} className="fill-current" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Silent Distribution</h3>
            <p className="text-blue-100 text-sm">
              Rations are delivered to doorsteps in unmarked vehicles, often late at night to avoid attention.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center transition-transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center text-knf-teal mb-6">
              <ICONS.Users size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Dignified Support</h3>
            <p className="text-gray-600 text-sm">
              We treat every applicant as a family member, not a beggar. Your honor is our priority.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
            <blockquote className="text-2xl font-serif italic text-gray-500 max-w-2xl mx-auto">
              "Your kindness reaches their hearts, not the headlines."
            </blockquote>
        </div>
      </div>
    </section>
  );
};

export default IdentityProtection;
