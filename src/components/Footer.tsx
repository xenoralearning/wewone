import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-text text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <h3 className="text-2xl font-serif tracking-widest uppercase">
            We Won <span className="text-primary">Designs</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Premium custom dress design studio specializing in wedding couture, bespoke outfits, and handcrafted designs tailored to your unique style.
          </p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/we_won_designs_?igsh=MTJ1c2E5ZWl4N2hybw==" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-lg font-serif uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link to="/designs" className="hover:text-primary transition-colors">Design Gallery</Link></li>
            <li><Link to="/custom-orders" className="hover:text-primary transition-colors">Custom Orders</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-lg font-serif uppercase tracking-wider">Contact Us</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-primary" />
              <span>+91 99950 79978</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-primary" />
              <span>wewondesigns@gmail.com</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={20} className="text-primary" />
              <span>Top of Lexis Studio, Fathima Matha School Road Pookayil, Tirur, Malappuram, Kerala</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h4 className="text-lg font-serif uppercase tracking-wider">Newsletter</h4>
          <p className="text-sm text-gray-400">Subscribe to receive updates on new collections and exclusive offers.</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your Email"
              className="bg-gray-800 border-none px-4 py-2 w-full focus:ring-1 focus:ring-primary outline-none text-sm"
            />
            <button className="bg-primary px-4 py-2 hover:bg-highlight transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 uppercase tracking-widest">
        &copy; {new Date().getFullYear()} We Won Designs. All Rights Reserved.
      </div>
    </footer>
  );
}
