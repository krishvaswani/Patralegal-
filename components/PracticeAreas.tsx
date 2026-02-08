import React from 'react';
import { PRACTICE_GROUPS } from '../constants';
import { CheckCircle2 } from 'lucide-react';

export const PracticeAreas: React.FC = () => {
  return (
    <section id="practice-areas" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold-600 font-bold uppercase tracking-widest text-sm mb-2 block">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-4">Comprehensive Legal Solutions</h2>
          <p className="text-gray-600 font-light">
            We deliver specialized counsel across a spectrum of legal disciplines, ensuring a holistic approach to your personal and corporate legal needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRACTICE_GROUPS.map((group) => (
            <div 
              key={group.id} 
              className="bg-white p-8 rounded-sm shadow-sm hover:shadow-xl transition-shadow duration-300 border-t-4 border-transparent hover:border-gold-500 group"
            >
              <div className="flex items-center justify-between mb-6">
                <group.icon className="h-10 w-10 text-navy-800 group-hover:text-gold-600 transition-colors" strokeWidth={1.5} />
                <span className="text-gray-200 group-hover:text-gray-100 font-serif text-6xl font-black absolute top-4 right-4 opacity-20 pointer-events-none transition-colors">
                  {group.id.substring(0,2).toUpperCase()}
                </span>
              </div>
              
              <h3 className="text-xl font-serif font-bold text-navy-900 mb-3">{group.title}</h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">{group.description}</p>
              
              <ul className="space-y-3">
                {group.services.slice(0, 5).map((service, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-gold-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};