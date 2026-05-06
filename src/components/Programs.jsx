import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem, defaultViewport } from '../utils/animations';
import { Dumbbell, UserCheck, Zap, Flame, Award, Users } from 'lucide-react';

const programs = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Comprehensive strengthening exercises using premium equipment for all muscle groups and fitness levels.',
    image: '/originalImages/image8.png',
  },
  {
    icon: UserCheck,
    title: 'Personal Trainers',
    description: 'Get your own dedicated trainer to guide, motivate, and customize workouts for maximum results.',
    image: '/originalImages/image7.png',
  },
  {
    icon: Zap,
    title: 'Cardio Training',
    description: 'State-of-the-art cardio zone with treadmills, bikes, and ellipticals for optimal cardiovascular fitness.',
    image: '/originalImages/image9.png',
  },
  {
    icon: Flame,
    title: 'CrossFit Programs',
    description: 'High-intensity, functional training programs designed to build strength, power, and endurance.',
    image: '/originalImages/image5.png',
  },
  {
    icon: Award,
    title: 'Expert Coaching',
    description: 'Professional guidance from experienced coaches who understand your goals and fitness journey.',
    image: '/originalImages/image3.png',
  },
  {
    icon: Users,
    title: 'Unisex Facility',
    description: 'A welcoming, inclusive environment for everyone—beginners, athletes, men, women, all are welcome.',
    image: '/originalImages/image6.png',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-16 sm:py-24 bg-bg-secondary relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent font-outfit font-semibold text-sm uppercase tracking-widest">
            Our Offerings
          </span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold mt-3 mb-5">
              Complete Training
            <br />
              <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-text-muted font-inter text-lg">
              From strength training to CrossFit, cardio, and personalized coaching—we have everything for your fitness goals.
          </p>
        </motion.div>

        {/* Program Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program) => (
            <motion.div
              key={program.title}
              variants={staggerItem}
              className="group relative rounded-2xl overflow-hidden cursor-pointer h-80"
            >
              {/* Background image */}
              <img
                src={program.image}
                alt={program.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradient overlay — stronger on hover */}
                <div className="absolute inset-0 bg-linear-to-t from-bg-primary via-bg-primary/70 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6">
                <div className="w-12 h-12 rounded-lg accent-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <program.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-outfit font-bold text-text-primary mb-2">
                  {program.title}
                </h3>
                <p className="text-sm text-text-muted font-inter leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                  {program.description}
                </p>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-accent/30 transition-colors duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
