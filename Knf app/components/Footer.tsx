import React from 'react';
import { ICONS, CONTACT_NUMBERS, NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 font-light">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-slate-800 pb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-knf-teal rounded-full flex items-center justify-center text-white font-bold text-xl">K</div>
              <span className="font-bold text-xl text-white tracking-wide">KNF TRUST</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Providing funds, ration, medical support, and emergency relief to poor and deserving families without revealing their identity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-knf-teal transition-colors text-white"><ICONS.Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-knf-teal transition-colors text-white"><ICONS.Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-knf-teal transition-colors text-white"><ICONS.Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map(item => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-knf-gold transition-colors">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ICONS.Phone size={18} className="mt-1 text-knf-gold" />
                <div className="flex flex-col">
                  <span className="block hover:text-white transition-colors">{CONTACT_NUMBERS.primary}</span>
                  <span className="block hover:text-white transition-colors">{CONTACT_NUMBERS.secondary}</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <ICONS.Mail size={18} className="text-knf-gold" />
                <a href="mailto:info@knftrust.org" className="hover:text-white transition-colors">info@knftrust.org</a>
              </li>
              <li className="flex items-center gap-3">
                <ICONS.MapPin size={18} className="text-knf-gold" />
                <span>Lahore, Pakistan</span>
              </li>
            </ul>
          </div>

           {/* Newsletter / Verification */}
           <div>
            <h4 className="text-white font-bold mb-6">Registered NGO</h4>
            <p className="text-sm mb-4">
              Registered under the Societies Registration Act, 1860.
            </p>
            <div className="bg-slate-800 p-4 rounded-lg flex items-center gap-3 border border-slate-700">
              <ICONS.Shield className="text-green-500" size={24} />
              <div>
                <div className="text-xs text-slate-400">Registration No.</div>
                <div className="font-mono text-white font-bold">KNF-PK-2023</div>
              </div>
            </div>
          </div>

        </div>

        <div className="text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} KNF Trust Pakistan. All rights reserved.</p>
          <p className="mt-2 text-xs">Serving Humanity With Respect.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
