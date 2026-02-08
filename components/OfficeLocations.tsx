import React from 'react';
import { OFFICES } from '../constants';
import { MapPin } from 'lucide-react';

export const OfficeLocations: React.FC = () => {
  return (
    <section id="offices" className="py-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-2 block">Our Presence</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">Strategic Locations</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-700">
          {OFFICES.map((office) => (
            <div key={office.id} className="pt-8 md:pt-0 md:px-6 first:pl-0 last:pr-0 text-center md:text-left">
              <div className="inline-flex items-center justify-center p-3 bg-navy-800 rounded-full mb-6 text-gold-500 border border-gray-700">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2">{office.name}</h3>
              <span className="inline-block px-2 py-1 bg-gold-600/20 text-gold-500 text-xs uppercase tracking-wider rounded mb-4 border border-gold-600/30">
                {office.type}
              </span>
              <address className="not-italic text-gray-400 leading-loose text-sm">
                {office.address.map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
                <span className="block">{office.city}, {office.state}</span>
                <span className="block font-medium text-white mt-1">PIN: {office.pin}</span>
              </address>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};