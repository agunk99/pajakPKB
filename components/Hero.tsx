import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/id/111/1920/1080"
          alt="Vintage Car Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/80"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center lg:text-left">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="lg:w-1/2">
            <RevealOnScroll>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Melayani Area Seluruh Indonesia
              </div>
            </RevealOnScroll>
            
            <RevealOnScroll delay={200}>
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Urus Pajak Kendaraan <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Tanpa Ribet, Tanpa Antri
                </span>
              </h1>
            </RevealOnScroll>
            
            <RevealOnScroll delay={400}>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto lg:mx-0">
                Solusi terpercaya untuk perpanjangan STNK, balik nama, dan mutasi kendaraan Anda. Kami jemput berkasnya, Anda duduk santai di rumah.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={600}>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 bg-secondary hover:bg-blue-600 text-white rounded-lg font-bold transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
                >
                  Hubungi Kami via WA
                  <ArrowRight size={20} />
                </a>
                <a
                  href="#services"
                  className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg font-semibold transition-all backdrop-blur-sm"
                >
                  Lihat Layanan
                </a>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={800}>
              <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-slate-400 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>Resmi</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>Aman</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>Cepat</span>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Hero Image / Illustration */}
          <div className="hidden lg:block lg:w-1/2">
            <RevealOnScroll delay={600}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-700/50">
                {/* Updated with relevant stock image for vehicle tax/paperwork */}
                <img 
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop" 
                  alt="Layanan Pengurusan Pajak" 
                  className="w-full h-auto transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 to-transparent p-6">
                    <p className="text-white font-semibold">Siap Melayani Sepenuh Hati</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;