import React from 'react';
import { motion } from 'framer-motion';

export const ATELIER_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export const AtelierReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ clipPath: 'inset(12% 0% 0% 0%)', opacity: 0, y: 18 }}
    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.85, delay, ease: ATELIER_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

export const HairlineDraw: React.FC<{
  className?: string;
  delay?: number;
}> = ({ className = '', delay = 0 }) => (
  <motion.div
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 1.0, delay, ease: ATELIER_EASE }}
    style={{ transformOrigin: 'left center' }}
    className={`h-px w-full bg-[#282828] ${className}`}
  />
);

export const TextMaskReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <div className={`overflow-hidden ${className}`}>
    <motion.div
      initial={{ y: '105%', opacity: 0 }}
      whileInView={{ y: '0%', opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay, ease: ATELIER_EASE }}
    >
      {children}
    </motion.div>
  </div>
);

export const ImageCurtain: React.FC<{
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}> = ({ src, alt, className = '', delay = 0 }) => (
  <div className={`relative overflow-hidden bg-[#121212] ${className}`}>
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      initial={{ scale: 1.09, opacity: 0.3 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.15, delay, ease: ATELIER_EASE }}
      className="h-full w-full object-cover"
    />
  </div>
);
