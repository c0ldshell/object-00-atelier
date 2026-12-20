import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { formatMoney } from '../data/countries';
import { ATELIER_EASE } from './MotionPrimitives';

function getParisTimeString(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Paris',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '14:00:00';
  }
}

export const Hero: React.FC = () => {
  const { lang, t, country, navigate } = useStore();
  const { scrollY } = useScroll();
  const [parisTime, setParisTime] = useState<string>(() => getParisTimeString());

  useEffect(() => {
    const id = window.setInterval(() => setParisTime(getParisTimeString()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const imgY = useTransform(scrollY, [0, 800], ['0%', '14%']);
  const imgScale = useTransform(scrollY, [0, 800], [1.03, 1.13]);
  const textOpacity = useTransform(scrollY, [0, 560], [1, 0]);
  const textY = useTransform(scrollY, [0, 560], ['0%', '12%']);

  const flagship = PRODUCTS[0];

  const scrollToManifesto = () => {
    const el = document.getElementById('atelier-manifesto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative flex min-h-[85vh] w-full flex-col justify-between overflow-hidden border-b border-[#282828] bg-[#0B0B0B]">
      {/* Full-bleed Monochrome Macro Horsehide Leather Backdrop with Scroll Parallax */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/hero-leather-macro.jpg"
          alt="OBJECT // 00 — Vegetable-Tanned Horsehide Macro"
          className="h-full w-full object-cover object-center brightness-[0.66] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/35 to-[#000000]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/80 via-[#0B0B0B]/25 to-[#0B0B0B]/45" />
      </motion.div>

      {/* Subtle 35mm film grain */}
      <div className="film-grain absolute inset-0 z-[1]" />

      {/* Architectural Corner Registration Marks (+) */}
      <span className="pointer-events-none absolute left-4 top-4 z-10 font-tech-mono text-[11px] text-[#5E5E5E] sm:left-6">
        +
      </span>
      <span className="pointer-events-none absolute right-4 top-4 z-10 font-tech-mono text-[11px] text-[#5E5E5E] sm:right-6">
        +
      </span>

      {/* Top Architectural Telemetry Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-atelier items-center justify-between px-4 pt-7 sm:px-8">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: ATELIER_EASE }}
          className="flex items-center gap-3 font-tech-mono text-[10px] tracking-[0.2em] text-[#C8C8C8]"
        >
          <span className="inline-block h-1.5 w-1.5 bg-[#C92A2A]" />
          <span>{t('heroEyebrow')}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: ATELIER_EASE }}
          className="hidden sm:flex items-center gap-4 font-tech-mono text-[10px] tracking-[0.18em] text-[#949494]"
        >
          <span>48°51&apos;N 02°21&apos;E</span>
          <span className="h-2.5 w-px bg-[#333333]" />
          <span>PARIS {parisTime} CET</span>
        </motion.div>
      </div>

      {/* Center Editorial Content + Floating Flagship Object Reference Card */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 mx-auto grid w-full max-w-atelier grid-cols-1 items-end gap-10 px-4 py-14 sm:px-8 md:py-20 lg:grid-cols-12"
      >
        <div className="lg:col-span-8">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.18, ease: ATELIER_EASE }}
              className="font-editorial text-4xl font-semibold leading-[1.05] text-[#F2F2F2] sm:text-6xl lg:text-[66px]"
            >
              {t('heroTitle')}
            </motion.h1>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, delay: 0.36, ease: ATELIER_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="my-7 h-px w-48 bg-[#525252]"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease: ATELIER_EASE }}
            className="max-w-xl font-sans text-sm leading-relaxed text-[#D0D0D0] sm:text-base"
          >
            {t('heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: ATELIER_EASE }}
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
              className="inline-flex items-center gap-3 border border-[#484848] bg-[#0B0B0B]/75 px-7 py-3.5 font-editorial text-[11px] font-medium text-[#F2F2F2] backdrop-blur-sm transition-colors duration-300 hover:border-[#F2F2F2] hover:bg-[#151515]"
            >
              <span>{t('heroCtaSecondary')}</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom-Right Featured Object Spec Card connecting macro texture directly to Flagship Jacket */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.62, ease: ATELIER_EASE }}
          className="hidden lg:block lg:col-span-4 lg:justify-self-end"
        >
          <button
            type="button"
            onClick={() => navigate({ page: 'product', slug: flagship.slug })}
            className="group flex w-[310px] items-stretch border border-[#343434] bg-[#0B0B0B]/88 text-left backdrop-blur-md transition-colors duration-300 hover:border-[#F2F2F2]"
          >
            <div className="w-24 flex-shrink-0 overflow-hidden border-r border-[#282828] bg-[#151515]">
              <img
                src={flagship.images[0]}
                alt={flagship.name[lang]}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-3.5">
              <div>
                <div className="flex items-center justify-between font-tech-mono text-[9px] tracking-[0.16em] text-[#8E8E8E]">
                  <span>{flagship.sku}</span>
                  <span className="text-[#E04444]">ED. {flagship.editionSize}</span>
                </div>
                <p className="mt-1.5 font-editorial text-[11px] font-medium leading-snug text-[#F2F2F2]">
                  {flagship.name[lang]}
                </p>
                <p className="mt-1 font-tech-mono text-[10px] text-[#888888]">
                  {flagship.weightSpec[lang]}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#242424] pt-2 font-tech-mono text-[11px] text-[#F2F2F2]">
                <span>{formatMoney(flagship.priceEur, country)}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9A9A9A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
            </div>
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Isaac Sellam-style Scroll Down Trigger + Specs Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-atelier items-end justify-between px-4 pb-6 sm:px-8">
        <div className="hidden md:flex items-center gap-6 font-tech-mono text-[10px] tracking-[0.18em] text-[#929292]">
          <span>CULATTA 1.4MM</span>
          <span className="h-3 w-px bg-[#2D2D2D]" />
          <span>WAXED LINEN 520G</span>
          <span className="h-3 w-px bg-[#2D2D2D]" />
          <span>LOOPWHEEL 540G</span>
        </div>

        <button
          type="button"
          onClick={scrollToManifesto}
          className="group mx-auto flex flex-col items-center gap-2 md:mx-0 focus:outline-none"
        >
          <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#C4C4C4] transition-colors group-hover:text-white">
            {t('scrollDown')}
          </span>
          <div className="relative h-8 w-px overflow-hidden bg-[#2E2E2E]">
            <div className="animate-scroll-drop absolute inset-x-0 top-0 h-4 bg-[#F2F2F2]" />
          </div>
          <ArrowDown className="h-3 w-3 text-[#9A9A9A]" strokeWidth={1.3} />
        </button>

        <div className="hidden md:block font-tech-mono text-[10px] tracking-[0.18em] text-[#929292]">
          EDITION 00 // 10 OBJECTS
        </div>
      </div>
    </section>
  );
};
