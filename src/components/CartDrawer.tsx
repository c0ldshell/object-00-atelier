import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Globe, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { formatMoney } from '../data/countries';
import { ATELIER_EASE } from './MotionPrimitives';

export const CartDrawer: React.FC = () => {
  const {
    lang,
    t,
    country,
    cart,
    cartCount,
    cartSubtotalEur,
    updateCartQty,
    removeFromCart,
    overlay,
    setOverlay,
    navigate,
  } = useStore();

  const isOpen = overlay === 'cart';
  const freeThreshold = country.shippingOptions[0]?.freeOverEur || 1000;
  const remainingEur = Math.max(0, freeThreshold - cartSubtotalEur);
  const progressPct = Math.min(100, Math.round((cartSubtotalEur / freeThreshold) * 100));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOverlay(null)}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: ATELIER_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#282828] bg-[#0D0D0D] text-[#F2F2F2]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#282828] px-6 py-5">
              <span className="font-tech-mono text-xs tracking-[0.2em] text-[#F2F2F2]">
                {t('cartTitle')} [ {cartCount} ]
              </span>
              <button
                type="button"
                onClick={() => setOverlay(null)}
                aria-label={t('close')}
                className="border border-[#282828] p-2 text-[#9A9A9A] transition-colors hover:border-[#F2F2F2] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Destination & Free Shipping Threshold Bar */}
            <div className="border-b border-[#282828] bg-[#131313] px-6 py-3.5">
              <div className="flex items-center justify-between">
                <span className="font-tech-mono text-[10px] tracking-[0.16em] text-[#9A9A9A]">
                  {t('shippingTo')}: <strong className="text-[#F2F2F2]">{country.name[lang]}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setOverlay('country')}
                  className="inline-flex items-center gap-1 font-tech-mono text-[10px] tracking-[0.14em] text-[#CCCCCC] underline underline-offset-4 hover:text-white"
                >
                  <Globe className="h-3 w-3" />
                  <span>{country.currency}</span>
                </button>
              </div>

              {cart.length > 0 && (
                <div className="mt-3">
                  <p className="font-tech-mono text-[9px] tracking-[0.16em] text-[#A8A8A8]">
                    {remainingEur === 0
                      ? t('freeShippingUnlocked')
                      : `${formatMoney(remainingEur, country)} ${t('freeShippingRemaining')}`}
                  </p>
                  <div className="mt-1.5 h-[2px] w-full bg-[#242424]">
                    <div
                      className="h-full bg-[#F2F2F2] transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-tech-mono text-xs tracking-[0.18em] text-[#7D7D7D]">
                    {t('cartEmpty')}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'catalog', filter: 'all' })}
                    className="mt-6 border border-[#F2F2F2] px-6 py-3 font-editorial text-[11px] text-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#0B0B0B]"
                  >
                    {t('cartBrowse')}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.size}`}
                        className="flex gap-4 border border-[#242424] bg-[#131313] p-3"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name[lang]}
                          onClick={() => navigate({ page: 'product', slug: product.slug })}
                          className="h-28 w-20 cursor-pointer object-cover border border-[#282828]"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => navigate({ page: 'product', slug: product.slug })}
                                className="text-left font-editorial text-[11px] font-medium text-[#F2F2F2] hover:underline"
                              >
                                {product.name[lang]}
                              </button>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.productId, item.size)}
                                className="font-tech-mono text-[9px] tracking-[0.14em] text-[#7A7A7A] hover:text-[#C92A2A]"
                              >
                                {t('remove')}
                              </button>
                            </div>
                            <p className="mt-1 font-tech-mono text-[10px] text-[#8A8A8A]">
                              {product.sku} · SIZE {item.size}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#2C2C2C] bg-[#0B0B0B]">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.size, -1)}
                                className="px-2 py-1 text-[#A8A8A8] hover:text-white"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center font-tech-mono text-[11px] text-[#F2F2F2]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.size, 1)}
                                className="px-2 py-1 text-[#A8A8A8] hover:text-white"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-tech-mono text-xs text-[#F2F2F2]">
                              {formatMoney(product.priceEur * item.quantity, country)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {cart.length > 0 && (
              <div className="border-t border-[#282828] bg-[#111111] p-6">
                <div className="flex items-baseline justify-between font-tech-mono">
                  <span className="text-[10px] tracking-[0.18em] text-[#9A9A9A]">
                    {t('subtotal')}
                  </span>
                  <span className="text-base font-medium text-white">
                    {formatMoney(cartSubtotalEur, country)}
                  </span>
                </div>
                <p className="mt-1.5 font-tech-mono text-[10px] tracking-[0.14em] text-[#7D7D7D]">
                  {country.customsRegime === 'DDP'
                    ? t('ddpBadge')
                    : country.customsRegime === 'EU_INCLUDED'
                      ? t('euBadge')
                      : t('dduBadge')}
                </p>

                <button
                  type="button"
                  onClick={() => navigate({ page: 'checkout' })}
                  className="mt-5 flex w-full items-center justify-center gap-3 border border-[#F2F2F2] bg-[#F2F2F2] py-4 font-editorial text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-transparent hover:text-[#F2F2F2]"
                >
                  <span>{t('proceedCheckout')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
