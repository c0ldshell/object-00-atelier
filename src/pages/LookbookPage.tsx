import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { LOOKBOOK_ENTRIES } from '../data/lookbook';
import { getProductById } from '../data/products';
import { formatMoney } from '../data/countries';
import { useStore } from '../context/StoreContext';
import { AtelierReveal, ATELIER_EASE } from '../components/MotionPrimitives';
import { LookbookEntry } from '../types';

export const LookbookPage: React.FC = () => {
  const { lang, t, country, navigate, addToCart } = useStore();
  const [activeLook, setActiveLook] = useState<LookbookEntry | null>(null);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F2F2F2]">
      {/* Editorial Intro */}
      <div className="border-b border-[#282828] bg-[#121212] px-4 py-14 sm:px-8">
        <div className="mx-auto max-w-atelier">
          <span className="font-tech-mono text-[10px] tracking-[0.24em] text-[#8C8C8C]">
            ARCHIVE CAMPAIGN // 35MM MONOCHROME
          </span>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#F2F2F2] sm:text-4xl">
            FW26 — MONO-00 LOOKBOOK
          </h1>
          <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-[#9A9A9A]">
            {lang === 'ru'
              ? 'Серия студийных и архитектурных портретов первой коллекции OBJECT // 00. Нажмите на любой кадр, чтобы раскрыть состав образа и добавить вещи в корзину.'
              : 'Architectural campaign study for the inaugural OBJECT // 00 release. Select any frame to inspect garment composition and acquire pieces directly.'}
          </p>
        </div>
      </div>

      {/* Editorial Grid alternating wide/tall frames */}
      <div className="mx-auto max-w-atelier px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {LOOKBOOK_ENTRIES.map((look, idx) => (
            <AtelierReveal key={look.id} delay={idx * 0.08}>
              <article className="group flex flex-col border border-[#282828] bg-[#111111]">
                <div
                  onClick={() => setActiveLook(look)}
                  className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#151515]"
                >
                  <img
                    src={look.image}
                    alt={look.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4 border border-[#343434] bg-[#0B0B0B]/85 px-3 py-1 font-tech-mono text-[10px] tracking-[0.2em] text-[#E0E0E0]">
                    {look.code}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between border-t border-[#282828] p-6">
                  <div>
                    <p className="font-tech-mono text-[10px] tracking-[0.18em] text-[#7D7D7D]">
                      {look.location[lang]}
                    </p>
                    <h2 className="mt-2 font-editorial text-base font-semibold text-[#F2F2F2]">
                      {look.title[lang]}
                    </h2>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-[#A2A2A2]">
                      {look.caption[lang]}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#222222] pt-4">
                    <span className="font-tech-mono text-[10px] tracking-[0.16em] text-[#888888]">
                      [ {look.productIds.length} {t('productsCount')} ]
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveLook(look)}
                      className="inline-flex items-center gap-2 border border-[#383838] bg-[#161616] px-4 py-2 font-editorial text-[10px] text-[#F2F2F2] transition-colors hover:border-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#0B0B0B]"
                    >
                      <span>{t('shopTheLook')}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            </AtelierReveal>
          ))}
        </div>
      </div>

      {/* Shop The Look Drawer */}
      <AnimatePresence>
        {activeLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLook(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: ATELIER_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col border-l border-[#282828] bg-[#0E0E0E]"
            >
              <div className="flex items-center justify-between border-b border-[#282828] px-6 py-5">
                <div>
                  <span className="font-tech-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                    {activeLook.code}
                  </span>
                  <h3 className="mt-1 font-editorial text-sm font-semibold text-[#F2F2F2]">
                    {t('shopTheLook')}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLook(null)}
                  className="border border-[#282828] p-2 text-[#9A9A9A] hover:border-[#F2F2F2] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                {activeLook.productIds.map((pid) => {
                  const prod = getProductById(pid);
                  if (!prod) return null;
                  const defaultSize =
                    prod.sizes.find((s) => !prod.outOfStockSizes?.includes(s)) || prod.sizes[0];
                  return (
                    <div
                      key={prod.id}
                      className="flex gap-4 border border-[#242424] bg-[#141414] p-3"
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.name[lang]}
                        onClick={() => {
                          setActiveLook(null);
                          navigate({ page: 'product', slug: prod.slug });
                        }}
                        className="h-28 w-20 cursor-pointer object-cover border border-[#282828]"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <span className="font-tech-mono text-[9px] tracking-[0.16em] text-[#7D7D7D]">
                            {prod.sku}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveLook(null);
                              navigate({ page: 'product', slug: prod.slug });
                            }}
                            className="mt-0.5 block text-left font-editorial text-xs font-medium text-[#F2F2F2] hover:underline"
                          >
                            {prod.name[lang]}
                          </button>
                          <p className="mt-1 font-tech-mono text-xs text-[#DFDFDF]">
                            {formatMoney(prod.priceEur, country)}
                          </p>
                        </div>

                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveLook(null);
                              addToCart(prod.id, defaultSize, true);
                            }}
                            className="border border-[#F2F2F2] bg-[#F2F2F2] px-3 py-1.5 font-tech-mono text-[10px] font-medium tracking-[0.14em] text-[#0B0B0B] hover:bg-transparent hover:text-[#F2F2F2]"
                          >
                            + {t('bag')} [{defaultSize}]
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
