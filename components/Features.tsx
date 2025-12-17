import React from 'react';
import { FEATURES } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2">Mengapa Memilih Kami</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4">Solusi Cerdas Pajak Kendaraan</h3>
            <p className="text-slate-600">
              Kami memberikan layanan prioritas dengan standar keamanan tinggi untuk dokumen kendaraan berharga Anda.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, index) => (
            <RevealOnScroll key={index} delay={index * 100} className="h-full">
              <div
                className="p-6 rounded-xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-xl transition-all duration-300 group h-full"
              >
                <div className="w-14 h-14 bg-white rounded-lg shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-secondary" />
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;