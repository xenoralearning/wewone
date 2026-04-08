import React from 'react';
import { motion } from 'motion/react';
import aboutImg from '../../images/about-img.jpeg';

export default function About() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary/30 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif mb-4"
        >
          Our Story
        </motion.h1>
        <p className="text-gray-500 uppercase tracking-[0.3em] text-sm">Craftsmanship & Passion</p>
      </section>

      {/* Story */}
      <section className="section-padding bg-beige relative text-brand-text">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <div className="w-full lg:flex-1">
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-brand-text">The Essence of We Won Designs</h2>
            <div className="space-y-6 text-brand-text/80 leading-relaxed text-lg">
              <p>
                We Won Designs began in 2025 with a bold step taken by four passionate friends who chose to follow their creative instincts after leaving a fashion designing institution. What started as a shared dream quickly grew into a dedicated journey in the world of design.
              </p>
              <p>
                With a deep focus on quality and craftsmanship, they set out to create premium, custom-made outfits that truly reflect individuality. Every design is carefully crafted to blend elegance, comfort, and personal expression.
              </p>
              <p>
                Today, We Won Designs stands as a symbol of trust and creativity, delivering unique styles for every occasion while staying true to its roots of friendship, passion, and excellence.
              </p>
              <p>
                Driven by creativity and a commitment to excellence, we continue to evolve with every design we create. From timeless bridal wear to modern custom styles, our goal is to make every client feel confident, unique, and truly special in what they wear.
              </p>
            </div>
          </div>
          <div className="w-full lg:flex-1">
            <img
              src={aboutImg}
              alt="Fashion Studio"
              className="rounded-lg shadow-xl w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 blend-beige-to-purple" />
      </section>

      {/* Mission & Values */}
      <section className="section-padding bg-accent relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="bg-secondary/10 p-12 rounded-lg shadow-sm border border-secondary/20 backdrop-blur-sm">
            <h3 className="text-2xl font-serif mb-6 text-primary">Our Mission</h3>
            <p className="text-brand-text/80 leading-relaxed italic text-lg">
              "To deliver personalized luxury fashion that empowers individuals to express their unique style through handcrafted excellence and unparalleled service."
            </p>
          </div>
          <div className="space-y-8">
            <h3 className="text-2xl font-serif mb-6 text-primary">Our Core Values</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'Quality', desc: 'Sourcing only the finest fabrics and materials.' },
                { title: 'Customization', desc: 'Tailoring every piece to individual preferences.' },
                { title: 'Elegance', desc: 'Maintaining a high-end, sophisticated aesthetic.' },
                { title: 'Satisfaction', desc: 'Ensuring every client feels beautiful and confident.' },
              ].map((value, idx) => (
                <div key={idx} className="space-y-2">
                  <h4 className="font-serif text-lg text-primary">{value.title}</h4>
                  <p className="text-sm text-brand-text/60">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
