import React from 'react';
import { ICONS } from '../constants';
import { Program } from '../types';

const PROGRAMS: Program[] = [
  {
    id: 1,
    title: 'Ration Distribution',
    description: 'Monthly food packages containing flour, rice, sugar, oil, and lentils delivered door-to-door.',
    icon: <ICONS.Utensils />,
    imageUrl: 'https://picsum.photos/id/431/400/300'
  },
  {
    id: 2,
    title: 'Financial Support',
    description: 'Emergency monetary help for utility bills, rent, and debt relief for widows and elderly.',
    icon: <ICONS.HandCoins />,
    imageUrl: 'https://picsum.photos/id/514/400/300'
  },
  {
    id: 3,
    title: 'Medical Assistance',
    description: 'Covering doctor consultation fees, surgeries, and providing free medicines to chronic patients.',
    icon: <ICONS.Stethoscope />,
    imageUrl: 'https://picsum.photos/id/338/400/300'
  },
  {
    id: 4,
    title: 'Education Aid',
    description: 'School supplies, uniforms, and semester fee assistance for bright students from poor families.',
    icon: <ICONS.GraduationCap />,
    imageUrl: 'https://picsum.photos/id/20/400/300'
  }
];

const Programs: React.FC = () => {
  return (
    <section id="programs" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-knf-gold font-bold uppercase tracking-widest text-sm">What We Do</span>
          <h2 className="text-4xl font-bold text-knf-blue mt-2 mb-4">Our Core Programs</h2>
          <div className="w-24 h-1 bg-knf-teal mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROGRAMS.map((program) => (
            <div key={program.id} className="group bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={program.imageUrl} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 blur-[1px] brightness-90"
                />
                <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-md text-knf-teal">
                  {React.cloneElement(program.icon as React.ReactElement, { size: 24 })}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-knf-teal transition-colors">
                  {program.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                  {program.description}
                </p>
                <a href="#donate" className="inline-flex items-center text-knf-blue font-semibold text-sm hover:text-knf-gold transition-colors mt-auto">
                  Support this cause <ICONS.Heart size={14} className="ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
