import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sophia Reynolds',
    role: 'Bride',
    text: 'We Won Designs made my wedding dress dreams come true. The attention to detail and the quality of the lace was beyond anything I could have imagined. I felt like a queen on my special day!',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  },
  {
    name: 'Isabella Chen',
    role: 'Gala Guest',
    text: 'I needed a custom gown for a charity gala on short notice. The team was incredibly professional and delivered a stunning piece that fit perfectly. I received so many compliments!',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
  },
  {
    name: 'Olivia Martinez',
    role: 'Fashion Enthusiast',
    text: 'The craftsmanship at We Won Designs is unparalleled. Every piece I have ordered has been a work of art. They truly understand how to tailor for different body types.',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
  },
];

export default function Testimonials() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-padding bg-accent text-center relative">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif mb-4 text-primary"
        >
          Testimonials
        </motion.h1>
        <p className="text-brand-text/60 uppercase tracking-[0.3em] text-sm">Voices of Elegance</p>
        <div className="absolute bottom-0 left-0 w-full h-32 blend-purple-to-beige" />
      </section>

      {/* Reviews Grid */}
      <section className="section-padding bg-beige relative text-accent">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-accent/5 p-10 rounded-2xl relative group hover:bg-accent/10 hover:shadow-xl transition-all duration-500 border border-accent/10 hover:border-accent/30"
            >
              <Quote className="absolute top-6 right-6 text-accent/10 group-hover:text-accent/20 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-accent/80 leading-relaxed mb-8 italic">"{t.text}"</p>

              <div className="flex items-center gap-4">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-accent/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif text-lg text-accent">{t.name}</h4>
                  <p className="text-xs uppercase tracking-widest text-primary font-bold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 blend-beige-to-purple" />
      </section>

      {/* Video Testimonial Placeholder */}
      <section className="section-padding bg-accent relative">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-serif mb-12 text-primary">See Our Designs in Motion</h2>
          <div className="aspect-video bg-secondary/10 rounded-2xl flex items-center justify-center relative overflow-hidden group cursor-pointer shadow-2xl border border-secondary/20">
            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200"
              alt="Wedding Video Cover"
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-accent border-b-[10px] border-b-transparent ml-1" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
