import React from 'react';
import { ICONS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/202/1920/1080" 
          alt="Pakistani Landscape" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay for Readability & Theme */}
        <div className="absolute inset-0 bg-gradient-to-r from-knf-blue/90 via-knf-blue/70 to-knf-teal/50"></div>
        {/* Pattern Overlay (Simulated) */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
      </div>

      <div className="container mx-auto px-4 z-10 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full text-white text-sm font-medium mb-6 border border-white/20">
             <ICONS.Shield size={16} className="text-knf-gold" />
             <span>100% Identity Protection Guaranteed</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-sans">
            Hope Delivered With <span className="text-knf-gold">Dignity</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
            KNF Trust provides ration, medical relief, and financial support to Pakistan's most deserving families while strictly maintaining their privacy and honor.
            <span className="block mt-2 font-urdu text-2xl text-white/90">خدمتِ خلق، عزتِ نفس کے ساتھ</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#donate" 
              className="bg-knf-gold hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-amber-500/30 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <ICONS.Heart size={20} className="fill-current" />
              Donate Now
            </a>
            <a 
              href="#apply" 
              className="bg-white hover:bg-gray-100 text-knf-blue px-8 py-4 rounded-full font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2"
            >
              Apply for Help
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex items-center gap-8 text-white/70">
            <div className="flex -space-x-3">
               {[1,2,3].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-knf-blue bg-gray-300 overflow-hidden">
                    <img src={`https://picsum.photos/id/${60+i}/100/100`} alt="Volunteer" className="w-full h-full object-cover blur-[1px]" />
                 </div>
               ))}
            </div>
            <p className="text-sm font-medium">Joined by <span className="text-white font-bold">1,200+</span> volunteers across Pakistan</p>
          </div>
        </div>
      </div>

      {/* Map decoration (Abstract) */}
      <div className="absolute right-0 bottom-0 w-1/3 h-2/3 opacity-20 pointer-events-none hidden lg:block">
         <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-white">
            <path d="M45.7,-76.3C58.9,-69.3,69.1,-55.6,76.5,-41.2C83.9,-26.8,88.5,-11.7,85.8,2.2C83.1,16.1,73.1,28.8,63.1,39.7C53.1,50.6,43.1,59.7,31.7,65.8C20.3,71.9,7.5,75,-4.4,82.6C-16.3,90.2,-27.3,102.3,-36.5,100.2C-45.7,98.1,-53.1,81.8,-62.4,69.5C-71.7,57.2,-82.9,48.9,-86.6,38.2C-90.3,27.5,-86.5,14.4,-82.8,2.2C-79.1,-10,-75.5,-21.3,-68.6,-30.9C-61.7,-40.5,-51.5,-48.4,-40.8,-56.6C-30.1,-64.8,-18.9,-73.3,-6.1,-62.7L0,-52.1Z" transform="translate(100 100)" />
         </svg>
      </div>
    </section>
  );
};

export default Hero;
