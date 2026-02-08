import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BRAND_NAME } from '../constants';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Practice Areas', href: '#practice-areas' },
    { name: 'The Firm', href: '#about' },
    { name: 'Our Offices', href: '#offices' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`
        fixed top-0 inset-x-0 z-50 transition-all duration-300
        ${scrolled
          ? 'bg-navy-900/90 backdrop-blur-md shadow-[0_8px_30px_-10px_rgba(0,0,0,0.6)] py-3'
          : 'bg-black py-6'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="group flex flex-col leading-tight">
            <span
              className={`
                font-serif font-bold tracking-wider transition-all
                ${scrolled ? 'text-xl' : 'text-2xl'}
                text-white
              `}
            >
              PATRA LEGAL <span className="text-gold-500">LLP</span>
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.22em] text-gray-300">
              Advocates & Solicitors
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="
                  relative text-sm uppercase tracking-wide font-medium text-gray-200
                  transition-colors hover:text-gold-400
                  after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0
                  after:bg-gold-500 after:transition-all after:duration-300
                  hover:after:w-full
                "
              >
                {link.name}
              </a>
            ))}

            {/* Desktop CTA */}
            <a
              href="#contact"
              className="
                relative overflow-hidden px-5 py-2.5
                border border-gold-500 text-gold-400
                text-sm uppercase tracking-widest font-semibold
                transition-all hover:bg-gold-500 hover:text-navy-900
              "
            >
              <span className="relative z-10">Book Consultation</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white focus:outline-none"
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* ===== Mobile Menu Overlay ===== */}
      <div
        className={`
          fixed inset-0 z-40 bg-black/60 backdrop-blur-sm
          transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={() => setIsOpen(false)}
      />

      {/* ===== Mobile Drawer ===== */}
      <aside
        className={`
          fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm
          bg-navy-950 shadow-2xl
          transform transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <span className="font-serif text-lg text-white">
            PATRA <span className="text-gold-500">LEGAL</span>
          </span>
          <button onClick={() => setIsOpen(false)} aria-label="Close menu">
            <X size={26} className="text-white" />
          </button>
        </div>

        <nav className="px-6 py-8 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="
                block rounded-md px-4 py-3
                text-base font-medium uppercase tracking-wide
                text-gray-200 hover:text-gold-400 hover:bg-white/5
                transition-all
              "
            >
              {link.name}
            </a>
          ))}

          {/* Mobile CTA */}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="
              mt-6 block w-full text-center
              rounded-md bg-gold-600 px-5 py-4
              text-navy-950 text-sm font-bold uppercase tracking-widest
              hover:bg-gold-500 transition-colors
            "
          >
            Book Consultation
          </a>

          {/* Optional quick call */}
          <a
            href="tel:+91XXXXXXXXXX"
            className="
              mt-4 flex items-center justify-center gap-2
              text-sm uppercase tracking-wider text-gray-300
              hover:text-gold-400 transition-colors
            "
          >
            <Phone size={16} />
            Call Now
          </a>
        </nav>
      </aside>
    </header>
  );
};
