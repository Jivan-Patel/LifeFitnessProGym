import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem, defaultViewport } from '../utils/animations';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '800',
    period: '/month',
    description: 'Perfect for beginners starting their fitness journey.',
    features: [
      'Gym floor access',
      'Basic equipment usage',
      'Locker facility',
      'Morning & evening batches',
    ],
    popular: false,
  },
  {
    name: 'Pro',
    price: '1,500',
    period: '/month',
    description: 'Our most popular plan for serious fitness enthusiasts.',
    features: [
      'Full gym access',
      'All equipment & zones',
      'Trainer assistance',
      'Cardio & CrossFit zone',
      'Flexible timings',
      'Progress tracking',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: '2,500',
    period: '/month',
    description: 'Premium experience with dedicated personal attention.',
    features: [
      'Everything in Pro',
      'Personal trainer (1-on-1)',
      'Custom diet plan',
      'Priority equipment access',
      'Body composition analysis',
      'WhatsApp support',
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 sm:py-24 bg-bg-secondary relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[200px]" />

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
            Membership Plans
          </span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold mt-3 mb-5">
            Choose Your
            <br />
            <span className="gradient-text">Perfect Plan</span>
          </h2>
          <p className="text-text-muted font-inter text-lg">
            Flexible membership options designed to fit your fitness goals and budget. No hidden fees.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={staggerItem}
              className={`relative rounded-2xl p-8 transition-all duration-500 group hover:-translate-y-2 ${
                plan.popular
                  ? 'bg-bg-tertiary border-2 border-accent/50 glow-accent'
                  : 'glass-card hover:border-accent/20'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 accent-gradient text-white text-xs font-outfit font-bold rounded-full uppercase tracking-wider">
                    <Zap className="w-3.5 h-3.5" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Info */}
              <div className="mb-8">
                <h3 className="text-xl font-outfit font-bold text-text-primary mb-2">{plan.name}</h3>
                <p className="text-sm text-text-muted font-inter mb-6">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg text-text-muted font-inter">₹</span>
                  <span className={`text-5xl font-outfit font-extrabold ${plan.popular ? 'text-accent' : 'text-text-primary'}`}>
                    {plan.price}
                  </span>
                  <span className="text-text-subtle font-inter">{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-inter text-text-muted">
                    <Check className={`w-4 h-4 shrink-0 ${plan.popular ? 'text-accent' : 'text-text-subtle'}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => {
                  const el = document.querySelector('#contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-full py-3.5 rounded-xl font-outfit font-semibold text-sm transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
                  plan.popular
                    ? 'accent-gradient text-white hover:shadow-lg hover:shadow-accent/30'
                    : 'bg-bg-tertiary text-text-primary hover:bg-accent hover:text-white border border-border'
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center text-sm text-text-subtle font-inter mt-10"
        >
          * Prices are indicative. Contact us for the latest offers and quarterly/annual discounts.
        </motion.p>
      </div>
    </section>
  );
}
