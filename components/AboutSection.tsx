import React from 'react';
import { INTRO_TEXT } from '../constants';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          <div className="mb-12 lg:mb-0 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold-500"></div>
            <img 
              src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
              alt="Law Firm Meeting" 
              className="w-full h-auto shadow-2xl rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-navy-900"></div>
          </div>

          <div>
            <span className="text-gold-600 font-bold uppercase tracking-widest text-sm mb-2 block">The Firm</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-900 mb-6">
              Advocates for Complex <br/>
              <span className="text-gold-600">Legal Challenges</span>
            </h2>
            <div className="prose prose-lg text-gray-600 font-light leading-relaxed">
              <p className="mb-6 first-letter:text-5xl first-letter:font-serif first-letter:text-navy-900 first-letter:float-left first-letter:mr-3">
                {INTRO_TEXT}
              </p>
              <p>
                We are defined by our ability to handle high-stakes matters with agility. From the corridors of the Supreme Court of India and the High Court of Delhi to specialized tribunals like NCLT and APTEL, our team brings a relentless commitment to justice and client success.
              </p>
            </div>

            <div className="mt-8 flex items-center space-x-6">
               <div className="text-center">
                  <span className="block text-3xl font-serif font-bold text-navy-900">24/7</span>
                  <span className="text-xs uppercase tracking-wider text-gray-500">Client Support</span>
               </div>
               <div className="h-10 w-px bg-gray-300"></div>
               <div className="text-center">
                  <span className="block text-3xl font-serif font-bold text-navy-900">3+</span>
                  <span className="text-xs uppercase tracking-wider text-gray-500">Strategic Offices</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};