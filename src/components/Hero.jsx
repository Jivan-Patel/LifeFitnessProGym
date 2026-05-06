import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { heroTextReveal, staggerContainer, staggerItem, fadeInUp } from '../utils/animations';
import { ChevronDown, Users, Award, Star, Phone, MessageCircle } from 'lucide-react';

const stats = [
  { icon: Users, value: 500, suffix: '+', label: 'Active Members' },
  { icon: Award, value: 8, suffix: '', label: 'Year Strong' },
  { icon: Star, value: 4.6, suffix: '★', label: 'Rated on Google', isDecimal: true },
];

function AnimatedCounter({ value, suffix, isDecimal = false }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const startTime = Date.now();
          const step = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(isDecimal ? parseFloat((eased * value).toFixed(1)) : Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, isDecimal]);

  return (
    <span ref={ref} className="text-3xl sm:text-4xl font-outfit font-bold text-accent">
      {count}{suffix}
    </span>
  );
}

export default function Hero() {
  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/originalImages/image1.png"
          alt="Life Fitness Pro Gym Interior"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={heroTextReveal} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-inter text-accent font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              INDIA&apos;S LARGEST GYM
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={heroTextReveal}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-outfit font-extrabold leading-[0.95] tracking-tight mb-6"
          >
            STRONGER
            <br />
            <span className="gradient-text">EVERYDAY</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={heroTextReveal}
            className="text-lg sm:text-xl text-text-muted font-inter max-w-xl mb-10 leading-relaxed uppercase tracking-wider font-semibold"
          >
            REBUILD. REFOCUS. RETURN STRONGER.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={heroTextReveal} className="flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center">
            <button
              onClick={() => handleScroll('#contact')}
              className="px-8 py-4 accent-gradient text-white font-outfit font-bold text-lg lg:text-xl rounded-xl hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 hover:scale-105 active:scale-95 uppercase tracking-wide"
            >
              Join Now & Transform Yourself!
            </button>
            <a
              href="tel:+917016749807"
              className="px-6 py-3 bg-white/10 border border-accent/50 text-white font-outfit font-bold text-base rounded-xl hover:bg-accent hover:border-accent transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>            
          </motion.div>
          <motion.p variants={heroTextReveal} className="mt-6 text-accent font-outfit font-bold text-xl tracking-widest uppercase">
            Earn the body you want.
          </motion.p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
          className="mt-8 grid grid-cols-3 gap-4 max-w-2xl"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} isDecimal={stat.isDecimal} />
              <p className="text-xs sm:text-sm text-text-subtle font-inter mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => handleScroll('#about')}
      >
        <span className="text-xs text-text-subtle font-inter uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 text-accent animate-bounce" />
      </motion.div>
    </section>
  );
}
