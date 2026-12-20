import React from 'react';
import { Globe } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandPlaque } from './BrandMark';

export const Footer: React.FC = () => {
  const { lang, setLang, t, country, navigate, setOverlay } = useStore();

  return (
    <footer className="bg-[#040404] text-[#9A9A9A]">
      <div className="mx-auto max-w-atelier px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Engraved Brand Plaque & Atelier Coordinates */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="focus:outline-none"
            >
              <BrandPlaque size="md" />
            </button>
            <p className="mt-5 max-w-xs font-sans text-xs leading-relaxed text-[#7F7F7F]">
              {lang === 'ru'
                ? 'Независимое ателье тёмного авангарда. Натуральная кожа растительного дубления, вощёный лён, тяжёлый трикотаж 540 г/м².'
                : 'Independent dark artisanal clothing house. Vegetable-tanned culatta horsehide, cold-waxed linen, 540G loopwheel jersey.'}
            </p>
            <p className="mt-4 font-tech-mono text-[10px] tracking-[0.18em] text-[#666666]">
              RUE DE TURENNE 74, 75003 PARIS
              <br />
              ATELIER@OBJECT00.COM
            </p>
          </div>

          {/* Column 1: Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-editorial text-[11px] font-semibold text-[#F2F2F2]">
              {t('footerMenu')}
            </h3>
            <ul className="mt-4 space-y-2.5 font-tech-mono text-[11px] tracking-[0.14em]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'catalog', filter: 'all' })}
                  className="hover:text-[#F2F2F2]"
                >
                  {t('navNew')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'catalog', filter: 'line-main' })}
                  className="hover:text-[#F2F2F2]"
                >
                  OBJECT // 00
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'catalog', filter: 'line-raw' })}
                  className="hover:text-[#F2F2F2]"
                >
                  00 // RAW
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'lookbook' })}
                  className="hover:text-[#F2F2F2]"
                >
                  {t('navLookbook')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'lab' })}
                  className="hover:text-[#F2F2F2]"
                >
                  {t('navLab')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Shipping & Policies */}
          <div className="lg:col-span-3">
            <h3 className="font-editorial text-[11px] font-semibold text-[#F2F2F2]">
              {t('footerPolicies')}
            </h3>
            <ul className="mt-4 space-y-2.5 font-tech-mono text-[11px] tracking-[0.14em]">
              <li>
                <button
                  type="button"
                  onClick={() => setOverlay('country')}
                  className="hover:text-[#F2F2F2]"
                >
                  {lang === 'ru' ? 'МЕЖДУНАРОДНАЯ ДОСТАВКА DDP / DDU' : 'WORLDWIDE DDP / DDU SHIPPING'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setOverlay('track')}
                  className="hover:text-[#F2F2F2]"
                >
                  {t('navTrack')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'lab' })}
                  className="hover:text-[#F2F2F2]"
                >
                  {lang === 'ru' ? 'РЕСТАВРАЦИЯ И ГАРАНТИЯ' : 'GARMENT REPAIR & PATINA CARE'}
                </button>
              </li>
              <li className="text-[#666666]">
                {lang === 'ru' ? 'ВОЗВРАТ В ТЕЧЕНИЕ 14 ДНЕЙ' : '14-DAY ARCHIVE RETURNS'}
              </li>
            </ul>
          </div>

          {/* Column 3: Region & Language Controls */}
          <div className="lg:col-span-2">
            <h3 className="font-editorial text-[11px] font-semibold text-[#F2F2F2]">
              {t('footerAtelier')}
            </h3>
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => setOverlay('country')}
                className="flex w-full items-center justify-between border border-[#242424] bg-[#0B0B0B] px-3 py-2 font-tech-mono text-[10px] tracking-[0.14em] text-[#DFDFDF] hover:border-[#666666]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-3 w-3 text-[#7A7A7A]" />
                  <span>
                    {country.code} [{country.symbol.trim()}]
                  </span>
                </span>
                <span>EDIT</span>
              </button>

              <div className="grid grid-cols-2 gap-1 font-tech-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setLang('ru')}
                  className={`border py-1.5 ${
                    lang === 'ru'
                      ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B]'
                      : 'border-[#242424] text-[#7D7D7D] hover:text-white'
                  }`}
                >
                  РУССКИЙ
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`border py-1.5 ${
                    lang === 'en'
                      ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B]'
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

      {/* Bottom Production Signature Bar (Isaac Sellam Sub-Footer) */}
      <div className="border-t border-[#1E1E1E] bg-[#060606] px-4 py-5 sm:px-8">
        <div className="mx-auto flex max-w-atelier flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-tech-mono text-[10px] tracking-[0.2em] text-[#787878]">
            {t('footerStatement')}
          </p>
          <p className="font-tech-mono text-[10px] tracking-[0.16em] text-[#585858]">
            © 2026 OBJECT // 00 — ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
};
