import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 border-t border-gray-800 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <span className="font-serif text-2xl font-bold tracking-wider text-white block mb-4">
              PATRA LEGAL <span className="text-gold-500">LLP</span>
            </span>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              A premier law firm committed to delivering exceptional legal strategies and advocacy. Serving clients with integrity from the District Courts to the Supreme Court of India.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Practice Groups</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Supreme Court Litigation</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Corporate Advisory</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Insolvency & Bankruptcy</a></li>
              <li><a href="#" className="hover:text-gold-500 transition-colors">Civil & Criminal Defense</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-gold-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-500 transition-colors">About the Firm</a></li>
              <li><a href="#offices" className="hover:text-gold-500 transition-colors">Locations</a></li>
              <li><a href="#contact" className="hover:text-gold-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Patra Legal LLP. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Engagement</a>
            <a href="#" className="hover:text-gray-300">Bar Council Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};