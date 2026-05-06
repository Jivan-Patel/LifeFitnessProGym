import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, fadeInUp, defaultViewport } from '../utils/animations';
import { MapPin, Phone, Clock, Send, MessageCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Location',
    lines: ['5th Floor, Siddhi Vinayak Complex,', 'Near Ghevar Circle, Shahibaug,', 'Ahmedabad – 380004, Gujarat'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 70167 49807'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Mon – Sat: 6:00 AM – 10:00 PM', 'Sunday: 7:00 AM – 12:00 PM'],
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi! I'm ${formData.name}.%0A${formData.message}`;
    window.open(`https://wa.me/917016749807?text=${text}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-bg-secondary relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={defaultViewport} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-outfit font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold mt-3 mb-5">
            Ready To<br /><span className="gradient-text">Start Training?</span>
          </h2>
          <p className="text-text-muted font-inter text-lg">
            Drop by or reach out — we&apos;d love to help you begin your fitness journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={defaultViewport}>
            <div className="mb-8">
              <h3 className="text-2xl sm:text-3xl font-outfit font-bold text-text-primary mb-3">
                Send Us a Message
              </h3>
              <p className="text-base text-text-muted font-inter leading-relaxed">
                Have questions or need help? Fill out the form and our team will get back to you shortly.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-outfit font-semibold text-text-primary mb-2.5">Your Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-5 py-3.5 bg-bg-tertiary border border-border rounded-xl text-text-primary font-inter placeholder:text-text-subtle focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-300 hover:border-border/60"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-outfit font-semibold text-text-primary mb-2.5">Message *</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your fitness goals..."
                  className="w-full min-h-40 px-5 py-3.5 bg-bg-tertiary border border-border rounded-xl text-text-primary font-inter placeholder:text-text-subtle focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-300 resize-none hover:border-border/60"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 accent-gradient text-white font-outfit font-semibold text-lg rounded-xl hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <>Sent! ✓</>
                ) : (
                  <><Send className="w-5 h-5" /> Send Message via WhatsApp</>
                )}
              </button>
            </form>
            <p className="text-xs text-text-muted text-center mt-3">
              ⚡ We usually respond within minutes on WhatsApp
            </p>
          </motion.div>

          {/* Contact Info & CTA Container */}
          <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={defaultViewport}>
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              {/* Contact Cards Section */}
              <div className="space-y-4 mb-6">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex items-start gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors duration-300 group">
                    <div className="w-10 h-10 rounded-lg accent-gradient flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <info.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-outfit font-semibold text-text-primary mb-1">{info.title}</h4>
                      {info.lines.map((line, i) => (
                        <p key={i} className="text-sm text-text-muted font-inter leading-relaxed">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px bg-linear-to-r from-accent/20 via-accent/40 to-accent/20 my-5" />

              {/* Direct Action Buttons */}
              <div className="space-y-3">
                <p className="text-center text-xs font-outfit font-semibold text-text-subtle uppercase tracking-widest mb-4">
                  Start Your Fitness Journey
                </p>
                <a
                  href="tel:+917016749807"
                  className="flex items-center justify-center gap-2 w-full py-3.5 accent-gradient text-white font-outfit font-semibold text-base rounded-xl hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 hover:scale-[1.02] active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/917016749807?text=Hi!%20I'm%20interested%20in%20joining%20Life%20Fitness%20Pro%20Gym."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] text-white font-outfit font-semibold text-base rounded-xl hover:bg-[#20BD5A] transition-all duration-300 hover:scale-[1.02] active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full Width Google Map */}
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={defaultViewport} className="mt-16 lg:mt-20">
          <div className="mb-6">
            <h3 className="text-2xl sm:text-3xl font-outfit font-bold text-text-primary mb-2">
              Visit Our Location
            </h3>
            <p className="text-base text-text-muted font-inter leading-relaxed">
              We&apos;re conveniently located in Shahibaug, Ahmedabad. Drop by anytime during our working hours!
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border h-75 sm:h-100 lg:h-125 hover:border-border/60 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-accent/10">
            <iframe
              title="Life Fitness Pro Gym Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.1021967810484!2d72.59656607509291!3d23.056714579149908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85edadbc8bed%3A0xc96b5e7a1ff0540!2sLife%20Fitness%20Pro!5e0!3m2!1sen!2sin!4v1777989790034!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
