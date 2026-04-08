import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../../images/logo.jpeg';
import headermain from '../../images/headermain.jpeg';
import homeImg1 from '../../images/home-img1.jpeg';
import homeImg2 from '../../images/home-img2.jpeg';
import homeImg3 from '../../images/home-img3.jpeg';
import homeImg4 from '../../images/home-img4.jpeg';
import homeImg5 from '../../images/home-img5.jpeg';
import homeImg6 from '../../images/home-img6.jpeg';

export default function Home() {
  const [customers, setCustomers] = useState(0);
  const [designs, setDesigns] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCustomers(prev => prev < 1000 ? prev + 20 : 1000);
      setDesigns(prev => prev < 150 ? prev + 3 : 150);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={headermain}
            alt="Luxury Wedding Dress"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight opacity-60"
          >
            Crafting Your <span className="italic">Dream Dress</span> Into Reality
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base md:text-xl font-light tracking-widest uppercase mb-10 opacity-60 max-w-2xl mx-auto"
          >
            Custom-designed elegance for weddings and special moments
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              to="/designs"
              className="inline-flex items-center gap-3 bg-primary hover:bg-highlight text-white px-10 py-4 rounded-full transition-all duration-300 uppercase tracking-widest text-sm font-semibold group"
            >
              Explore Designs
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60"
        >
          <div className="w-px h-12 bg-white/30 mx-auto" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 md:gap-12">
          {[
            { label: 'Happy Customers', value: `${customers}+` },
            { label: 'Unique Designs', value: `${designs}+` },
            { label: 'Tailoring Expertise', value: 'Custom' },
            { label: 'Materials', value: 'Premium' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center text-center p-4 sm:p-8 border border-secondary hover:border-primary transition-colors duration-500 rounded-lg group min-h-[140px]"
            >
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-primary mb-2 group-hover:scale-110 transition-transform duration-500">
                {stat.value}
              </h3>
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-500 leading-tight">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding luxury-gradient">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-72 h-72 md:w-80 md:h-80 border-8 border-primary/20 bg-white/90 rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center"
            >
              <img
                src={logo}
                alt="We Won Designs logo"
                className="h-full w-full object-contain"
              />
            </motion.div>
          </div>
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-primary uppercase tracking-[0.3em] text-sm font-bold mb-4">The Art of Couture</h4>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">About We Won Designs</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-8">
                We specialize in custom-designed dresses crafted with precision, passion, and elegance. Every piece is tailored to reflect your personality and style, using only the finest fabrics and intricate handwork.
              </p>
              <Link
                to="/about"
                className="text-brand-text font-semibold uppercase tracking-widest text-sm flex items-center gap-2 hover:text-primary transition-colors group"
              >
                Our Full Story
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Designs (Masonry Preview) */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Featured Masterpieces</h2>
            <p className="text-gray-500 uppercase tracking-widest text-sm">A glimpse into our world of elegance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[homeImg1, homeImg2, homeImg3, homeImg4, homeImg5, homeImg6].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group overflow-hidden rounded-lg aspect-square"
              >
                <img
                  src={img}
                  alt={`Design ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <h3 className="text-white font-serif text-2xl mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">wewon collections</h3>
                  <p className="text-primary uppercase tracking-widest text-xs translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">View Details</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              to="/designs"
              className="border-b-2 border-primary text-brand-text font-semibold uppercase tracking-widest text-sm py-2 hover:text-primary transition-colors"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Custom Design CTA */}
      <section className="relative py-32 flex items-center justify-center text-white text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000"
            alt="Fabric texture"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-text/80" />
        </div>

        <div className="relative z-10 px-6 max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif mb-6"
          >
            Bring Your Dream Design
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg font-light mb-10 opacity-80"
          >
            Have a reference? We recreate and customize it just for you. From sketches to reality, we handle every detail.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/custom-orders"
              className="bg-white text-brand-text hover:bg-primary hover:text-white px-10 py-4 rounded-full transition-all duration-300 uppercase tracking-widest text-sm font-bold"
            >
              Start Your Design
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
