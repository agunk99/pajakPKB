import React from 'react';
import { Star } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const reviews = [
  {
    name: 'Budi Santoso',
    role: 'Wiraswasta',
    content: 'Sangat terbantu dengan layanan ini. Saya sibuk kerja tidak sempat ke Samsat, tim Jasa Pajak Kilat jemput bola. Mantap!',
    rating: 5,
  },
  {
    name: 'Siti Aminah',
    role: 'Ibu Rumah Tangga',
    content: 'Proses balik nama mobil cepat banget. Adminnya ramah dan fast respon di WhatsApp. Recommended!',
    rating: 5,
  },
  {
    name: 'Ahmad Rizky',
    role: 'Karyawan Swasta',
    content: 'Awalnya ragu, tapi ternyata amanah. Dokumen asli dan biaya transparan dari awal. Terima kasih mas.',
    rating: 4,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Apa Kata Mereka?</h2>
        </RevealOnScroll>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <RevealOnScroll key={index} delay={index * 150} className="h-full">
              <div className="bg-slate-50 p-8 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={`${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <p className="text-slate-600 mb-6 italic flex-grow">"{review.content}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm">{review.name}</h4>
                    <p className="text-xs text-slate-500">{review.role}</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;