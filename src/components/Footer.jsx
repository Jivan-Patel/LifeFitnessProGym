import { Dumbbell, MapPin, Phone, Mail } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { 
    icon: ({className}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>, 
    href: 'https://instagram.com/lifefitnessprogymazn', 
    label: 'Instagram' 
  },
  { 
    icon: ({className}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>, 
    href: 'https://www.facebook.com/lifefitnessproprahladnagar/', 
    label: 'Facebook' 
  }
];

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-bg-primary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:pr-8">
            <a href="#home" onClick={(e) => handleClick(e, '#home')} className="flex items-center mb-6 group">
              <div className="h-16 w-56 shrink-0 flex items-center justify-center bg-transparent overflow-visible">
                <img src="/images/logo.webp" alt="Life Fitness Pro Gym Logo" className="h-full w-full object-contain" />
              </div>
            </a>
            <p className="text-sm text-text-muted font-inter leading-relaxed mb-6">
              Engineered for excellence. Built for results. Since 2018.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center hover:bg-accent/20 hover:border-accent/30 transition-all duration-300"
                  aria-label={s.label}>
                  <s.icon className="w-4 h-4 text-text-muted hover:text-accent" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-outfit font-bold text-text-primary uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleClick(e, link.href)}
                    className="text-sm text-text-muted font-inter hover:text-accent transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-sm font-outfit font-bold text-text-primary uppercase tracking-wider mb-5">Programs</h4>
            <ul className="space-y-3">
              {['Weight Training', 'Cardio Zone', 'CrossFit', 'Calisthenics', 'Personal Training', 'Group Fitness'].map((p) => (
                <li key={p}>
                  <span className="text-sm text-text-muted font-inter">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-outfit font-bold text-text-primary uppercase tracking-wider mb-5">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <p className="text-sm text-text-muted font-inter">5th Floor, Siddhi Vinayak Complex, Near Ghevar Circle, Shahibaug, Ahmedabad – 380004, Gujarat</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <p className="text-sm text-text-muted font-inter">+91 70167 49807</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <p className="text-sm text-text-muted font-inter">life-fitness-temp@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-subtle font-inter">
            © {new Date().getFullYear()} Life Fitness Pro Gym. All Rights Reserved.
          </p>
          <p className="text-xs text-text-subtle font-inter flex items-center gap-1">
            Made with <span className="text-accent">💪</span> in Ahmedabad, Gujarat
          </p>
        </div>
      </div>
    </footer>
  );
}
