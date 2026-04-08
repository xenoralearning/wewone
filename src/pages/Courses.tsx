import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../lib/utils';

export default function Courses() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-padding bg-secondary/30 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-serif mb-4"
        >
          Professional Courses
        </motion.h1>
        <p className="text-gray-500 uppercase tracking-[0.3em] text-sm">Learn & Grow</p>
      </section>

      {/* Courses Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="text-primary uppercase tracking-[0.3em] text-sm font-bold mb-4">Expert Training</h4>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Master Your Craft</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Master new skills with our expert-led professional courses in fashion and art. Our curriculum is designed to take you from beginner to professional.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Fashion Designing",
                options: ["6 Months - ₹15,000", "1 Year - ₹25,000"],
                features: ["With Certificate", "Without Certificate", "Customizable options"],
                icon: "👗"
              },
              {
                name: "Resin Art Workshop",
                duration: "2 Days",
                price: "₹5,000",
                features: ["Materials Included", "Hands-on Training", "Take home your art"],
                icon: "🧪"
              },
              {
                name: "Mural Painting",
                duration: "6 Months",
                price: "₹1,500/month",
                features: ["Traditional Techniques", "Portfolio Building", "Expert Guidance"],
                icon: "🎨"
              }
            ].map((course, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-secondary/10 rounded-2xl border border-secondary flex flex-col h-full hover:shadow-xl transition-shadow duration-500"
              >
                <div className="text-4xl mb-6">{course.icon}</div>
                <h3 className="text-2xl font-serif mb-4">{course.name}</h3>
                
                <div className="mb-6 flex-grow">
                  {course.options ? (
                    <div className="space-y-2 mb-4">
                      {course.options.map((opt, i) => (
                        <p key={i} className="text-primary font-bold">{opt}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-primary font-bold mb-4">{course.duration} - {course.price}</p>
                  )}
                  <ul className="space-y-2">
                    {course.features.map((feat, i) => (
                      <li key={i} className="text-gray-500 text-sm flex items-center gap-2">
                        <CheckCircle size={14} className="text-primary" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const target = e.target as any;
                    const message = `Hello, I am interested in a course.\nName: ${target.name.value}\nPhone: ${target.phone.value}\nCourse: ${course.name}\nDuration: ${target.duration.value}`;
                    window.open(getWhatsAppUrl(message), '_blank');
                  }}
                  className="space-y-3 mt-6 pt-6 border-t border-secondary"
                >
                  <input name="name" required placeholder="Your Name" className="w-full bg-white border border-secondary p-2 rounded-lg text-xs outline-none focus:border-primary" />
                  <input name="phone" required placeholder="Phone Number" className="w-full bg-white border border-secondary p-2 rounded-lg text-xs outline-none focus:border-primary" />
                  <select name="duration" required className="w-full bg-white border border-secondary p-2 rounded-lg text-xs outline-none focus:border-primary">
                    <option value="">Select Duration</option>
                    {course.options ? (
                      course.options.map((opt, i) => <option key={i} value={opt}>{opt}</option>)
                    ) : (
                      <option value={course.duration}>{course.duration}</option>
                    )}
                  </select>
                  <button
                    type="submit"
                    className="w-full bg-brand-text text-white py-3 rounded-xl hover:bg-primary transition-all duration-300 uppercase tracking-widest text-[10px] font-bold text-center"
                  >
                    Enquire via WhatsApp
                  </button>
                </form>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
