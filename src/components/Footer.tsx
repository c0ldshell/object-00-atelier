import React, { useEffect, useState } from 'react';
import { Globe, ArrowUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandPlaque } from './BrandMark';

export const Footer: React.FC = () => {
  const { lang, setLang, t, country, navigate, setOverlay } = useStore();
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-[#262626] bg-[#040404] text-[#9A9A9A]">
        {/* Architectural 1px-divided column grid (Balenciaga structural hairlines + Isaac Sellam #040404 dark finish) */}
        <div className="mx-auto max-w-atelier">
          <div className="grid grid-cols-1 divide-y divide-[#1E1E1E] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: Engraved Brand Plaque & Atelier Coordinates */}
            <div className="p-8 sm:p-10 lg:col-span-4">
              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                className="focus:outline-none"
              >
                <BrandPlaque size="md" />
              </button>
              <p className="mt-5 max-w-xs font-sans text-xs leading-relaxed text-[#858585]">
                {lang === 'ru'
                  ? 'Независимое ателье тёмного авангарда. Натуральная кожа растительного дубления, вощёный лён, тяжёлый трикотаж 540 г/м².'
                  : 'Independent dark artisanal clothing house. Vegetable-tanned culatta horsehide, cold-waxed linen, 540G loopwheel jersey.'}
              </p>
              <div className="mt-5 border-t border-[#1C1C1C] pt-4 font-tech-mono text-[10px] tracking-[0.18em] text-[#6E6E6E]">
                <p>RUE DE TURENNE 74, 75003 PARIS</p>
                <p className="mt-1">ATELIER@OBJECT00.COM · +33 1 42 78 00 14</p>
              </div>
            </div>

            {/* Column 1: Navigation */}
            <div className="p-8 sm:p-10 lg:col-span-3">
              <h3 className="font-editorial text-[11px] font-semibold text-[#F2F2F2]">
                {t('footerMenu')}
              </h3>
              <ul className="mt-5 space-y-2.5 font-tech-mono text-[11px] tracking-[0.14em]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'catalog', filter: 'all' })}
                    className="atelier-link hover:text-[#F2F2F2]"
                  >
                    {t('navNew')}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'catalog', filter: 'line-main' })}
                    className="atelier-link hover:text-[#F2F2F2]"
                  >
                    OBJECT // 00
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'catalog', filter: 'line-raw' })}
                    className="atelier-link hover:text-[#F2F2F2]"
                  >
                    00 // RAW
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'lookbook' })}
                    className="atelier-link hover:text-[#F2F2F2]"
                  >
                    {t('navLookbook')}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'lab' })}
                    className="atelier-link hover:text-[#F2F2F2]"
                  >
                    {t('navLab')}
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Shipping & Policies */}
            <div className="p-8 sm:p-10 lg:col-span-3">
              <h3 className="font-editorial text-[11px] font-semibold text-[#F2F2F2]">
                {t('footerPolicies')}
              </h3>
              <ul className="mt-5 space-y-2.5 font-tech-mono text-[11px] tracking-[0.14em]">
                <li>
                  <button
                    type="button"
                    onClick={() => setOverlay('country')}
                    className="atelier-link text-left hover:text-[#F2F2F2]"
                  >
                    {lang === 'ru'
                      ? 'МЕЖДУНАРОДНАЯ ДОСТАВКА DDP / DDU'
                      : 'WORLDWIDE DDP / DDU SHIPPING'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setOverlay('track')}
                    className="atelier-link hover:text-[#F2F2F2]"
                  >
                    {t('navTrack')}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'lab' })}
                    className="atelier-link text-left hover:text-[#F2F2F2]"
                  >
                    {lang === 'ru' ? 'РЕСТАВРАЦИЯ И ГАРАНТИЯ' : 'GARMENT REPAIR & PATINA CARE'}
                  </button>
                </li>
                <li className="text-[#6B6B6B]">
                  {lang === 'ru' ? 'ВОЗВРАТ В ТЕЧЕНИЕ 14 ДНЕЙ' : '14-DAY ARCHIVE RETURNS'}
                </li>
              </ul>
            </div>

            {/* Column 3: Region & Language Controls */}
            <div className="p-8 sm:p-10 lg:col-span-2">
              <h3 className="font-editorial text-[11px] font-semibold text-[#F2F2F2]">
                {t('footerAtelier')}
              </h3>
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setOverlay('country')}
                  className="flex w-full items-center justify-between border border-[#2A2A2A] bg-[#0B0B0B] px-3 py-2 font-tech-mono text-[10px] tracking-[0.14em] text-[#DFDFDF] transition-colors hover:border-[#777777]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="h-3 w-3 text-[#7A7A7A]" />
                    <span>
                      {country.code} [{country.symbol.trim()}]
                    </span>
                  </span>
                  <span className="text-[#7A7A7A]">EDIT</span>
                </button>

                <div className="grid grid-cols-2 gap-1 font-tech-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setLang('ru')}
                    className={`border py-1.5 transition-colors ${
                      lang === 'ru'
                        ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B] font-medium'
                        : 'border-[#242424] text-[#7D7D7D] hover:text-white'
                    }`}
                  >
                    РУССКИЙ
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`border py-1.5 transition-colors ${
                      lang === 'en'
                        ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B] font-medium'
                        : 'border-[#242424] text-[#7D7D7D] hover:text-white'
                    }`}
                  >
                    ENGLISH
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Production Signature Bar */}
        <div className="border-t border-[#1E1E1E] bg-[#060606] px-4 py-5 sm:px-8">
          <div className="mx-auto flex max-w-atelier flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="font-tech-mono text-[10px] tracking-[0.2em] text-[#7A7A7A]">
              {t('footerStatement')}
            </p>
            <p className="font-tech-mono text-[10px] tracking-[0.16em] text-[#5E5E5E]">
              © 2026 OBJECT // 00 — PARIS / TUSCANY
            </p>
          </div>
        </div>
      </footer>

      {/* Stark Back-to-Top Control (BBS-inspired, strict 0px architectural square) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`no-print fixed bottom-6 left-6 z-30 flex h-10 w-10 items-center justify-center border border-[#383838] bg-[#0B0B0B]/92 text-[#CCCCCC] backdrop-blur-sm transition-all duration-300 hover:border-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#0B0B0B] ${
          showBackTop ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-3'
        }`}
      >
        <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </>
  );
};
