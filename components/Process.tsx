import React from 'react';
import { MessageSquare, FileText, Truck, Smile } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const steps = [
  {
    icon: MessageSquare,
    title: 'Hubungi Kami',
    desc: 'Konsultasikan kebutuhan pajak kendaraan Anda via WhatsApp 0857-0610-9272.',
  },
  {
    icon: Truck,
    title: 'Jemput Berkas',
    desc: 'Kurir kami akan menjemput dokumen persyaratan ke lokasi Anda (Area Tercover).',
  },
  {
    icon: FileText,
    title: 'Proses Pengurusan',
    desc: 'Tim kami memproses dokumen di Samsat dengan cepat dan resmi.',
  },
  {
    icon: Smile,
    title: 'Selesai & Antar',
    desc: 'Dokumen baru diantar kembali ke tangan Anda. Pembayaran dilakukan setelah selesai.',
  },
];

const Process: React.FC = () => {
  return (
    <section id="process" className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Cara Kerja Kami</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              4 Langkah mudah mengurus pajak kendaraan tanpa harus keluar rumah.
            </p>
          </div>
        </RevealOnScroll>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-slate-700 -z-0 transform scale-x-75"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <RevealOnScroll key={index} delay={index * 150}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 bg-slate-800 border-4 border-slate-700 rounded-full flex items-center justify-center mb-6 shadow-xl relative group hover:border-secondary transition-colors duration-300">
                    <step.icon size={32} className="text-secondary group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;