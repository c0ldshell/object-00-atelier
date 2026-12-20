import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Eye, EyeOff } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { ProductCategory } from '../types';

type SortOption = 'edition' | 'price-asc' | 'price-desc';

export const CatalogPage: React.FC<{ initialFilter?: string }> = ({ initialFilter = 'all' }) => {
  const { lang, t, wishlist } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLine, setSelectedLine] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('edition');
  const [columns, setColumns] = useState<2 | 3 | 4>(3);
  const [silhouetteOnly, setSilhouetteOnly] = useState(false);
  const [onlyWishlist, setOnlyWishlist] = useState(false);

  useEffect(() => {
    setOnlyWishlist(false);
    if (!initialFilter || initialFilter === 'all') {
      setSelectedCategory('all');
      setSelectedLine('all');
    } else if (initialFilter === 'line-main') {
      setSelectedLine('OBJECT // 00');
      setSelectedCategory('all');
    } else if (initialFilter === 'line-raw') {
      setSelectedLine('00 // RAW');
      setSelectedCategory('all');
    } else if (initialFilter === 'wishlist') {
      setOnlyWishlist(true);
      setSelectedCategory('all');
      setSelectedLine('all');
    } else if (initialFilter === 'bottoms-footwear') {
      setSelectedCategory('bottoms-footwear');
      setSelectedLine('all');
    } else if (initialFilter === 'jersey') {
      setSelectedCategory('jersey-knit');
      setSelectedLine('all');
    } else {
      setSelectedCategory(initialFilter);
      setSelectedLine('all');
    }
  }, [initialFilter]);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (onlyWishlist) {
      list = list.filter((p) => wishlist.includes(p.id));
    }
    if (selectedLine !== 'all') {
      list = list.filter((p) => p.line === selectedLine);
    }
    if (selectedCategory === 'bottoms-footwear') {
      list = list.filter((p) => p.category === 'bottoms' || p.category === 'footwear');
    } else if (selectedCategory === 'jersey-knit') {
      list = list.filter((p) => p.category === 'jersey' || p.category === 'knitwear');
    } else if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === (selectedCategory as ProductCategory));
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceEur - b.priceEur);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceEur - a.priceEur);
    }
    return list;
  }, [selectedCategory, selectedLine, sortBy, onlyWishlist, wishlist]);

  const categoryPills = [
    { key: 'all', label: t('allCategories') },
    { key: 'leather', label: t('catLeather') },
    { key: 'outerwear', label: t('catOuterwear') },
    { key: 'jersey-knit', label: t('navJersey') },
    { key: 'bottoms', label: t('catBottoms') },
    { key: 'footwear', label: t('catFootwear') },
  ];

  const gridClass =
    columns === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : columns === 4
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="min-h-screen bg-[#0B0B0B] pb-24 text-[#F2F2F2]">
      {/* Page Title Header */}
      <div className="border-b border-[#282828] bg-[#121212] px-4 py-12 sm:px-8">
        <div className="mx-auto flex max-w-atelier flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              FW26 // MONO-00 ARCHIVE
            </span>
            <h1 className="mt-2 font-editorial text-2xl font-semibold text-[#F2F2F2] sm:text-3xl">
              {onlyWishlist ? t('wishlist') : t('catalogTitle')}
            </h1>
          </div>

          <div className="flex items-center gap-3 font-tech-mono text-[11px] tracking-[0.16em] text-[#9A9A9A]">
            <span>
              [ {filteredProducts.length} {t('productsCount')} ]
            </span>
          </div>
        </div>
      </div>

      {/* Isaac Sellam 1px Utility Toolbar: Sort + Line/Category + 2/3/4 Grid Switcher + Rick Owens Silhouette Mode */}
      <div className="sticky top-[62px] z-30 border-b border-[#282828] bg-[#0B0B0B]/95 backdrop-blur-md lg:top-[106px]">
        <div className="mx-auto flex max-w-atelier flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-8">
          {/* Category Filter Tabs */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {categoryPills.map((pill) => {
              const active = !onlyWishlist && selectedCategory === pill.key;
              return (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => {
                    setOnlyWishlist(false);
                    setSelectedCategory(pill.key);
                  }}
                  className={`whitespace-nowrap border px-3 py-1.5 font-tech-mono text-[10px] tracking-[0.16em] transition-colors ${
                    active
                      ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B] font-medium'
                      : 'border-[#282828] bg-[#111111] text-[#9A9A9A] hover:border-[#555555] hover:text-[#F2F2F2]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Right Controls: Line, Sort, Silhouette Mode, 2/3/4 Grid Density */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Line selector */}
            <div className="hidden sm:flex items-center border border-[#282828] bg-[#111111]">
              {['all', 'OBJECT // 00', '00 // RAW'].map((ln) => (
                <button
                  key={ln}
                  type="button"
                  onClick={() => setSelectedLine(ln)}
                  className={`px-2.5 py-1.5 font-tech-mono text-[10px] tracking-[0.14em] transition-colors ${
                    selectedLine === ln
                      ? 'bg-[#262626] text-white'
                      : 'text-[#7A7A7A] hover:text-[#CCCCCC]'
                  }`}
                >
                  {ln === 'all' ? t('allLines') : ln}
                </button>
              ))}
            </div>

            {/* Sort dropdown */}
            <div className="relative flex items-center border border-[#282828] bg-[#111111] px-2.5 py-1.5">
              <SlidersHorizontal className="mr-2 h-3 w-3 text-[#888888]" strokeWidth={1.5} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="bg-transparent font-tech-mono text-[10px] tracking-[0.14em] text-[#E5E5E5] focus:outline-none"
              >
                <option value="edition" className="bg-[#111111]">
                  {t('sortNewest')}
                </option>
                <option value="price-asc" className="bg-[#111111]">
                  {t('sortPriceAsc')}
                </option>
                <option value="price-desc" className="bg-[#111111]">
                  {t('sortPriceDesc')}
                </option>
              </select>
            </div>

            {/* Rick Owens Silhouette Gallery Mode Toggle */}
            <button
              type="button"
              onClick={() => setSilhouetteOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-tech-mono text-[10px] tracking-[0.14em] transition-colors ${
                silhouetteOnly
                  ? 'border-[#F2F2F2] bg-[#F2F2F2] text-[#0B0B0B]'
                  : 'border-[#282828] bg-[#111111] text-[#9A9A9A] hover:border-[#666666] hover:text-[#F2F2F2]'
              }`}
              title={lang === 'ru' ? 'Режим чистых силуэтов (без подписей)' : 'Pure silhouette gallery view'}
            >
              {silhouetteOnly ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              <span className="hidden md:inline">
                {silhouetteOnly ? t('silhouetteMode') : t('detailMode')}
              </span>
            </button>

            {/* Isaac Sellam 2 / 3 / 4 Column Switcher */}
            <div className="hidden lg:flex items-center border border-[#282828] bg-[#111111]">
              {([2, 3, 4] as const).map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setColumns(col)}
                  className={`px-2.5 py-1.5 font-tech-mono text-[10px] transition-colors ${
                    columns === col
                      ? 'bg-[#F2F2F2] text-[#0B0B0B] font-semibold'
                      : 'text-[#808080] hover:text-[#F2F2F2]'
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mx-auto max-w-atelier px-4 pt-8 sm:px-8">
        {filteredProducts.length === 0 ? (
          <div className="border border-[#282828] bg-[#111111] py-20 text-center">
            <p className="font-tech-mono text-xs tracking-[0.18em] text-[#8C8C8C]">
              {onlyWishlist
                ? lang === 'ru'
                  ? 'В ИЗБРАННОМ ПОКА НЕТ ИЗДЕЛИЙ.'
                  : 'NO SAVED OBJECTS IN YOUR ARCHIVE YET.'
                : t('searchNoResults')}
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlyWishlist(false);
                setSelectedCategory('all');
                setSelectedLine('all');
              }}
              className="mt-6 border border-[#F2F2F2] px-6 py-2.5 font-editorial text-[11px] text-[#F2F2F2] transition-colors hover:bg-[#F2F2F2] hover:text-[#0B0B0B]"
            >
              {t('clearFilters')}
            </button>
          </div>
        ) : (
          <motion.div layout className={`grid gap-5 ${gridClass}`}>
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                silhouetteOnly={silhouetteOnly}
                index={idx}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
