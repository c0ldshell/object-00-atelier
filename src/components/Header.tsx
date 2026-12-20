import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Search, Globe, Heart, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandPlaque } from './BrandMark';

export const Header: React.FC = () => {
  const { lang, setLang, t, country, cartCount, wishlist, route, navigate, overlay, setOverlay } =
    useStore();
  const [scrolled, setScrolled] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global keyboard shortcuts: Esc closes overlays, Cmd/Ctrl+K opens search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && overlay) {
        setOverlay(null);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOverlay(overlay === 'search' ? null : 'search');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [overlay, setOverlay]);

  const navItems: { label: string; active: boolean; onClick: () => void }[] = [
    {
      label: t('navNew'),
      active: route.page === 'catalog' && (!route.filter || route.filter === 'all'),
      onClick: () => navigate({ page: 'catalog', filter: 'all' }),
    },
    {
      label: t('navMainline'),
      active: route.page === 'catalog' && route.filter === 'line-main',
      onClick: () => navigate({ page: 'catalog', filter: 'line-main' }),
    },
    {
      label: t('navDiffusion'),
      active: route.page === 'catalog' && route.filter === 'line-raw',
      onClick: () => navigate({ page: 'catalog', filter: 'line-raw' }),
    },
    {
      label: t('navLeather'),
      active: route.page === 'catalog' && route.filter === 'leather',
      onClick: () => navigate({ page: 'catalog', filter: 'leather' }),
    },
    {
      label: t('navOuterwear'),
      active: route.page === 'catalog' && route.filter === 'outerwear',
      onClick: () => navigate({ page: 'catalog', filter: 'outerwear' }),
    },
    {
      label: t('navJersey'),
      active: route.page === 'catalog' && route.filter === 'jersey',
      onClick: () => navigate({ page: 'catalog', filter: 'jersey' }),
    },
    {
      label: t('navBottoms'),
      active: route.page === 'catalog' && route.filter === 'bottoms-footwear',
      onClick: () => navigate({ page: 'catalog', filter: 'bottoms-footwear' }),
    },
    {
      label: t('navLookbook'),
      active: route.page === 'lookbook',
      onClick: () => navigate({ page: 'lookbook' }),
    },
    {
      label: t('navLab'),
      active: route.page === 'lab',
      onClick: () => navigate({ page: 'lab' }),
    },
  ];

  return (
    <>
      {/* Non-sticky top announcement strip so sticky header height stays 100% deterministic */}
      {showAnnouncement && (
        <div className="relative flex items-center justify-center border-b border-[#222222] bg-[#060606] px-8 py-2 text-center">
          <p className="font-tech-mono text-[10px] tracking-[0.18em] text-[#9E9E9E] uppercase">
            {t('announcement')}
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label={t('close')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6B6B6B] transition-colors hover:text-[#F2F2F2]"
          >
            <X className="h-3 w-3" strokeWidth={1.5} />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 w-full bg-[#000000]/95 backdrop-blur-md">
        {/* Tier 1: True 3-column mathematical grid for dead-center logo placement */}
        <div
          className={`mx-auto grid max-w-atelier grid-cols-[1fr_auto_1fr] items-center border-b border-[#282828] px-4 transition-all duration-300 sm:px-8 ${
            scrolled ? 'h-[56px]' : 'h-[66px]'
          }`}
        >
          {/* Left utilities */}
          <div className="flex items-center gap-2.5 sm:gap-4 justify-self-start">
            <button
              type="button"
              onClick={() => setOverlay('menu')}
              className="inline-flex items-center gap-2 font-editorial text-[11px] text-[#F2F2F2] transition-colors hover:text-[#9A9A9A]"
              aria-label="Menu"
            >
              <Menu className="h-4 w-4" strokeWidth={1.4} />
              <span className="hidden md:inline">MENU</span>
            </button>

            <div className="h-3.5 w-px bg-[#282828]" />

            {/* RU / EN Switcher */}
            <div className="inline-flex items-center border border-[#242424] bg-[#0B0B0B] font-tech-mono text-[10px] tracking-[0.14em]">
              <button
                type="button"
                onClick={() => setLang('ru')}
                className={`px-1.5 py-0.5 transition-colors ${
                  lang === 'ru'
                    ? 'bg-[#F2F2F2] text-[#0B0B0B] font-medium'
                    : 'text-[#8C8C8C] hover:text-[#F2F2F2]'
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1.5 py-0.5 transition-colors ${
                  lang === 'en'
                    ? 'bg-[#F2F2F2] text-[#0B0B0B] font-medium'
                    : 'text-[#8C8C8C] hover:text-[#F2F2F2]'
                }`}
              >
                EN
              </button>
            </div>

            {/* Country / Currency Trigger */}
            <button
              type="button"
              onClick={() => setOverlay('country')}
              className="hidden sm:inline-flex items-center gap-1.5 border border-[#282828] bg-[#0B0B0B] px-2.5 py-1 font-tech-mono text-[10px] tracking-[0.14em] text-[#CCCCCC] transition-colors hover:border-[#6A6A6A] hover:text-white"
              title={t('countryModalTitle')}
            >
              <Globe className="h-3 w-3 text-[#8C8C8C]" strokeWidth={1.4} />
              <span>
                {country.code} · {country.currency}
              </span>
            </button>
          </div>

          {/* Center: Dead-center Metallic Plaque Brand Logo */}
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="justify-self-center focus:outline-none"
            aria-label="OBJECT // 00 Home"
          >
            <BrandPlaque size={scrolled ? 'sm' : 'md'} />
          </button>

          {/* Right utilities */}
          <div className="flex items-center gap-2.5 sm:gap-4 justify-self-end">
            <button
              type="button"
              onClick={() => setOverlay('track')}
              className="hidden xl:inline-flex atelier-link font-tech-mono text-[10px] tracking-[0.16em] text-[#9A9A9A] uppercase hover:text-[#F2F2F2]"
            >
              {t('navTrack')}
            </button>

            <button
              type="button"
              onClick={() => setOverlay('search')}
              className="inline-flex items-center gap-1.5 font-editorial text-[11px] text-[#F2F2F2] transition-colors hover:text-[#9A9A9A]"
              aria-label="Search"
              title="Search (⌘K)"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden lg:inline">{lang === 'ru' ? 'ПОИСК' : 'SEARCH'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'catalog', filter: 'wishlist' })}
              className="hidden sm:inline-flex items-center gap-1.5 font-tech-mono text-[11px] tracking-[0.14em] text-[#CCCCCC] transition-colors hover:text-white"
              aria-label={t('wishlist')}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  wishlist.length > 0 ? 'fill-[#C92A2A] text-[#C92A2A]' : ''
                }`}
                strokeWidth={1.5}
              />
              <span className="hidden md:inline">[{wishlist.length}]</span>
            </button>

            <button
              type="button"
              onClick={() => setOverlay('cart')}
              className="inline-flex items-center gap-1.5 border border-[#323232] bg-[#111111] px-2.5 py-1.5 font-tech-mono text-[11px] tracking-[0.14em] text-[#F2F2F2] transition-colors hover:border-[#F2F2F2] hover:bg-[#F2F2F2] hover:text-[#0B0B0B] sm:px-3"
            >
              <span>{t('bag')}</span>
              <span>[ {cartCount} ]</span>
            </button>
          </div>
        </div>

        {/* Tier 2: Centered Isaac Sellam Single-Row Category Navigation (Desktop) */}
        <nav
          aria-label="Primary categories"
          className="hidden lg:block border-b border-[#282828] bg-[#000000]"
        >
          <div className="mx-auto flex h-[38px] max-w-atelier items-center justify-center gap-7 px-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                data-active={item.active}
                className={`atelier-link font-editorial text-[11px] transition-colors ${
                  item.active ? 'text-[#FFFFFF]' : 'text-[#9A9A9A] hover:text-[#F2F2F2]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Mobile quick-scroll category strip */}
        <nav
          aria-label="Mobile quick categories"
          className="no-scrollbar flex items-center gap-5 overflow-x-auto border-b border-[#242424] bg-[#050505] px-4 py-2 lg:hidden"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`whitespace-nowrap font-editorial text-[10px] transition-colors ${
                item.active ? 'text-[#FFFFFF] underline underline-offset-4' : 'text-[#8C8C8C]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* 1px Architectural Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
          className="h-px w-full bg-[#F2F2F2]/75"
        />
      </header>
    </>
  );
};
