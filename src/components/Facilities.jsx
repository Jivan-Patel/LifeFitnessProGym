import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem, defaultViewport } from '../utils/animations';
import { X } from 'lucide-react';

const galleryImages = [
  { src: '/originalImages/image9.png', label: 'Main Training Floor', span: 'lg:col-span-2 lg:row-span-2' },
  { src: '/originalImages/image6.png', label: 'Strength Equipment Zone', span: '' },
  { src: '/originalImages/image7.png', label: 'Cardio Training Area', span: '' },
  { src: '/originalImages/image5.png', label: 'CrossFit & Functional Training', span: 'lg:col-span-2' },
  { src: '/originalImages/image8.png', label: 'Personal Training Studio', span: '' },
];

export default function Facilities() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="facilities" className="py-16 sm:py-24 bg-bg-primary relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />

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
            Our Facilities
          </span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-bold mt-3 mb-5">
            World-Class
            <br />
            <span className="gradient-text">Premium Facilities</span>
          </h2>
          <p className="text-text-muted font-inter text-lg">
            Engineered for excellence. Unisex access to premium equipment, multiple training zones, and world-class facilities.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]"
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${img.span}`}
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-bg-primary/0 group-hover:bg-bg-primary/40 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-bg-primary/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-sm font-outfit font-semibold text-text-primary">{img.label}</p>
              </div>
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-accent/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-bg-primary/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 p-2 text-text-muted hover:text-accent transition-colors z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={selectedImage.src}
              alt={selectedImage.label}
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-8 text-center text-lg font-outfit font-semibold text-text-primary">
              {selectedImage.label}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
