import React from 'react';
import { CONTACT_PHONE, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';
import { Phone, MapPin, Mail, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Biro<span className="text-secondary">Pajak</span></h3>
            <p className="text-slate-400 mb-6">
              Jasa pengurusan pajak kendaraan bermotor profesional, aman, dan terpercaya. Hemat waktu Anda untuk hal yang lebih penting.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Hubungi Kami</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin className="shrink-0 text-secondary" size={20} />
                <span>Kantor Fast Travel Fastpay, Jl.Cukir Mojowarno Dsn.Tanjunganom Kec.Diwek Kab.Jombang 61471</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="shrink-0 text-secondary" size={20} />
                <a href={whatsappUrl} className="hover:text-white transition-colors">
                  {CONTACT_PHONE} (WhatsApp/Telp)
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="shrink-0 text-secondary" size={20} />
                <span>admin@biropajak.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Menu Cepat</h4>
            <ul className="space-y-3 text-slate-400">
              <li><a href="#home" className="hover:text-secondary transition-colors">Beranda</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Layanan Kami</a></li>
              <li><a href="#process" className="hover:text-secondary transition-colors">Cara Kerja</a></li>
              <li><a href="#faq" className="hover:text-secondary transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} BiroPajak. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;