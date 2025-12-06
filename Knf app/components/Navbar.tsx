import React, { useState, useEffect } from 'react';
import { ICONS, NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo Area */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-knf-teal rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-knf-gold shadow-md">
            K
          </div>
          <div className={`flex flex-col leading-tight ${isScrolled ? 'text-knf-blue' : 'text-white'}`}>
            <span className="font-bold text-lg tracking-wide">KNF TRUST</span>
            <span className="text-xs font-light tracking-wider uppercase opacity-90">Hope . Help . Humanity</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className={`text-sm font-medium transition-colors hover:text-knf-gold ${isScrolled ? 'text-slate-700' : 'text-white/90'}`}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#donate"
            className="bg-knf-gold hover:bg-amber-600 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-amber-500/30 transition-all transform hover:-translate-y-0.5"
          >
            Donate Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 rounded-lg ${isScrolled ? 'text-slate-800' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <ICONS.X size={28} /> : <ICONS.Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-4 flex flex-col gap-4 md:hidden">
           {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-slate-700 font-medium py-2 px-4 hover:bg-slate-50 rounded-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#donate"
            className="bg-knf-gold text-white text-center py-3 rounded-lg font-bold shadow-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Donate Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
