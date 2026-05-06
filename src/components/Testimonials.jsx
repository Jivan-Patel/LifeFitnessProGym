import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, defaultViewport } from '../utils/animations';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Thakor Maheshkumar',
    duration: 'Member since 1 Year 4 Months',
    rating: 5,
    text: 'Very good gym and Facilities. You will get more equipments and machines than any other gym here. The professional trainers are here with very good experience. I will recommend everyone to join and get fit.',
  },
  {
    name: 'Dev Dabgar',
    duration: 'Member since 1 Year 3 Months',
    rating: 5,
    text: "Life fitness pro shahibaug. I am member. I’m coming last 15 days. Its multiple options of exercise, well maintained, clean areas. Specially Sanjay Sathawara gym coach well trained.",
  },
  {
    name: 'Sonam Uttam',
    duration: 'Member since 2 Year',
    rating: 4,
    text: 'I am undergoing PT with TARUN SIR since 3 months now and I must say that he is a perfect mentor and a great teacher.His experience makes all the tough moves easy and one is able to perform the exercises with perfect form and techniques.His motivating words keep you going till those last reps with utmost confidence and strength.He is a very hardworking and dedicated coach, may it be designing my workout schedule, motivating throughout training,guiding and supervising my diet or keeping the sessions lively with his morale boosting talks, valuable tips and tricks make his one of the best coaches there and an ASSET to LFP.'
  },
  {
    name: 'Anjali Pal',
    duration: 'Member since 1 Year',
    rating: 5,
    text: 'This gym is very good and all equipment are available. Trainer gives proper guidance. Well maintain environment.',
  },
  {
    name: 'Mitesh Kishorbhai Dholakiya',
    duration: 'Member since 1 Year 3 Months',
    rating: 5,
    text: 'All trainer good guidance and very best behaviour and all machines best and all good. Best trainer Shivam.',
  },
  {
    name: 'Harsh',
    duration: 'Member since 3 Years 3 Months',
    rating: 5,
    text: 'Very good gym and the facilities. You’ll get more equipments and machines than any other gym here. The professional trainers are here with very good experience. I’ll recommend everyone to join and get fit.',
  },
  {
    name: 'Pradip Patel',
    duration: 'Member since 7 Years 9 Months',
    rating: 5,
    text: 'Perfect gym.',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: (dir) => ({ x: dir > 0 ? -200 : 200, opacity: 0, transition: { duration: 0.3 } }),
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-bg-primary relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={defaultViewport} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-outfit font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold mt-3 mb-5">
            What Our Members<br /><span className="gradient-text">Say About Us</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative glass-card rounded-3xl p-8 sm:p-12 min-h-70 flex items-center">
            <Quote className="absolute top-6 left-6 sm:top-8 sm:left-8 w-10 h-10 text-accent/20" />
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div key={current} custom={direction} variants={variants} initial="enter" animate="center" exit="exit" className="text-center w-full">
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < t.rating ? 'fill-accent text-accent' : 'text-text-subtle'}`} />
                  ))}
                </div>
                <p className="text-lg sm:text-xl text-text-primary font-inter leading-relaxed mb-8 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <p className="text-lg font-outfit font-bold text-text-primary">{t.name}</p>
                  <p className="text-sm text-text-muted font-inter">{t.duration}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button onClick={prev} className="p-2 rounded-full glass-card hover:bg-accent/20 transition-colors" aria-label="Previous">
              <ChevronLeft className="w-5 h-5 text-text-muted" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-accent' : 'w-2 bg-text-subtle hover:bg-text-muted'}`}
                  aria-label={`Testimonial ${i + 1}`} />
              ))}
            </div>
            <button onClick={next} className="p-2 rounded-full glass-card hover:bg-accent/20 transition-colors" aria-label="Next">
              <ChevronRight className="w-5 h-5 text-text-muted" />
            </button>
          </div>
        </div>

        {/* Banner Strip */}
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={defaultViewport} className="mt-20 flex flex-col items-center">
          <div className="inline-block border-2 border-accent px-6 py-3 rounded-xl mb-8 transform -rotate-2">
            <h3 className="text-3xl sm:text-4xl font-outfit font-black uppercase text-center leading-none">
              <span className="text-white block mb-1">Discipline Today,</span>
              <span className="text-accent block">Strong Tomorrow!</span>
            </h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-10 sm:gap-20 w-full max-w-4xl mx-auto border-t border-white/10 pt-10">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-3 bg-bg-tertiary rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              </div>
              <p className="text-sm font-outfit font-bold tracking-widest text-white uppercase">Focus</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-3 bg-bg-tertiary rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" /></svg>
              </div>
              <p className="text-sm font-outfit font-bold tracking-widest text-white uppercase">Motivation</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-3 bg-bg-tertiary rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
              </div>
              <p className="text-sm font-outfit font-bold tracking-widest text-white uppercase">Success</p>
            </div>
          </div>
          
          <a href="#contact" className="mt-12 px-10 py-4 bg-accent text-white font-outfit font-black text-2xl uppercase tracking-widest skew-x-[-10deg] hover:bg-white hover:text-bg-primary transition-all duration-300">
            <span className="skew-x-10 inline-block">Enroll Now!</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
