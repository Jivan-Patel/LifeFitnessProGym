import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem, defaultViewport } from '../utils/animations';
import { Heart, Users, TrendingDown, Sparkles, MapPin, TrendingUp } from 'lucide-react';

const reasons = [
  {
    icon: Heart,
    title: 'Beginner-Friendly Environment',
    description: 'Welcome space for everyone, whether you\'re just starting or already experienced in fitness.',
  },
  {
    icon: Users,
    title: 'Supportive Trainers',
    description: 'Experienced trainers dedicated to guiding you through every step of your fitness journey.',
  },
  {
    icon: TrendingDown,
    title: 'Affordable Plans',
    description: 'Flexible membership options designed to fit your budget without compromising quality.',
  },
  {
    icon: Sparkles,
    title: 'Clean Equipment',
    description: 'Hygienically maintained, modern equipment ensuring a safe and pleasant workout experience.',
  },
  {
    icon: MapPin,
    title: 'Convenient Location',
    description: 'Located in Shahibaug, Ahmedabad - easily accessible with ample parking and comfortable facilities.',
  },
  {
    icon: TrendingUp,
    title: 'Growing Fitness Community',
    description: 'Join 500+ active members in a supportive, motivating environment that pushes you forward.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-16 sm:py-24 bg-bg-primary relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent font-outfit font-semibold text-sm uppercase tracking-widest">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold mt-3 mb-5">
            Why People Choose
            <br />
            <span className="gradient-text">Life Fitness Pro Gym</span>
          </h2>
          <p className="text-text-muted font-inter text-lg">
            Join a gym in Shahibaug where beginners feel comfortable and results actually happen.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                variants={staggerItem}
                className="group glass-card rounded-2xl p-6 sm:p-8 h-full flex flex-col hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl accent-gradient flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-outfit font-bold text-text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted font-inter leading-relaxed grow">
                  {reason.description}
                </p>

                {/* Subtle accent line */}
                <div className="mt-6 h-0.5 w-0 bg-linear-to-r from-accent to-accent-light group-hover:w-12 transition-all duration-300" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mt-16"
        >
          <p className="text-text-muted font-inter text-lg mb-6">
            Ready to experience the Life Fitness Pro Gym difference?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-accent hover:bg-accent-light text-white font-outfit font-bold rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            Join Now & Start Your Fitness Journey
          </a>
        </motion.div>
      </div>
    </section>
  );
}
