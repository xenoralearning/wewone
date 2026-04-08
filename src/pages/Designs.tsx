import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import homeImg1 from '../../images/home-img1.jpeg';
import homeImg2 from '../../images/home-img2.jpeg';
import homeImg3 from '../../images/home-img3.jpeg';
import homeImg4 from '../../images/home-img4.jpeg';
import homeImg5 from '../../images/home-img5.jpeg';
import homeImg6 from '../../images/home-img6.jpeg';
import kid1 from '../../images/kid1.jpeg';
import kid2 from '../../images/kid2.jpeg';
import kid3 from '../../images/kid3.jpeg';
import wd1 from '../../images/wd1.jpeg';
import wd2 from '../../images/wd2.jpeg';
import wd3 from '../../images/wd3.jpeg';
import cs1 from '../../images/cs1.jpeg';
import cs2 from '../../images/cs2.jpeg';
import cs3 from '../../images/cs3.jpeg';
import cs4 from '../../images/cs4.jpeg';
import cs5 from '../../images/cs5.jpeg';
import cs6 from '../../images/cs6.jpeg';
import kid5 from '../../images/kid5.jpeg';
import kid6 from '../../images/kid6.jpeg';
import kid7 from '../../images/kid7.jpeg';

const categories = ['All', 'Wedding', 'Casual', 'Kids'];

const designs = [
  { id: 1, category: 'Wedding', img: homeImg1, title: 'Ivory Lace Gown' },
  { id: 2, category: 'Kids', img: homeImg2, title: 'Mini Princess Gown' },
  { id: 7, category: 'Kids', img: kid1, title: 'Little Dream Dress' },
  { id: 8, category: 'Kids', img: kid2, title: 'Playful Princess' },
  { id: 9, category: 'Kids', img: kid3, title: 'Tiny Treasure' },
  { id: 3, category: 'Wedding', img: homeImg3, title: 'Floral Embroidery' },
  { id: 10, category: 'Wedding', img: wd1, title: 'Classic Bridal' },
  { id: 11, category: 'Wedding', img: wd2, title: 'Modern Elegance' },
  { id: 12, category: 'Wedding', img: wd3, title: 'Timeless Beauty' },
  { id: 4, category: 'Casual', img: homeImg4, title: 'Silk Summer Wrap' },
  { id: 5, category: 'Casual', img: homeImg5, title: 'Modern Linen Set' },
  { id: 6, category: 'Casual', img: homeImg6, title: 'Everyday Elegance' },
  { id: 13, category: 'Casual', img: cs1, title: 'Casual Comfort' },
  { id: 14, category: 'Casual', img: cs2, title: 'Easy Style' },
  { id: 15, category: 'Casual', img: cs3, title: 'Relaxed Chic' },
  { id: 16, category: 'Casual', img: cs4, title: 'Effortless Grace' },
  { id: 17, category: 'Casual', img: cs5, title: 'Casual Grace' },
  { id: 18, category: 'Casual', img: cs6, title: 'Modern Casual' },
  { id: 19, category: 'Kids', img: kid5, title: 'Sweet Belle' },
  { id: 20, category: 'Kids', img: kid6, title: 'Princess Charm' },
  { id: 21, category: 'Kids', img: kid7, title: 'Royal Dreams' },
];

export default function Designs() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredDesigns = activeCategory === 'All'
    ? designs
    : designs.filter(d => d.category === activeCategory);

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary/30 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif mb-4"
        >
          Design Gallery
        </motion.h1>
        <p className="text-gray-500 uppercase tracking-[0.3em] text-sm">Exquisite Creations</p>
      </section>

      {/* Filters */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4 md:gap-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-2 rounded-full text-sm uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-gray-500 hover:text-primary border border-secondary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredDesigns.map((design) => (
              <motion.div
                key={design.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-square overflow-hidden rounded-lg shadow-md"
              >
                <img
                  src={design.img}
                  alt={design.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <p className="text-primary text-xs uppercase tracking-widest mb-1">{design.category}</p>
                  <h3 className="text-white font-serif text-xl">{design.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
