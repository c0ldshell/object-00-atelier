import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ATELIER_EASE } from './MotionPrimitives';

export const Hero: React.FC = () => {
  const { t, navigate } = useStore();
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.7], ['0%', '14%']);

  const scrollToManifesto = () => {
    const el = document.getElementById('atelier-manifesto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[86vh] w-full flex-col justify-between overflow-hidden border-b border-[#282828] bg-[#0B0B0B]"
    >
      {/* Full-bleed Monochrome Macro Horsehide Leather Backdrop with Scroll Parallax */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/hero-leather-macro.jpg"
          alt="OBJECT // 00 — Vegetable-Tanned Horsehide Macro"
          className="h-full w-full object-cover object-center brightness-[0.68] contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/35 to-[#000000]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/75 via-transparent to-[#0B0B0B]/40" />
      </motion.div>

      {/* Subtle 35mm film grain */}
      <div className="film-grain absolute inset-0 z-[1]" />

      {/* Top Architectural Telemetry Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-atelier items-center justify-between px-4 pt-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: ATELIER_EASE }}
          className="flex items-center gap-3 font-tech-mono text-[10px] tracking-[0.2em] text-[#B8B8B8]"
        >
          <span className="inline-block h-1.5 w-1.5 bg-[#C92A2A]" />
          <span>{t('heroEyebrow')}</span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: ATELIER_EASE }}
          className="hidden sm:inline font-tech-mono text-[10px] tracking-[0.2em] text-[#8E8E8E]"
        >
          48°51&apos;N 02°21&apos;E // ATELIER PARIS — TUSCANY
        </motion.span>
      </div>

      {/* Center-Left Monumental Editorial Content */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 mx-auto flex w-full max-w-atelier flex-col items-start justify-center px-4 py-16 sm:px-8 md:py-24"
      >
        <div className="max-w-3xl">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.95, delay: 0.25, ease: ATELIER_EASE }}
              className="font-editorial text-4xl font-semibold leading-[1.06] text-[#F2F2F2] sm:text-6xl lg:text-[68px]"
            >
              {t('heroTitle')}
            </motion.h1>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.0, delay: 0.45, ease: ATELIER_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="my-7 h-px w-48 bg-[#4A4A4A]"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.52, ease: ATELIER_EASE }}
            className="max-w-xl font-sans text-sm leading-relaxed text-[#CCCCCC] sm:text-base"
          >
            {t('heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.65, ease: ATELIER_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => navigate({ page: 'catalog', filter: 'all' })}
              className="group inline-flex items-center gap-3 border border-[#F2F2F2] bg-[#F2F2F2] px-7 py-3.5 font-editorial text-[11px] font-semibold text-[#0B0B0B] transition-colors duration-300 hover:bg-transparent hover:text-[#F2F2F2]"
            >
              <span>{t('heroCtaPrimary')}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'lookbook' })}
              className="inline-flex items-center gap-3 border border-[#444444] bg-[#0B0B0B]/70 px-7 py-3.5 font-editorial text-[11px] font-medium text-[#F2F2F2] backdrop-blur-sm transition-colors duration-300 hover:border-[#F2F2F2] hover:bg-[#151515]"
            >
              <span>{t('heroCtaSecondary')}</span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Isaac Sellam-style Scroll Down Trigger + Specs Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-atelier items-end justify-between px-4 pb-6 sm:px-8">
        <div className="hidden md:flex items-center gap-6 font-tech-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
          <span>CULATTA 1.4MM</span>
          <span className="h-3 w-px bg-[#282828]" />
          <span>WAXED LINEN 520G</span>
          <span className="h-3 w-px bg-[#282828]" />
          <span>LOOPWHEEL 540G</span>
        </div>

        <button
          type="button"
          onClick={scrollToManifesto}
          className="group mx-auto flex flex-col items-center gap-2 md:mx-0 focus:outline-none"
        >
          <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#B8B8B8] transition-colors group-hover:text-white">
            {t('scrollDown')}
          </span>
          <div className="relative h-8 w-px overflow-hidden bg-[#282828]">
            <div className="animate-scroll-drop absolute inset-x-0 top-0 h-4 bg-[#F2F2F2]" />
          </div>
          <ArrowDown className="h-3 w-3 text-[#9A9A9A]" strokeWidth={1.3} />
        </button>

        <div className="hidden md:block font-tech-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
          EDITION 00 // 10 OBJECTS
        </div>
      </div>
    </section>
  );
};
