import React from 'react';
import { motion } from 'motion/react';
import { getWhatsAppUrl } from '../lib/utils';
import bday from '../../images/bday.jpeg';
import weddingift from '../../images/weddingift.jpeg';
import special from '../../images/special.jpeg';

export default function GiftStudio() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary/30 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif mb-4"
        >
          Gift Studio
        </motion.h1>
        <p className="text-gray-500 uppercase tracking-[0.3em] text-sm">Thoughtful Gifting</p>
      </section>

      {/* Gift Studio Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="text-primary uppercase tracking-[0.3em] text-sm font-bold mb-4">Customized Solutions</h4>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Bespoke Gift Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Unique, personalized gifts crafted with love for your special moments. We help you find the perfect way to express your feelings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { title: "Birthday Gifts", img: bday },
              { title: "Wedding Gifts", img: weddingift },
              { title: "Special Occasions", img: special }
            ].map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl aspect-square"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8 text-white">
                  <h3 className="text-2xl font-serif mb-2">{cat.title}</h3>
                  <p className="text-xs uppercase tracking-widest opacity-70">Customized for you</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-secondary"
          >
            <h3 className="text-2xl font-serif mb-6 text-center">Place Your Gift Order</h3>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const target = e.target as any;
                const message = `Hello, I want to order a custom gift.\nName: ${target.name.value}\nPhone: ${target.phone.value}\nOccasion: ${target.occasion.value}\nDetails: ${target.details.value}`;
                window.open(getWhatsAppUrl(message), '_blank');
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="name" required placeholder="Your Name" className="bg-secondary/10 border border-secondary p-3 rounded-lg text-sm outline-none focus:border-primary" />
                <input name="phone" required placeholder="Phone Number" className="bg-secondary/10 border border-secondary p-3 rounded-lg text-sm outline-none focus:border-primary" />
              </div>
              <input name="occasion" required placeholder="Occasion (e.g. Wedding, Birthday)" className="w-full bg-secondary/10 border border-secondary p-3 rounded-lg text-sm outline-none focus:border-primary" />
              <textarea name="details" required placeholder="Gift Details & Requirements" className="w-full bg-secondary/10 border border-secondary p-3 rounded-lg text-sm outline-none focus:border-primary h-24" />
              <button
                type="submit"
                className="w-full bg-brand-text hover:bg-primary text-white py-4 rounded-xl transition-all duration-300 uppercase tracking-widest text-xs font-bold"
              >
                Order Gift via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
