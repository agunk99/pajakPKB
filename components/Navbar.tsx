import React, { useState, useEffect } from 'react';
import { Menu, X, Car } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled || isOpen ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-2xl font-bold text-primary">
          <div className="bg-secondary p-2 rounded-lg text-white">
            <Car size={24} />
          </div>
          <span className={`${!isScrolled && !isOpen ? 'text-white' : 'text-slate-900'} md:text-slate-900 transition-colors`}>
            Biro<span className="text-secondary">Pajak</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium hover:text-secondary transition-colors ${
                !isScrolled ? 'text-slate-200 hover:text-white' : 'text-slate-600'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-secondary hover:bg-blue-600 text-white px-5 py-2 rounded-full font-medium transition-colors shadow-lg shadow-blue-500/30"
          >
            Konsultasi Gratis
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-700 z-50"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="text-slate-900" /> : <Menu className={!isScrolled ? 'text-white' : 'text-slate-900'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="text-xl font-medium text-slate-800 hover:text-secondary"
          >
            {link.name}
          </a>
        ))}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-8 py-3 rounded-full text-lg font-bold shadow-lg"
        >
          WhatsApp Sekarang
        </a>
      </div>
    </nav>
  );
};

export default Navbar;