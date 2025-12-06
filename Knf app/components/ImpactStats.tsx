import React from 'react';
import { ICONS } from '../constants';

const ImpactStats: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-knf-blue to-blue-800 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          
          <div className="p-4">
            <div className="text-knf-gold mb-2 flex justify-center opacity-80">
              <ICONS.Users size={40} />
            </div>
            <div className="text-4xl md:text-5xl font-bold mb-1">1,500+</div>
            <div className="text-sm md:text-base font-light opacity-90">Families Helped</div>
          </div>

          <div className="p-4 border-l border-white/10">
             <div className="text-knf-gold mb-2 flex justify-center opacity-80">
              <ICONS.Utensils size={40} />
            </div>
            <div className="text-4xl md:text-5xl font-bold mb-1">8,200+</div>
            <div className="text-sm md:text-base font-light opacity-90">Ration Bags</div>
          </div>

          <div className="p-4 border-l border-white/10">
             <div className="text-knf-gold mb-2 flex justify-center opacity-80">
              <ICONS.Stethoscope size={40} />
            </div>
            <div className="text-4xl md:text-5xl font-bold mb-1">450+</div>
            <div className="text-sm md:text-base font-light opacity-90">Medical Cases</div>
          </div>

          <div className="p-4 border-l border-white/10">
             <div className="text-knf-gold mb-2 flex justify-center opacity-80">
              <ICONS.Shield size={40} />
            </div>
            <div className="text-4xl md:text-5xl font-bold mb-1">100%</div>
            <div className="text-sm md:text-base font-light opacity-90">Identity Protection</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
