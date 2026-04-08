import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { getWhatsAppUrl } from '../lib/utils';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello, I have an enquiry.\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`;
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
          Contact Us
        </motion.h1>
        <p className="text-gray-500 uppercase tracking-[0.3em] text-sm">Get in Touch</p>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif mb-6">Visit Our Studio</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Experience the luxury of bespoke fashion firsthand. Visit our studio for a personal consultation and explore our latest collections.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Phone size={20} />
                  <h4 className="font-serif text-lg text-brand-text">Phone</h4>
                </div>
                <p className="text-sm text-gray-500">+91 99950 79978</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Mail size={20} />
                  <h4 className="font-serif text-lg text-brand-text">Email</h4>
                </div>
                <p className="text-sm text-gray-500">wewondesigns@gmail.com</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <MapPin size={20} />
                  <h4 className="font-serif text-lg text-brand-text">Location</h4>
                </div>
                <p className="text-sm text-gray-500">Top of Lexis Studio, Fathima Matha School Road Pookayil, Tirur, Malappuram, Kerala</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Clock size={20} />
                  <h4 className="font-serif text-lg text-brand-text">Hours</h4>
                </div>
                <p className="text-sm text-gray-500">Mon - Sat: 10am - 5pm<br />Sun: Closed</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <a
              href="https://www.google.com/maps?q=10.919907,75.908811"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-64 bg-secondary/30 rounded-2xl overflow-hidden relative cursor-pointer"
              title="View location on Google Maps"
            >
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000"
                alt="Map Placeholder"
                className="w-full h-full object-cover grayscale opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-4 rounded-full shadow-lg">
                  <MapPin className="text-primary" size={32} />
                </div>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="bg-secondary/10 p-8 md:p-12 rounded-2xl border border-secondary">
            <h3 className="text-2xl font-serif mb-8">Send Us a Message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-secondary py-3 focus:border-primary outline-none transition-colors text-sm"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-secondary py-3 focus:border-primary outline-none transition-colors text-sm"
                  placeholder="hello@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-gray-400">Message</label>
                <textarea
                  rows={6}
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border border-secondary p-4 focus:border-primary outline-none transition-colors text-sm rounded-lg"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-text text-white py-4 rounded-full hover:bg-primary transition-all duration-300 uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2"
              >
                Send via WhatsApp
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
