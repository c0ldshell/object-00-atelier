import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Ruler,
  Plus,
  Minus,
  Globe,
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Check,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { formatMoney } from '../data/countries';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ATELIER_EASE } from '../components/MotionPrimitives';

export const ProductDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, t, country, navigate, addToCart, wishlist, toggleWishlist, setOverlay } = useStore();
  const product = getProductBySlug(slug) || PRODUCTS[0];

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>('construction');
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const firstAvailable = product.sizes.find((s) => !product.outOfStockSizes?.includes(s)) || '';
    setSelectedSize(firstAvailable);
    setSizeError(false);
    setJustAdded(false);
    setOpenAccordion('construction');
    setLightboxIdx(null);
  }, [product.id]);

  // Keyboard controls for Lightbox & Measurements modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
        setShowMeasurements(false);
      }
      if (lightboxIdx !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % product.images.length));
        } else if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) =>
            prev === null ? null : (prev - 1 + product.images.length) % product.images.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, product.images.length]);

  const isSaved = wishlist.includes(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = (goCheckout = false) => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    addToCart(product.id, selectedSize, !goCheckout);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
    if (goCheckout) {
      navigate({ page: 'checkout' });
    }
  };

  const scrollToFrame = (idx: number) => {
    const el = document.getElementById(`pdp-frame-${idx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F2F2F2]">
      {/* Breadcrumb bar */}
      <div className="border-b border-[#282828] bg-[#101010] px-4 py-3 sm:px-8">
        <div className="mx-auto flex max-w-atelier items-center justify-between">
          <button
            type="button"
            onClick={() => navigate({ page: 'catalog', filter: 'all' })}
            className="inline-flex items-center gap-2 font-tech-mono text-[10px] tracking-[0.18em] text-[#9A9A9A] transition-colors hover:text-[#F2F2F2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t('checkoutBack')}</span>
          </button>
          <span className="font-tech-mono text-[10px] tracking-[0.18em] text-[#757575]">
            {product.line} / {product.sku}
          </span>
        </div>
      </div>

      {/* Main Split: Left Vertical Editorial Gallery + Right Sticky Spec & Purchase Column */}
      <div className="mx-auto grid max-w-atelier grid-cols-1 border-b border-[#282828] lg:grid-cols-12">
        {/* Left: Thumbnail Strip + Vertical Full-Size Images (7 cols) */}
        <div className="border-b border-[#282828] bg-[#0E0E0E] p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
          {/* Quick Frame Jump Strip */}
          {product.images.length > 1 && (
            <div className="mb-4 flex items-center gap-2">
              {product.images.map((thumb, idx) => (
                <button
                  key={thumb}
                  type="button"
                  onClick={() => scrollToFrame(idx)}
                  className="group relative h-16 w-12 overflow-hidden border border-[#2C2C2C] bg-[#151515] transition-colors hover:border-[#F2F2F2]"
                >
                  <img
                    src={thumb}
                    alt={`Frame ${idx + 1}`}
                    className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
                  />
                  <span className="absolute bottom-0 right-0 bg-[#0B0B0B]/85 px-1 font-tech-mono text-[8px] text-[#CCCCCC]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
              <span className="ml-auto font-tech-mono text-[9px] tracking-[0.18em] text-[#737373]">
                {lang === 'ru' ? 'НАЖМИТЕ НА ФОТО ДЛЯ УВЕЛИЧЕНИЯ' : 'CLICK ANY FRAME TO ZOOM'}
              </span>
            </div>
          )}

          <div className="flex flex-col gap-3">
            {product.images.map((img, idx) => (
              <motion.div
                id={`pdp-frame-${idx}`}
                key={img}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: ATELIER_EASE }}
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden border border-[#222222] bg-[#151515]"
              >
                <img
                  src={img}
                  alt={`${product.name[lang]} — view ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-3 left-3 border border-[#2C2C2C] bg-[#0B0B0B]/85 px-2.5 py-1 font-tech-mono text-[9px] tracking-[0.18em] text-[#B8B8B8]">
                  FRAME 0{idx + 1} / 0{product.images.length}
                </div>
                <div className="absolute bottom-3 right-3 border border-[#2C2C2C] bg-[#0B0B0B]/85 p-1.5 text-[#B8B8B8] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Sticky Spec & Buy Column (5 cols) */}
        <div className="p-6 sm:p-10 lg:col-span-5">
          <div className="lg:sticky lg:top-[116px]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#8E8E8E]">
                {product.line} // {product.sku}
              </span>
              <span className="border border-[#323232] bg-[#151515] px-2 py-0.5 font-tech-mono text-[9px] tracking-[0.16em] text-[#E0E0E0]">
                EDITION OF {product.editionSize}
              </span>
            </div>

            <h1 className="mt-3 font-editorial text-2xl font-semibold leading-tight text-[#F2F2F2] sm:text-3xl">
              {product.name[lang]}
            </h1>
            <p className="mt-1.5 font-tech-mono text-[11px] tracking-[0.14em] text-[#9A9A9A]">
              {product.subtitle[lang]}
            </p>

            {/* Price + Country Customs Status */}
            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-y border-[#282828] py-4">
              <div>
                <p className="font-tech-mono text-2xl tracking-[0.06em] text-[#F2F2F2]">
                  {formatMoney(product.priceEur, country)}
                </p>
                <p className="mt-1 font-tech-mono text-[10px] tracking-[0.14em] text-[#888888]">
                  {country.customsRegime === 'DDP'
                    ? t('ddpBadge')
                    : country.customsRegime === 'EU_INCLUDED'
                      ? t('euBadge')
                      : t('dduBadge')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOverlay('country')}
                className="inline-flex items-center gap-1.5 border border-[#2E2E2E] px-2.5 py-1.5 font-tech-mono text-[10px] tracking-[0.14em] text-[#CCCCCC] transition-colors hover:border-[#F2F2F2] hover:text-white"
              >
                <Globe className="h-3 w-3" />
                <span>
                  {country.name[lang]} ({country.currency})
                </span>
              </button>
            </div>

            {/* Technical Spec Ledger */}
            <div className="mt-5 grid grid-cols-2 border border-[#282828] bg-[#121212] font-tech-mono text-[10px]">
              <div className="border-b border-r border-[#282828] p-3">
                <span className="block text-[#707070]">{lang === 'ru' ? 'ОТТЕНОК' : 'COLORWAY'}</span>
                <span className="mt-1 block text-[#E2E2E2]">{product.colorName[lang]}</span>
              </div>
              <div className="border-b border-[#282828] p-3">
                <span className="block text-[#707070]">{lang === 'ru' ? 'ПЛОТНОСТЬ / ВЕС' : 'WEIGHT / GAUGE'}</span>
                <span className="mt-1 block text-[#E2E2E2]">{product.weightSpec[lang]}</span>
              </div>
              <div className="border-r border-[#282828] p-3">
                <span className="block text-[#707070]">{lang === 'ru' ? 'ПРОИСХОЖДЕНИЕ' : 'ORIGIN'}</span>
                <span className="mt-1 block text-[#E2E2E2]">{product.origin[lang]}</span>
              </div>
              <div className="p-3">
                <span className="block text-[#707070]">HS CODE</span>
                <span className="mt-1 block text-[#E2E2E2]">{product.hsCode}</span>
              </div>
            </div>

            {/* Editorial Description + Authentic Atelier Fit Note */}
            <p className="mt-6 font-sans text-sm leading-relaxed text-[#CCCCCC]">
              {product.description[lang]}
            </p>
            <p className="mt-3 font-tech-mono text-[10px] tracking-[0.14em] text-[#808080]">
              {product.category === 'footwear'
                ? lang === 'ru'
                  ? 'ПОСАДКА: СООТВЕТСТВУЕТ EU РАЗМЕРУ. КОЛОДКА РАЗНАШИВАЕТСЯ ПО СТОПЕ.'
                  : 'FIT NOTE: TRUE TO EU SIZING. HORSEHIDE UPPER MOLDS TO FOOT.'
                : lang === 'ru'
                  ? 'ПОСАДКА: РОСТ МОДЕЛИ 187 СМ, НА МОДЕЛИ РАЗМЕР 48 / M.'
                  : 'FIT NOTE: MODEL IS 187 CM WEARING SIZE 48 / M. ANATOMICAL FIT.'}
            </p>

            {/* Size Selector */}
            <div className="mt-7">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-tech-mono text-[10px] tracking-[0.18em] text-[#9A9A9A]">
                  {t('selectSize')} {selectedSize ? `[ ${selectedSize} ]` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => setShowMeasurements(true)}
                  className="inline-flex items-center gap-1.5 font-tech-mono text-[10px] tracking-[0.16em] text-[#CCCCCC] underline underline-offset-4 hover:text-white"
                >
                  <Ruler className="h-3 w-3" />
                  <span>{t('sizeGuide')}</span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {product.sizes.map((sz) => {
                  const soldOut = product.outOfStockSizes?.includes(sz);
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={soldOut}
                      onClick={() => {
                        setSelectedSize(sz);
                        setSizeError(false);
                      }}
                      className={`border py-2.5 font-tech-mono text-xs tracking-[0.14em] transition-colors ${
                        soldOut
                          ? 'cursor-not-allowed border-[#222222] bg-[#0E0E0E] text-[#454545] line-through'
                          : active
                            ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B] font-semibold'
                            : 'border-[#2E2E2E] bg-[#141414] text-[#DFDFDF] hover:border-[#888888]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {sizeError && (
                <p className="mt-2 font-tech-mono text-[10px] tracking-[0.16em] text-[#E04444]">
                  {t('selectSize')}
                </p>
              )}
            </div>

            {/* Primary CTAs */}
            <div className="mt-6 space-y-2.5">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => handleAdd(false)}
                  className="flex flex-1 items-center justify-center gap-2 border border-[#F2F2F2] bg-[#F2F2F2] py-4 font-editorial text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-transparent hover:text-[#F2F2F2]"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>{t('addedToBag')}</span>
                    </>
                  ) : (
                    <span>
                      {t('addToBag')} — {formatMoney(product.priceEur, country)}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={t('saveToArchive')}
                  className={`flex w-14 items-center justify-center border transition-colors ${
                    isSaved
                      ? 'border-[#C92A2A] bg-[#191010] text-[#E04444]'
                      : 'border-[#2E2E2E] bg-[#141414] text-[#CCCCCC] hover:border-[#F2F2F2] hover:text-white'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#C92A2A]' : ''}`} strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(true)}
                className="w-full border border-[#343434] bg-[#121212] py-3 font-tech-mono text-[10px] tracking-[0.2em] text-[#D8D8D8] transition-colors hover:border-[#F2F2F2] hover:text-white"
              >
                {lang === 'ru'
                  ? `БЫСТРОЕ ОФОРМЛЕНИЕ В ${country.name.ru.toUpperCase()} →`
                  : `EXPRESS CHECKOUT TO ${country.name.en.toUpperCase()} →`}
              </button>
            </div>

            {/* Dispatch Timing Micro-bar */}
            <div className="mt-4 flex items-center justify-between border border-[#222222] bg-[#0F0F0F] px-3.5 py-2.5 font-tech-mono text-[10px] text-[#8E8E8E]">
              <span>{country.shippingOptions[0].carrier}</span>
              <span className="text-[#CCCCCC]">{country.shippingOptions[0].transitDays[lang]}</span>
            </div>

            {/* Technical Accordions */}
            <div className="mt-7 border-t border-[#282828]">
              {[
                {
                  id: 'construction',
                  title: t('accConstruction'),
                  content: (
                    <div className="space-y-3">
                      <p className="font-sans text-xs text-[#DFDFDF]">{product.material[lang]}</p>
                      <ul className="space-y-1.5 font-sans text-xs text-[#A2A2A2]">
                        {product.construction[lang].map((line, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="font-tech-mono text-[#666666]">—</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                },
                {
                  id: 'care',
                  title: t('accCare'),
                  content: (
                    <p className="font-sans text-xs leading-relaxed text-[#A8A8A8]">
                      {product.care[lang]}
                    </p>
                  ),
                },
                {
                  id: 'shipping',
                  title: t('accShipping'),
                  content: (
                    <div className="space-y-2.5 font-sans text-xs leading-relaxed text-[#A8A8A8]">
                      <p className="font-tech-mono text-[10px] tracking-[0.16em] text-[#E5E5E5]">
                        {country.name[lang]} — {country.shippingOptions[0].carrier} (
                        {country.shippingOptions[0].transitDays[lang]})
                      </p>
                      <p>{country.customsNote[lang]}</p>
                      <p className="font-tech-mono text-[10px] text-[#7D7D7D]">
                        HS CLASSIFICATION: {product.hsCode}
                      </p>
                    </div>
                  ),
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="border-b border-[#282828]">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="flex w-full items-center justify-between py-4 text-left font-editorial text-[11px] text-[#E5E5E5] transition-colors hover:text-white"
                    >
                      <span>{acc.title}</span>
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 text-[#8A8A8A]" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 text-[#8A8A8A]" />
                      )}
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: ATELIER_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">{acc.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Complementary Objects */}
      <section className="mx-auto max-w-atelier px-4 py-16 sm:px-8">
        <h2 className="mb-8 font-editorial text-lg font-semibold text-[#F2F2F2]">
          {t('relatedTitle')}
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </section>

      {/* Measurements Table Modal */}
      <AnimatePresence>
        {showMeasurements && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowMeasurements(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: ATELIER_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl border border-[#343434] bg-[#111111] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#282828] pb-4">
                <div>
                  <span className="font-tech-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                    {product.sku} // PATTERN SPEC
                  </span>
                  <h3 className="mt-1 font-editorial text-sm font-semibold text-[#F2F2F2]">
                    {t('sizeGuide')}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMeasurements(false)}
                  className="border border-[#282828] p-2 text-[#9A9A9A] hover:border-[#F2F2F2] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse font-tech-mono text-xs">
                  <thead>
                    <tr className="border-b border-[#282828] text-left text-[10px] tracking-[0.16em] text-[#8C8C8C]">
                      <th className="py-2.5 pr-4">SIZE</th>
                      {product.measurements[0]?.chest && <th className="py-2.5 pr-4">CHEST (CM)</th>}
                      {product.measurements[0]?.shoulder && <th className="py-2.5 pr-4">SHOULDER</th>}
                      {product.measurements[0]?.sleeve && <th className="py-2.5 pr-4">SLEEVE</th>}
                      {product.measurements[0]?.waist && <th className="py-2.5 pr-4">WAIST (FLAT)</th>}
                      {product.measurements[0]?.inseam && <th className="py-2.5 pr-4">INSEAM</th>}
                      <th className="py-2.5">LENGTH</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.measurements.map((row) => (
                      <tr key={row.size} className="border-b border-[#1E1E1E] text-[#DFDFDF]">
                        <td className="py-3 pr-4 font-semibold text-white">{row.size}</td>
                        {row.chest && <td className="py-3 pr-4">{row.chest}</td>}
                        {row.shoulder && <td className="py-3 pr-4">{row.shoulder}</td>}
                        {row.sleeve && <td className="py-3 pr-4">{row.sleeve}</td>}
                        {row.waist && <td className="py-3 pr-4">{row.waist}</td>}
                        {row.inseam && <td className="py-3 pr-4">{row.inseam}</td>}
                        <td className="py-3">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Image Lightbox with Prev / Next & Keyboard Navigation */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          >
            <div className="absolute left-6 top-6 border border-[#343434] bg-[#0B0B0B] px-3 py-1.5 font-tech-mono text-[10px] tracking-[0.2em] text-[#CCCCCC]">
              {product.sku} // FRAME 0{lightboxIdx + 1} / 0{product.images.length}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute right-6 top-6 border border-[#383838] bg-[#0B0B0B] p-2.5 text-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#0B0B0B]"
            >
              <X className="h-5 w-5" />
            </button>

            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + product.images.length) % product.images.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-6 top-1/2 -translate-y-1/2 border border-[#383838] bg-[#0B0B0B]/90 p-3 text-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#0B0B0B]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % product.images.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-6 top-1/2 -translate-y-1/2 border border-[#383838] bg-[#0B0B0B]/90 p-3 text-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#0B0B0B]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <img
              src={product.images[lightboxIdx]}
              alt={product.name[lang]}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[86vw] border border-[#282828] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
