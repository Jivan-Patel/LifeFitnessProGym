import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import WhyChooseUs from './components/WhyChooseUs';
import Facilities from './components/Facilities';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Life Fitness Pro Gym | India's Largest Gym in Shahibaug, Ahmedabad</title>
        <meta
          name="description"
          content="Life Fitness Pro Gym — India's largest gym in Shahibaug, Ahmedabad. Premium equipment, expert trainers, personalized training. Rebuild. Refocus. Return Stronger."
        />
        <meta property="og:title" content="Life Fitness Pro Gym | India's Largest Gym in Shahibaug, Ahmedabad" />
        <meta property="og:description" content="Engineered for excellence. Built for results. Experience India's premier fitness destination with world-class facilities and expert guidance." />
        <meta property="og:type" content="website" />
        <meta name="keywords" content="gym, fitness, Ahmedabad, Shahibaug, weight training, CrossFit, personal trainer, life fitness pro, largest gym" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <div className="min-h-screen bg-bg-primary">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Programs />
          <WhyChooseUs />
          <Facilities />
          <Pricing />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </HelmetProvider>
  );
}
