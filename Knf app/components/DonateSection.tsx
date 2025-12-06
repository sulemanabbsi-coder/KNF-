import React, { useState } from 'react';
import { DONATION_AMOUNTS, CONTACT_NUMBERS, ICONS } from '../constants';

const DonateSection: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time');

  return (
    <section id="donate" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left Side: Emotional Appeal */}
          <div className="lg:w-5/12">
            <span className="text-knf-teal font-bold tracking-widest uppercase mb-2 block">Make a Difference</span>
            <h2 className="text-4xl md:text-5xl font-bold text-knf-blue mb-6">
              Your Sadaqah Can Save a Family Today
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every rupee you donate goes directly to purchasing rations, medicines, or funding school fees. KNF Trust operates with full transparency in funds and full secrecy in distribution.
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-knf-gold mb-8">
              <h4 className="font-bold text-knf-blue mb-2 flex items-center gap-2">
                <ICONS.Shield size={20} className="text-knf-gold" />
                Our Guarantee
              </h4>
              <p className="text-sm text-gray-600">
                "KNF ensures 100% identity protection. We verify every case personally to ensure your donation reaches the truly deserving."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-xs">JP</div>
                <div>
                  <div className="text-xs text-gray-500">Easypaisa/JazzCash</div>
                  <div className="font-bold text-gray-800">Available</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                   <ICONS.Users size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Direct Bank</div>
                  <div className="font-bold text-gray-800">Transfer</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Donation Card */}
          <div className="lg:w-7/12 w-full">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="bg-knf-blue p-6 text-center">
                <h3 className="text-2xl font-bold text-white">Donate Now</h3>
                <p className="text-blue-200 text-sm">Secure . Transparent . Impactful</p>
              </div>

              <div className="p-8">
                {/* Donation Type Toggles */}
                <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
                  <button 
                    className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${donationType === 'one-time' ? 'bg-white text-knf-blue shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setDonationType('one-time')}
                  >
                    One-Time
                  </button>
                  <button 
                    className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${donationType === 'monthly' ? 'bg-white text-knf-blue shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setDonationType('monthly')}
                  >
                    Monthly
                  </button>
                </div>

                {/* Amount Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {DONATION_AMOUNTS.map((amt) => (
                    <button
                      key={amt.value}
                      onClick={() => setSelectedAmount(amt.value)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${selectedAmount === amt.value ? 'border-knf-teal bg-teal-50 text-knf-teal' : 'border-gray-200 hover:border-knf-teal/50'}`}
                    >
                      <div className="text-xs text-gray-500 mb-1">{amt.label}</div>
                      <div className="text-xl font-bold">Rs. {amt.value.toLocaleString()}</div>
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Custom Amount (PKR)</label>
                  <input 
                    type="number" 
                    placeholder="Enter amount" 
                    className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-knf-teal focus:border-transparent outline-none"
                    value={selectedAmount || ''}
                    onChange={(e) => setSelectedAmount(parseInt(e.target.value) || 0)}
                  />
                </div>

                {/* Contact Numbers - CRITICAL */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-8">
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                    <ICONS.Phone size={18} className="mr-2 text-knf-teal" />
                    Contact for Transfer Details
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-100">
                      <div className="flex items-center gap-3">
                         <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WA" className="w-6 h-6" />
                         <span className="font-mono font-bold text-lg text-gray-700">{CONTACT_NUMBERS.primary}</span>
                      </div>
                      <a href={`https://wa.me/${CONTACT_NUMBERS.primary.replace('+', '')}`} className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold hover:bg-green-200">Chat</a>
                    </div>
                    <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-100">
                      <div className="flex items-center gap-3">
                         <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WA" className="w-6 h-6" />
                         <span className="font-mono font-bold text-lg text-gray-700">{CONTACT_NUMBERS.secondary}</span>
                      </div>
                      <a href={`https://wa.me/${CONTACT_NUMBERS.secondary.replace('+', '')}`} className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold hover:bg-green-200">Chat</a>
                    </div>
                  </div>
                  <p className="text-xs text-center text-gray-500 mt-4">
                    Please send a screenshot of your transaction to the numbers above for confirmation.
                  </p>
                </div>

                <button className="w-full bg-knf-gold hover:bg-amber-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-amber-500/30 transition-all text-lg flex items-center justify-center gap-2">
                  Donate Rs. {selectedAmount?.toLocaleString()} Now
                  <ICONS.Heart size={20} className="fill-current" />
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DonateSection;
