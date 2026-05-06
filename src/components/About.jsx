import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, staggerContainer, staggerItem, defaultViewport } from '../utils/animations';
import { Dumbbell, UserCheck, Sparkles, Music, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Modern Equipments',
    description: 'State-of-the-art machines and free weights for every muscle group.',
  },
  {
    icon: UserCheck,
    title: 'Expert Trainers',
    description: 'Certified professionals to guide your fitness journey.',
  },
  {
    icon: Sparkles,
    title: 'Clean & Hygienic Environment',
    description: 'Impeccable cleanliness maintained across the entire facility.',
  },
  {
    icon: Music,
    title: 'AC Gym with Music',
    description: 'Comfortable air-conditioned environment with energetic music.',
  },
];

const whyChooseUs = [
  'Premium Equipment',
  'Personalized Training',
  'Diet & Nutrition Guidance',
  'Friendly Environment',
  'For All Fitness Levels'
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-bg-primary relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Image & Why Choose Us */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden group">
              <img
                src="/originalImages/image0.png"
                alt="Life Fitness Pro Gym Training Area"
                className="w-full h-125 object-cover img-zoom"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-bg-primary/60 to-transparent" />

              {/* Floating badge - placed inside image */}
              <div className="absolute bottom-4 right-4 glass-card rounded-lg px-4 py-2 glow-accent backdrop-blur-sm">
                <p className="text-2xl sm:text-3xl font-outfit font-bold text-accent leading-none">8+</p>
                <p className="text-xs sm:text-sm text-text-muted font-inter">Year of Excellence</p>
              </div>
            </div>

            {/* Why Choose Us - Below Image */}
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="mt-16 bg-bg-tertiary/50 p-6 rounded-2xl border border-white/5"
            >
              <h3 className="text-xl font-outfit font-bold text-accent mb-4 uppercase tracking-wider">Why Choose Us?</h3>
              <ul className="grid gap-3">
                {whyChooseUs.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-text-primary font-inter text-sm">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <span className="text-accent font-outfit font-semibold text-sm uppercase tracking-widest">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-bold mt-3 mb-6 leading-tight uppercase">
              Fitness is not a destination,
              <br />
              <span className="gradient-text">It&apos;s a way of life</span>
            </h2>
            <p className="text-text-muted font-inter text-lg leading-relaxed mb-6">
              Located in the heart of Shahibaug, Ahmedabad, <strong className="text-text-primary">Life Fitness Pro Gym</strong> has 
              quickly become the premier fitness destination since 2018. We believe fitness is not just about 
              lifting weights — it&apos;s about building discipline, confidence, and a lifestyle that transforms you 
              from the inside out.
            </p>
            <p className="text-text-muted font-inter leading-relaxed mb-10">
              Our facility features professional-grade equipment, dedicated zones for weight training, 
              cardio, CrossFit, and calisthenics — all under one roof. Whether you&apos;re a beginner or an 
              athlete, our expert trainers are here to guide every step of your journey.
            </p>

            {/* Features */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="grid gap-5"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={staggerItem}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-bg-tertiary/50 transition-colors duration-300 group"
                >
                  <div className="w-12 h-12 rounded-lg accent-gradient flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-outfit font-semibold text-text-primary mb-1 uppercase tracking-wide">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-text-muted font-inter leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            </motion.div>
        </div>
      </div>
    </section>
  );
}
