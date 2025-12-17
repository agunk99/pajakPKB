import React from 'react';
import { SERVICES, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Services: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Layanan Lengkap Kami</h2>
              <p className="text-slate-600">
                Apapun masalah administrasi kendaraan Anda, kami siap membantu menyelesaikannya dengan efisien.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
            >
              Konsultasi Gratis <ArrowUpRight size={18} />
            </a>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <RevealOnScroll key={index} delay={index * 100} className="h-full">
              <div
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 border-l-4 border-transparent hover:border-secondary h-full flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-blue-50 text-secondary rounded-lg">
                    <service.icon size={28} />
                  </div>
                  <span className="text-xs font-bold text-slate-300">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{service.description}</p>
                <a
                  href={`${whatsappUrl} Saya mau tanya soal ${service.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-bold text-primary hover:text-secondary transition-colors mt-auto"
                >
                  Pesan Layanan &rarr;
                </a>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;