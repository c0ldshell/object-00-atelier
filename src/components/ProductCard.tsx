import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatMoney } from '../data/countries';
import { ATELIER_EASE } from './MotionPrimitives';

interface ProductCardProps {
  product: Product;
  silhouetteOnly?: boolean;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  silhouetteOnly = false,
  index = 0,
}) => {
  const { lang, country, navigate, addToCart, wishlist, toggleWishlist, t } = useStore();
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const isSaved = wishlist.includes(product.id);
  const imgCount = product.images.length;

  // Isaac Sellam horizontal pointer scrubbing across alternate garment angles
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (imgCount <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const idx = Math.floor(relX * imgCount);
    if (idx !== activeImgIdx) setActiveImgIdx(idx);
  };

  const sizeGridClass =
    product.sizes.length >= 6
      ? 'grid-cols-6'
      : product.sizes.length === 5
        ? 'grid-cols-5'
        : 'grid-cols-4';

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.035, 0.18), ease: ATELIER_EASE }}
      className={`group relative flex flex-col transition-colors duration-300 ${
        silhouetteOnly
          ? 'bg-[#121212] border border-transparent hover:border-[#2E2E2E]'
          : 'bg-[#111111] border border-[#222222] hover:border-[#424242]'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveImgIdx(0);
      }}
    >
      {/* 3:4 Studio Frame with Isaac Sellam Top Progress Scrub Bar */}
      <div
        className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#151515]"
        onMouseMove={handleMouseMove}
        onClick={() => navigate({ page: 'product', slug: product.slug })}
      >
        {/* Top segmented progress indicator bar (Isaac Sellam signature) */}
        {imgCount > 1 && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex gap-[2px] p-[2px] transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {product.images.map((_, idx) => (
              <div
                key={idx}
                className={`h-[2px] flex-1 transition-colors duration-200 ${
                  idx === activeImgIdx ? 'bg-[#F2F2F2]' : 'bg-[#F2F2F2]/25'
                }`}
              />
            ))}
          </div>
        )}

        {/* Stacked garment images */}
        {product.images.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={`${product.name[lang]} — ${idx + 1}`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
              idx === activeImgIdx
                ? 'opacity-100 scale-100 group-hover:scale-[1.035]'
                : 'opacity-0 scale-100 pointer-events-none'
            }`}
          />
        ))}

        {/* Top-left subtle edition / SKU marker */}
        {!silhouetteOnly && (
          <div className="pointer-events-none absolute left-2.5 top-3 z-10 flex flex-col gap-1">
            <span className="border border-[#2C2C2C] bg-[#0B0B0B]/85 px-2 py-0.5 font-tech-mono text-[9px] tracking-[0.16em] text-[#C4C4C4]">
              {product.sku}
            </span>
            {product.badge && (
              <span className="border border-[#382222] bg-[#0B0B0B]/88 px-2 py-0.5 font-tech-mono text-[9px] tracking-[0.16em] text-[#E04444]">
                {product.badge[lang]}
              </span>
            )}
          </div>
        )}

        {/* Frame angle whisper indicator on hover */}
        {imgCount > 1 && (
          <div
            className={`pointer-events-none absolute right-2.5 z-10 border border-[#2C2C2C] bg-[#0B0B0B]/80 px-1.5 py-0.5 font-tech-mono text-[9px] tracking-[0.14em] text-[#B8B8B8] transition-all duration-200 ${
              silhouetteOnly ? 'bottom-2.5' : 'bottom-[74px]'
            } ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          >
            0{activeImgIdx + 1}/0{imgCount}
          </div>
        )}

        {/* Rick Owens Silhouette Mode subtle hover whisper */}
        {silhouetteOnly && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pb-3 pt-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="font-tech-mono text-[10px] tracking-[0.16em] text-[#E5E5E5]">
              {product.sku}
            </span>
            <span className="font-tech-mono text-[10px] text-[#F2F2F2]">
              {formatMoney(product.priceEur, country)}
            </span>
          </div>
        )}

        {/* Top-right wishlist save toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={t('saveToArchive')}
          className={`absolute right-2.5 top-3 z-20 flex h-7 w-7 items-center justify-center border bg-[#0B0B0B]/85 transition-all duration-200 ${
            isSaved
              ? 'border-[#C92A2A] text-[#E04444] opacity-100'
              : 'border-[#2E2E2E] text-[#9A9A9A] opacity-0 group-hover:opacity-100 hover:border-[#F2F2F2] hover:text-[#F2F2F2]'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#C92A2A]' : ''}`} strokeWidth={1.5} />
        </button>

        {/* Bottom quick-size add bar on hover (supports ALL sizes including 6-size footwear!) */}
        {!silhouetteOnly && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 z-20 translate-y-full border-t border-[#2E2E2E] bg-[#0B0B0B]/95 px-3 py-2.5 backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"
          >
            <div className="mb-1.5 flex items-center justify-between">
              <span className="font-tech-mono text-[9px] tracking-[0.18em] text-[#9A9A9A]">
                {t('quickAdd')}
              </span>
              <span className="font-tech-mono text-[9px] text-[#707070]">
                ED. {product.editionSize}
              </span>
            </div>
            <div className={`grid gap-1 ${sizeGridClass}`}>
              {product.sizes.map((sz) => {
                const disabled = product.outOfStockSizes?.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={disabled}
                    onClick={() => addToCart(product.id, sz, true)}
                    className={`border py-1 font-tech-mono text-[10px] tracking-[0.08em] transition-colors ${
                      disabled
                        ? 'cursor-not-allowed border-[#222222] text-[#444444] line-through'
                        : 'border-[#323232] bg-[#141414] text-[#E5E5E5] hover:border-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#0B0B0B]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Product Typography Block (hidden cleanly in Rick Owens SILHOUETTE mode) */}
      {!silhouetteOnly && (
        <div
          onClick={() => navigate({ page: 'product', slug: product.slug })}
          className="flex flex-1 cursor-pointer flex-col justify-between gap-2 border-t border-[#222222] bg-[#111111] px-3.5 py-3.5"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-tech-mono text-[9px] tracking-[0.18em] text-[#7E7E7E]">
                {product.line}
              </span>
              <span className="font-tech-mono text-[9px] tracking-[0.12em] text-[#6E6E6E]">
                {product.weightSpec[lang]}
              </span>
            </div>
            <h3 className="mt-1 font-editorial text-[12px] font-medium leading-snug text-[#F2F2F2] transition-colors group-hover:text-white">
              {product.name[lang]}
            </h3>
            <p className="mt-0.5 line-clamp-1 font-sans text-[11px] text-[#8E8E8E]">
              {product.colorName[lang]}
            </p>
          </div>
          <div className="flex items-baseline justify-between border-t border-[#1D1D1D] pt-2">
            <span className="font-tech-mono text-[12px] tracking-[0.06em] text-[#F2F2F2]">
              {formatMoney(product.priceEur, country)}
            </span>
            <span className="font-tech-mono text-[9px] tracking-[0.15em] text-[#6E6E6E]">
              {country.customsRegime === 'DDP'
                ? 'DDP'
                : country.customsRegime === 'EU_INCLUDED'
                  ? 'VAT INCL.'
                  : 'DAP/DDU'}
            </span>
          </div>
        </div>
      )}
    </motion.article>
  );
};
