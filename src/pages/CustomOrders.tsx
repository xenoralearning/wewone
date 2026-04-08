import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { getWhatsAppUrl } from '../lib/utils';

const steps = [
  { title: 'Submit Idea', desc: 'Share your vision or reference images with us.' },
  { title: 'Consultation', desc: 'We discuss fabrics, measurements, and details.' },
  { title: 'Design Approval', desc: 'Review and approve the final design sketch.' },
  { title: 'Tailoring', desc: 'Our experts craft your dress with precision.' },
  { title: 'Delivery', desc: 'Receive your custom masterpiece at your doorstep.' },
];

export default function CustomOrders() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello, I would like to customize an outfit.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nDescription: ${formData.description}\n\nI will share my reference images here.`;
    window.open(getWhatsAppUrl(message), '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary/30 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif mb-4"
        >
          Custom Orders
        </motion.h1>
        <p className="text-gray-500 uppercase tracking-[0.3em] text-sm">Your Vision, Our Craft</p>
      </section>

      {/* Process */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-16">The Bespoke Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center space-y-4 relative">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto text-primary font-serif text-2xl relative z-10">
                  {idx + 1}
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-px bg-secondary -z-0" />
                )}
                <h3 className="font-serif text-xl px-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding luxury-gradient">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-secondary">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif mb-4 text-brand-text">Design Your Custom Outfit</h2>
            <p className="text-gray-600 text-sm leading-relaxed max-w-2xl mx-auto">
              Have a design in mind? Share your idea with us. You can send your reference images directly on our WhatsApp after submitting this form, and our team will connect with you to bring your vision to life.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border-b border-secondary py-3 focus:border-primary outline-none transition-colors text-sm"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border-b border-secondary py-3 focus:border-primary outline-none transition-colors text-sm"
                  placeholder="+1 (234) 567-890"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Email Address</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-secondary py-3 focus:border-primary outline-none transition-colors text-sm"
                placeholder="hello@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Design Description</label>
              <textarea
                rows={4}
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                className="w-full border border-secondary p-4 focus:border-primary outline-none transition-colors text-sm rounded-lg"
                placeholder="Describe your dream dress, occasion, and any specific requirements..."
              />
            </div>

            <div className="space-y-4">
              <button
                type="submit"
                className="w-full bg-brand-text text-white py-4 rounded-full hover:bg-primary transition-all duration-300 uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2"
              >
                Submit via WhatsApp
                <Send size={16} />
              </button>
              <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">
                You will now be redirected to WhatsApp. Please send your reference images there.
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
