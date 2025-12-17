import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const faqs = [
  {
    q: "Area mana saja yang dilayani?",
    a: "Saat ini layanan antar jemput kami mencakup area kota utama. Untuk luar kota, dokumen bisa dikirim via ekspedisi aman."
  },
  {
    q: "Berapa lama proses pengerjaannya?",
    a: "Untuk perpanjangan tahunan biasanya 1-2 hari kerja. Untuk 5 tahunan atau balik nama estimasi 3-7 hari kerja tergantung antrian Samsat."
  },
  {
    q: "Apakah aman menyerahkan BPKB/STNK asli?",
    a: "Sangat aman. Kami memberikan tanda terima resmi bermaterai dan menjamin keamanan dokumen Anda 100%."
  },
  {
    q: "Berapa biayanya?",
    a: "Biaya jasa bervariasi tergantung jenis layanan dan jenis kendaraan. Silahkan hubungi WhatsApp kami 085706109272 untuk estimasi gratis."
  }
];

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Pertanyaan Umum</h2>
        </RevealOnScroll>
        
        <div className="space-y-4">
          {faqs.map((item, index) => (
            <RevealOnScroll key={index} delay={index * 100}>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <h3 className="font-bold text-lg text-primary mb-2">{item.q}</h3>
                <p className="text-slate-600">{item.a}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;