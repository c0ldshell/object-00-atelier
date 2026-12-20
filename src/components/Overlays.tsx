import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Globe, Check, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { COUNTRIES, formatMoney, getCountryByCode } from '../data/countries';
import { ATELIER_EASE } from './MotionPrimitives';
import { OrderReceipt } from '../types';

const POPULAR_QUERIES = {
  en: ['HORSEHIDE', 'PLOMB', '540G', 'BOOT', 'WAXED'],
  ru: ['КОЖА', 'PLOMB', '540G', 'БОТИНКИ', 'ЛЁН'],
};

export const Overlays: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    country,
    setCountryCode,
    overlay,
    setOverlay,
    navigate,
    recentOrders,
  } = useStore();

  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [trackCode, setTrackCode] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<OrderReceipt | null>(null);
  const [trackError, setTrackError] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.en.toLowerCase().includes(q) ||
        p.name.ru.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.material.en.toLowerCase().includes(q) ||
        p.material.ru.toLowerCase().includes(q) ||
        p.colorName.en.toLowerCase().includes(q) ||
        p.colorName.ru.toLowerCase().includes(q) ||
        p.line.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredCountries = useMemo(() => {
    const q = countryFilter.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.en.toLowerCase().includes(q) ||
        c.name.ru.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.currency.toLowerCase().includes(q)
    );
  }, [countryFilter]);

  const handleTrackLookup = async (codeOverride?: string) => {
    const target = (codeOverride ?? trackCode).trim().toUpperCase();
    if (!target) return;
    setTrackError(false);
    setTrackedOrder(null);
    const localMatch = recentOrders.find((o) => o.orderNumber.toUpperCase() === target);
    if (localMatch) {
      setTrackedOrder(localMatch);
      return;
    }
    if (window.location.protocol === 'file:') {
      setTrackError(true);
      return;
    }
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(target)}`);
      if (!res.ok) {
        setTrackError(true);
        return;
      }
      const data: OrderReceipt = await res.json();
      setTrackedOrder(data);
    } catch {
      setTrackError(true);
    }
  };

  return (
    <>
      {/* 1. LEFT SLIDE-OUT MENU DRAWER (Rick Owens + BBS World Architecture) */}
      <AnimatePresence>
        {overlay === 'menu' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOverlay(null)}
            className="fixed inset-0 z-50 flex justify-start bg-black/75 backdrop-blur-sm"
          >
            <motion.nav
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.42, ease: ATELIER_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto border-r border-[#2C2C2C] bg-[#0B0B0B] p-6 text-[#F2F2F2]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#282828] pb-4">
                  <span className="font-editorial text-xs font-semibold tracking-[0.22em]">
                    OBJECT // 00
                  </span>
                  <button
                    type="button"
                    onClick={() => setOverlay(null)}
                    className="border border-[#2C2C2C] p-2 text-[#9A9A9A] hover:border-[#F2F2F2] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Shop Section */}
                <div className="mt-6">
                  <span className="font-tech-mono text-[9px] tracking-[0.22em] text-[#757575]">
                    01 // STOREFRONT
                  </span>
                  <div className="mt-3 flex flex-col border-t border-[#222222]">
                    {[
                      { label: t('navNew'), filter: 'all' },
                      { label: t('navMainline'), filter: 'line-main' },
                      { label: t('navDiffusion'), filter: 'line-raw' },
                      { label: t('navLeather'), filter: 'leather' },
                      { label: t('navOuterwear'), filter: 'outerwear' },
                      { label: t('navJersey'), filter: 'jersey' },
                      { label: t('navBottoms'), filter: 'bottoms-footwear' },
                    ].map((item) => (
                      <button
                        key={item.filter}
                        type="button"
                        onClick={() => navigate({ page: 'catalog', filter: item.filter })}
                        className="flex items-center justify-between border-b border-[#1E1E1E] py-3 text-left font-editorial text-xs text-[#DFDFDF] transition-colors hover:pl-1.5 hover:text-white"
                      >
                        <span>{item.label}</span>
                        <span className="font-tech-mono text-[10px] text-[#5E5E5E]">→</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brand World Section */}
                <div className="mt-7">
                  <span className="font-tech-mono text-[9px] tracking-[0.22em] text-[#757575]">
                    02 // ATELIER & WORLD
                  </span>
                  <div className="mt-3 flex flex-col border-t border-[#222222]">
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'lookbook' })}
                      className="flex items-center justify-between border-b border-[#1E1E1E] py-3 text-left font-editorial text-xs text-[#DFDFDF] transition-all hover:pl-1.5 hover:text-white"
                    >
                      <span>{t('navLookbook')}</span>
                      <span className="font-tech-mono text-[10px] text-[#5E5E5E]">FW26</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'lab' })}
                      className="flex items-center justify-between border-b border-[#1E1E1E] py-3 text-left font-editorial text-xs text-[#DFDFDF] transition-all hover:pl-1.5 hover:text-white"
                    >
                      <span>{t('navLab')}</span>
                      <span className="font-tech-mono text-[10px] text-[#5E5E5E]">PROCESS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOverlay('track')}
                      className="flex items-center justify-between border-b border-[#1E1E1E] py-3 text-left font-editorial text-xs text-[#DFDFDF] transition-all hover:pl-1.5 hover:text-white"
                    >
                      <span>{t('navTrack')}</span>
                      <span className="font-tech-mono text-[10px] text-[#5E5E5E]">REGISTRY</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Controls: Language + Country */}
              <div className="mt-8 space-y-3 border-t border-[#282828] pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-tech-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                    LANGUAGE
                  </span>
                  <div className="flex gap-1 font-tech-mono text-[10px]">
                    <button
                      type="button"
                      onClick={() => setLang('ru')}
                      className={`border px-2.5 py-1 ${
                        lang === 'ru'
                          ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B]'
                          : 'border-[#282828] text-[#8A8A8A]'
                      }`}
                    >
                      RU
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`border px-2.5 py-1 ${
                        lang === 'en'
                          ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B]'
                          : 'border-[#282828] text-[#8A8A8A]'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOverlay('country')}
                  className="flex w-full items-center justify-between border border-[#282828] bg-[#131313] px-3.5 py-2.5 font-tech-mono text-[10px] tracking-[0.14em] text-[#DFDFDF] hover:border-[#F2F2F2]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 text-[#8A8A8A]" />
                    <span>
                      {country.name[lang]} ({country.currency})
                    </span>
                  </span>
                  <span className="text-[#8A8A8A]">CHANGE</span>
                </button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. FULL-WIDTH TOP SEARCH OVERLAY (Balenciaga Brutalist Bar + Most Searched Chips) */}
      <AnimatePresence>
        {overlay === 'search' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOverlay(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.38, ease: ATELIER_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full border-b border-[#343434] bg-[#0B0B0B] px-4 py-8 sm:px-8"
            >
              <div className="mx-auto max-w-atelier">
                <div className="flex items-center gap-4 border-b border-[#383838] pb-4">
                  <Search className="h-5 w-5 text-[#8C8C8C]" strokeWidth={1.4} />
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    className="flex-1 bg-transparent font-tech-mono text-sm tracking-[0.14em] text-[#F2F2F2] placeholder:text-[#5E5E5E] focus:outline-none uppercase"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="font-tech-mono text-[10px] tracking-[0.16em] text-[#8C8C8C] hover:text-white"
                    >
                      CLEAR
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOverlay(null)}
                    className="border border-[#2C2C2C] p-2 text-[#9A9A9A] hover:border-[#F2F2F2] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Popular Search Chips (Balenciaga "Most Searched" reference) */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="font-tech-mono text-[9px] tracking-[0.2em] text-[#6E6E6E]">
                    {lang === 'ru' ? 'ЧАСТЫЕ ЗАПРОСЫ:' : 'INDEX TAGS:'}
                  </span>
                  {POPULAR_QUERIES[lang].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="border border-[#282828] bg-[#131313] px-2.5 py-1 font-tech-mono text-[10px] tracking-[0.14em] text-[#BDBDBD] transition-colors hover:border-[#F2F2F2] hover:text-white"
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  {searchResults.length === 0 ? (
                    <p className="py-8 text-center font-tech-mono text-xs tracking-[0.18em] text-[#7D7D7D]">
                      {t('searchNoResults')}
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {searchResults.slice(0, 4).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => navigate({ page: 'product', slug: p.slug })}
                          className="group border border-[#242424] bg-[#121212] text-left transition-colors hover:border-[#F2F2F2]"
                        >
                          <div className="aspect-[3/4] overflow-hidden bg-[#151515]">
                            <img
                              src={p.images[0]}
                              alt={p.name[lang]}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="p-3">
                            <p className="font-tech-mono text-[9px] text-[#7D7D7D]">{p.sku}</p>
                            <p className="mt-0.5 line-clamp-1 font-editorial text-[11px] text-[#F2F2F2]">
                              {p.name[lang]}
                            </p>
                            <p className="mt-1 font-tech-mono text-[11px] text-[#CCCCCC]">
                              {formatMoney(p.priceEur, country)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. INTERNATIONAL COUNTRY / CURRENCY / CUSTOMS SELECTOR MODAL WITH LIVE FILTER */}
      <AnimatePresence>
        {overlay === 'country' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOverlay(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.32, ease: ATELIER_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[86vh] w-full max-w-3xl flex-col border border-[#343434] bg-[#0E0E0E]"
            >
              <div className="flex items-start justify-between border-b border-[#282828] p-6">
                <div>
                  <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#8E8E8E]">
                    GLOBAL DISPATCH MATRIX // 12 DESTINATIONS
                  </span>
                  <h3 className="mt-1 font-editorial text-lg font-semibold text-[#F2F2F2]">
                    {t('countryModalTitle')}
                  </h3>
                  <p className="mt-1.5 font-sans text-xs text-[#9A9A9A]">{t('countryModalDesc')}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOverlay(null)}
                  className="border border-[#2C2C2C] p-2 text-[#9A9A9A] hover:border-[#F2F2F2] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Country quick filter */}
              <div className="border-b border-[#242424] bg-[#121212] px-6 py-3">
                <div className="flex items-center gap-2.5 border border-[#2C2C2C] bg-[#0B0B0B] px-3 py-2">
                  <Search className="h-3.5 w-3.5 text-[#757575]" />
                  <input
                    type="text"
                    value={countryFilter}
                    onChange={(e) => setCountryFilter(e.target.value)}
                    placeholder={
                      lang === 'ru'
                        ? 'ФИЛЬТР СТРАНЫ ИЛИ ВАЛЮТЫ (НАПР. EUR, США, ЯПОНИЯ)...'
                        : 'FILTER COUNTRY OR CURRENCY (E.G. EUR, JAPAN, USD)...'
                    }
                    className="flex-1 bg-transparent font-tech-mono text-[11px] tracking-[0.12em] text-[#F2F2F2] placeholder:text-[#5E5E5E] focus:outline-none uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCountries.map((c) => {
                  const active = c.code === country.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setCountryCode(c.code);
                        setCountryFilter('');
                        setOverlay(null);
                      }}
                      className={`flex flex-col justify-between border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#F2F2F2] bg-[#181818]'
                          : 'border-[#242424] bg-[#121212] hover:border-[#5C5C5C]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-editorial text-xs text-[#F2F2F2]">{c.name[lang]}</span>
                        {active && <Check className="h-3.5 w-3.5 flex-shrink-0 text-white" />}
                      </div>
                      <p className="mt-1 font-tech-mono text-[9px] text-[#787878]">
                        {c.shippingOptions[0].transitDays[lang]}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between font-tech-mono text-[10px] text-[#9A9A9A]">
                        <span>
                          {c.currency} ({c.symbol.trim()})
                        </span>
                        <span className="border border-[#303030] px-1.5 py-0.5 text-[9px] text-[#DFDFDF]">
                          {c.customsRegime === 'EU_INCLUDED' ? 'EU VAT' : c.customsRegime}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. ORDER TRACKING & REGISTRY LOOKUP MODAL */}
      <AnimatePresence>
        {overlay === 'track' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOverlay(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.32, ease: ATELIER_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl border border-[#343434] bg-[#0E0E0E] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#282828] pb-4">
                <div className="flex items-center gap-2.5">
                  <Package className="h-4 w-4 text-[#9A9A9A]" />
                  <h3 className="font-editorial text-sm font-semibold text-[#F2F2F2]">
                    {t('trackTitle')}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOverlay(null)}
                  className="border border-[#2C2C2C] p-2 text-[#9A9A9A] hover:border-[#F2F2F2] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex gap-2">
                <input
                  type="text"
                  value={trackCode}
                  onChange={(e) => setTrackCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleTrackLookup();
                  }}
                  placeholder={t('trackPlaceholder')}
                  className="flex-1 border border-[#2C2C2C] bg-[#0B0B0B] px-3.5 py-3 font-tech-mono text-xs tracking-[0.12em] text-[#F2F2F2] placeholder:text-[#5C5C5C] focus:border-[#F2F2F2] focus:outline-none uppercase"
                />
                <button
                  type="button"
                  onClick={() => handleTrackLookup()}
                  className="border border-[#F2F2F2] bg-[#F2F2F2] px-5 py-3 font-editorial text-[11px] font-semibold text-[#0B0B0B] hover:bg-transparent hover:text-[#F2F2F2]"
                >
                  {t('trackBtn')}
                </button>
              </div>

              {recentOrders.length > 0 && (
                <div className="mt-4">
                  <span className="font-tech-mono text-[9px] tracking-[0.18em] text-[#7D7D7D]">
                    {lang === 'ru' ? 'ВАШИ НЕДАВНИЕ ЗАКАЗЫ:' : 'RECENT SESSION ORDERS:'}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {recentOrders.map((o) => (
                      <button
                        key={o.orderNumber}
                        type="button"
                        onClick={() => {
                          setTrackCode(o.orderNumber);
                          handleTrackLookup(o.orderNumber);
                        }}
                        className="border border-[#2C2C2C] bg-[#141414] px-2.5 py-1 font-tech-mono text-[10px] text-[#DFDFDF] hover:border-[#F2F2F2]"
                      >
                        {o.orderNumber}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {trackError && (
                <p className="mt-4 border border-[#C92A2A] bg-[#1A0E0E] p-3 font-tech-mono text-[10px] tracking-[0.14em] text-[#F2F2F2]">
                  {t('trackNotFound')}
                </p>
              )}

              {trackedOrder && (
                <div className="mt-5 border border-[#282828] bg-[#131313] p-4 font-tech-mono text-[11px]">
                  <div className="flex items-center justify-between border-b border-[#242424] pb-2.5">
                    <span className="text-white">{trackedOrder.orderNumber}</span>
                    <span className="border border-[#383838] bg-[#0B0B0B] px-2 py-0.5 text-[9px] text-[#F2F2F2]">
                      {trackedOrder.status}
                    </span>
                  </div>
                  <p className="mt-3 text-[#B8B8B8]">
                    {trackedOrder.shippingCarrier} · {trackedOrder.transitEstimate[lang]}
                  </p>
                  <p className="mt-1 text-[#8C8C8C]">
                    {trackedOrder.customer.city},{' '}
                    {getCountryByCode(trackedOrder.customer.countryCode).name[lang]}
                  </p>
                  <div className="mt-3 flex justify-between border-t border-[#242424] pt-2.5 text-white">
                    <span>{trackedOrder.items.length} OBJECTS</span>
                    <span>
                      {formatMoney(
                        trackedOrder.quote.totalEur,
                        getCountryByCode(trackedOrder.customer.countryCode)
                      )}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
