import React from 'react';
import { motion } from 'motion/react';
import { getWhatsAppUrl } from '../lib/utils';
import makeup from '../../images/makeup.jpeg';

export default function Makeup() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary/30 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif mb-4"
        >
          Makeup Services
        </motion.h1>
        <p className="text-gray-500 uppercase tracking-[0.3em] text-sm">Beauty & Elegance</p>
      </section>

      {/* Makeup Services Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8 order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h4 className="text-primary uppercase tracking-[0.3em] text-sm font-bold mb-4">Professional Artistry</h4>
                <h2 className="text-4xl md:text-5xl font-serif mb-6">Bridal & Professional Makeup</h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Enhance your natural beauty with our expert makeup services. Whether it's your big day or a special event, we ensure a flawless, luxury finish. Our team specializes in creating looks that are both timeless and modern.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {[
                    "HD Makeup",
                    "Glass Skin Makeup",
                    "Saree Draping",
                    "Saree Pre-Stitching"
                  ].map((service, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-secondary/20 rounded-lg border border-secondary/50 hover:border-primary transition-colors group">
                      <div className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform" />
                      <span className="text-sm font-medium">{service}</span>
                    </div>
                  ))}
                </div>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const target = e.target as any;
                    const message = `Hello, I want to book a makeup service.\nName: ${target.name.value}\nPhone: ${target.phone.value}\nService: ${target.service.value}`;
                    window.open(getWhatsAppUrl(message), '_blank');
                  }}
                  className="space-y-4 bg-secondary/10 p-6 rounded-2xl border border-secondary"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input name="name" required placeholder="Your Name" className="bg-white border border-secondary p-3 rounded-lg text-sm outline-none focus:border-primary" />
                    <input name="phone" required placeholder="Phone Number" className="bg-white border border-secondary p-3 rounded-lg text-sm outline-none focus:border-primary" />
                  </div>
                  <select name="service" required className="w-full bg-white border border-secondary p-3 rounded-lg text-sm outline-none focus:border-primary">
                    <option value="">Select Service</option>
                    <option value="HD Makeup">HD Makeup</option>
                    <option value="Glass Skin Makeup">Glass Skin Makeup</option>
                    <option value="Saree Draping">Saree Draping</option>
                    <option value="Saree Pre-Stitching">Saree Pre-Stitching</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full bg-brand-text hover:bg-primary text-white py-3 rounded-lg transition-all duration-300 uppercase tracking-widest text-xs font-bold"
                  >
                    Book via WhatsApp
                  </button>
                </form>
              </motion.div>
            </div>
            <div className="flex-1 order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src={makeup}
                  alt="Makeup Artistry"
                  className="rounded-2xl shadow-2xl relative z-10"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-6 -right-6 w-full h-full border-2 border-primary rounded-2xl -z-0" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
