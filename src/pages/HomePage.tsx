import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight, ShieldCheck, Globe, Layers } from 'lucide-react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { AtelierReveal, HairlineDraw, TextMaskReveal, ATELIER_EASE } from '../components/MotionPrimitives';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

const MATERIAL_STUDIES = [
  {
    id: 'culatta',
    code: 'MAT-01',
    name: { en: '1.4MM CULATTA HORSEHIDE', ru: 'КОНСКАЯ КОЖА КУЛАТТА 1.4 ММ' },
    origin: { en: 'SANTA CROCE SULL’ARNO, TUSCANY', ru: 'САНТА-КРОЧЕ-СУЛЬ-АРНО, ТОСКАНА' },
    spec: {
      en: 'Pit-tanned over 42 days in chestnut and mimosa bark extracts, drum-dyed obsidian black, then hand-waxed over hot irons. Retains both tight shell grain and dense matte fiber.',
      ru: 'Ямное растительное дубление 42 дня на танинах каштана и мимозы, барабанное крашение в обсидиан и ручная горячая пропитка воском. Сохраняет плотное зерно и живую фактуру.',
    },
    image: '/images/atelier-hide.jpg',
  },
  {
    id: 'plomb',
    code: 'MAT-02',
    name: { en: '520G WAXED BELGIAN LINEN', ru: 'БЕЛЬГИЙСКИЙ ВОЩЁНЫЙ ЛЁН 520 Г/М²' },
    origin: { en: 'KORTRIJK, BELGIUM // DYED IN PARIS', ru: 'КОРТРЕЙК, БЕЛЬГИЯ // КРАШЕНИЕ ПАРИЖ' },
    spec: {
      en: 'Heavy dry-hand linen-cotton canvas immersed in cold iron-slate dye baths and finished with dry mineral wax. Holds architectural crease memory from the first wear.',
      ru: 'Тяжёлый сухой лён с хлопком, погружённый в холодную железо-сланцевую ванну и покрытый сухим минеральным воском. Запоминает архитектурные заломы с первого дня носки.',
    },
    image: '/images/plomb-detail.jpg',
  },
  {
    id: 'loopwheel',
    code: 'MAT-03',
    name: { en: '540G LOOPWHEEL TERRY', ru: 'ЯПОНСКИЙ ФУТЕР 540 Г/М²' },
    origin: { en: 'WAKAYAMA, JAPAN', ru: 'ВАКАЯМА, ЯПОНИЯ' },
    spec: {
      en: 'Gravity-knitted on vintage suspended circular machines at 24 revolutions per minute. Zero yarn tension creates an armored yet breathable drape that resists torque.',
      ru: 'Гравитационная вязка на винтажных кругловязальных машинах при 24 оборотах в минуту. Отсутствие натяжения даёт тяжёлую, дышащую и не теряющую форму ткань.',
    },
    image: '/images/monolith-detail.jpg',
  },
  {
    id: 'hardware',
    code: 'MAT-04',
    name: { en: 'OXIDIZED STEEL & RIRI M8', ru: 'ОКСИДИРОВАННАЯ СТАЛЬ И RIRI M8' },
    origin: { en: 'SWITZERLAND & PARIS FOUNDRY', ru: 'ШВЕЙЦАРИЯ И ПАРИЖСКАЯ МАСТЕРСКАЯ' },
    spec: {
      en: 'Custom-cast blackened steel hook clasps, serialized internal archive tags, and heavy-gauge matte gunmetal Riri zippers chemically patinated to dull under light.',
      ru: 'Литые крючки из чернёной стали, номерные бирки и тяжёлые матовые молнии Riri с химическим патинированием, исключающим дешёвый блеск.',
    },
    image: '/images/atelier-hardware.jpg',
  },
];

export const HomePage: React.FC = () => {
  const { lang, t, navigate, setOverlay } = useStore();
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeMatIdx, setActiveMatIdx] = useState(0);

  // Newsletter state
  const [email, setEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState<'idle' | 'loading' | 'success' | 'duplicate' | 'error'>('idle');

  const flagshipProducts = PRODUCTS.filter((p) => p.featuredCarousel);
  const splitProducts = PRODUCTS.filter((p) => p.featuredSplit).slice(0, 4);

  const scrollCarousel = (dir: -1 | 1) => {
    if (!carouselRef.current) return;
    const width = carouselRef.current.clientWidth * 0.78;
    carouselRef.current.scrollBy({ left: dir * width, behavior: 'smooth' });
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsStatus('error');
      return;
    }
    setNewsStatus('loading');
    const localFallback = () => {
      try {
        const list: string[] = JSON.parse(window.localStorage.getItem('obj00_subs') || '[]');
        if (list.includes(cleaned)) {
          setNewsStatus('duplicate');
          return;
        }
        list.push(cleaned);
        window.localStorage.setItem('obj00_subs', JSON.stringify(list));
      } catch {
        // ignore storage errors
      }
      setNewsStatus('success');
      setEmail('');
    };

    if (window.location.protocol === 'file:') {
      localFallback();
      return;
    }

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleaned }),
      });
      if (!res.ok) {
        localFallback();
        return;
      }
      const data = await res.json();
      setNewsStatus(data.status === 'duplicate' ? 'duplicate' : 'success');
      if (data.status === 'subscribed') setEmail('');
    } catch {
      localFallback();
    }
  };

  const activeMat = MATERIAL_STUDIES[activeMatIdx];

  return (
    <div className="bg-[#0B0B0B] text-[#F2F2F2]">
      {/* 1. Full-Bleed Monochrome Macro Leather Hero (Isaac Sellam Signature) */}
      <Hero />

      {/* 2. Centered Brand Manifesto on #151515 Dark Surface */}
      <section
        id="atelier-manifesto"
        className="border-b border-[#282828] bg-[#151515] px-4 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-3xl text-center">
          <AtelierReveal>
            <p className="font-tech-mono text-[10px] tracking-[0.26em] text-[#8C8C8C]">
              {t('manifestoTag')}
            </p>
          </AtelierReveal>

          <HairlineDraw delay={0.15} className="mx-auto my-7 max-w-[140px] bg-[#3A3A3A]" />

          <AtelierReveal delay={0.2}>
            <p className="font-sans text-base font-light leading-[1.85] text-[#DFDFDF] sm:text-xl">
              {t('manifestoText')}
            </p>
          </AtelierReveal>

          <AtelierReveal delay={0.32}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-tech-mono text-[10px] tracking-[0.2em] text-[#7A7A7A]">
              <span>PARIS ATELIER</span>
              <span>/</span>
              <span>TUSCAN CULATTA</span>
              <span>/</span>
              <span>WAKAYAMA 540G</span>
              <span>/</span>
              <span>EDITIONS 15–80</span>
            </div>
          </AtelierReveal>
        </div>
      </section>

      {/* 3. Flagship Carousel — OBJECT // 00 LEATHER & OUTERWEAR (Isaac Sellam Cadence) */}
      <section className="border-b border-[#282828] bg-[#0B0B0B] py-16 md:py-24">
        <div className="mx-auto max-w-atelier px-4 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#282828] pb-5">
            <div>
              <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#8C8C8C]">
                01 // MAINLINE
              </span>
              <TextMaskReveal>
                <h2 className="mt-1.5 font-editorial text-xl font-semibold text-[#F2F2F2] sm:text-2xl">
                  {t('carouselTag')}
                </h2>
              </TextMaskReveal>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'catalog', filter: 'line-main' })}
                className="mr-3 atelier-link font-tech-mono text-[10px] tracking-[0.2em] text-[#B8B8B8] hover:text-white"
              >
                {t('seeAll')} →
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous"
                className="flex h-9 w-9 items-center justify-center border border-[#282828] bg-[#111111] text-[#CCCCCC] transition-colors hover:border-[#F2F2F2] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next"
                className="flex h-9 w-9 items-center justify-center border border-[#282828] bg-[#111111] text-[#CCCCCC] transition-colors hover:border-[#F2F2F2] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="no-scrollbar flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory"
          >
            {flagshipProducts.map((product, idx) => (
              <div
                key={product.id}
                className="w-[82vw] flex-shrink-0 snap-start sm:w-[44vw] md:w-[31vw] lg:w-[23.5%]"
              >
                <ProductCard product={product} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Split Showcase — 2x2 Product Grid Left + Tall Editorial Lookbook Right (Isaac Sellam Signature) */}
      <section className="border-b border-[#282828] bg-[#111111] py-16 md:py-24">
        <div className="mx-auto max-w-atelier px-4 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#282828] pb-5">
            <div className="max-w-xl">
              <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#8C8C8C]">
                02 // DIFFUSION LINE
              </span>
              <TextMaskReveal>
                <h2 className="mt-1.5 font-editorial text-xl font-semibold text-[#F2F2F2] sm:text-2xl">
                  {t('splitTag')}
                </h2>
              </TextMaskReveal>
              <p className="mt-2 font-sans text-xs leading-relaxed text-[#9A9A9A]">
                {t('splitCaption')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate({ page: 'catalog', filter: 'line-raw' })}
              className="atelier-link font-tech-mono text-[10px] tracking-[0.2em] text-[#B8B8B8] hover:text-white"
            >
              {t('seeAll')} →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 2x2 Product Grid (7 cols) */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {splitProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>

            {/* Right Tall Brutalist Lookbook Portrait (5 cols) */}
            <div className="lg:col-span-5">
              <AtelierReveal className="group relative flex h-full min-h-[540px] flex-col justify-between overflow-hidden border border-[#282828] bg-[#0B0B0B]">
                <img
                  src="/images/lookbook-01.jpg"
                  alt="FW26 // MONO-00 Concrete Hall Lookbook"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/92 via-[#0B0B0B]/20 to-transparent" />

                <div className="relative z-10 flex items-center justify-between p-5">
                  <span className="border border-[#383838] bg-[#0B0B0B]/80 px-2.5 py-1 font-tech-mono text-[10px] tracking-[0.2em] text-[#E0E0E0]">
                    LOOK 01 // CONCRETE HALL
                  </span>
                  <span className="font-tech-mono text-[10px] tracking-[0.18em] text-[#A8A8A8]">
                    FW26
                  </span>
                </div>

                <div className="relative z-10 border-t border-[#282828]/80 bg-[#0B0B0B]/80 p-6 backdrop-blur-sm">
                  <p className="font-editorial text-sm font-medium text-[#F2F2F2]">
                    {lang === 'ru'
                      ? 'МНОГОСЛОЙНЫЙ СИЛУЭТ: PLOMB + FERRUM + TECTONIC'
                      : 'LAYERED MONOLITH: PLOMB + FERRUM + TECTONIC'}
                  </p>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#A8A8A8]">
                    {lang === 'ru'
                      ? 'Снято на 35-мм чёрно-белую плёнку в бетонном зале Сектора IV, Париж.'
                      : 'Photographed on 35mm monochrome film inside Sector IV Raw Concrete Hall, Paris.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'lookbook' })}
                    className="mt-5 inline-flex items-center gap-2 border border-[#F2F2F2] px-5 py-2.5 font-editorial text-[10px] text-[#F2F2F2] transition-colors hover:bg-[#F2F2F2] hover:text-[#0B0B0B]"
                  >
                    <span>{t('heroCtaSecondary')}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </AtelierReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LAB // Interactive Material & Atelier Study (BBS + Isaac Sellam Craft Depth) */}
      <section className="border-b border-[#282828] bg-[#0B0B0B] py-16 md:py-24">
        <div className="mx-auto max-w-atelier px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Interactive Material Selector & Copy */}
            <div className="flex flex-col justify-between border border-[#282828] bg-[#151515] p-6 sm:p-10 lg:col-span-6">
              <div>
                <span className="font-tech-mono text-[10px] tracking-[0.24em] text-[#8C8C8C]">
                  {t('labTeaserTag')}
                </span>
                <TextMaskReveal>
                  <h2 className="mt-3 font-editorial text-2xl font-semibold leading-tight text-[#F2F2F2] sm:text-3xl">
                    {t('labTeaserTitle')}
                  </h2>
                </TextMaskReveal>
                <p className="mt-4 font-sans text-sm leading-relaxed text-[#A8A8A8]">
                  {t('labTeaserBody')}
                </p>

                {/* Clickable Material Study Ledger */}
                <div className="mt-8 border-t border-[#282828]">
                  {MATERIAL_STUDIES.map((mat, idx) => {
                    const isActive = idx === activeMatIdx;
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() => setActiveMatIdx(idx)}
                        className={`flex w-full items-center justify-between border-b border-[#282828] py-3.5 text-left transition-colors ${
                          isActive ? 'text-[#FFFFFF]' : 'text-[#7C7C7C] hover:text-[#CCCCCC]'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span
                            className={`font-tech-mono text-[10px] tracking-[0.18em] ${
                              isActive ? 'text-[#C92A2A]' : 'text-[#555555]'
                            }`}
                          >
                            {mat.code}
                          </span>
                          <span className="font-editorial text-xs font-medium">{mat.name[lang]}</span>
                        </div>
                        <span className="font-tech-mono text-[10px]">{isActive ? '[ + ]' : '—'}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Material Spec Detail */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMat.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: ATELIER_EASE }}
                    className="mt-5 bg-[#0E0E0E] border border-[#242424] p-4"
                  >
                    <p className="font-tech-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                      {activeMat.origin[lang]}
                    </p>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-[#D0D0D0]">
                      {activeMat.spec[lang]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'lab' })}
                  className="inline-flex items-center gap-3 border border-[#F2F2F2] bg-transparent px-6 py-3 font-editorial text-[11px] text-[#F2F2F2] transition-colors hover:bg-[#F2F2F2] hover:text-[#0B0B0B]"
                >
                  <span>{t('labTeaserCta')}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Visual Frame switching cleanly with Material selection */}
            <div className="relative min-h-[420px] overflow-hidden border border-[#282828] bg-[#121212] lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeMat.image}
                  src={activeMat.image}
                  alt={activeMat.name[lang]}
                  initial={{ opacity: 0.25, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.65, ease: ATELIER_EASE }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border border-[#2E2E2E] bg-[#0B0B0B]/85 px-4 py-2.5 backdrop-blur-sm">
                <span className="font-tech-mono text-[10px] tracking-[0.2em] text-[#E5E5E5]">
                  {activeMat.code} // {activeMat.name[lang]}
                </span>
                <span className="font-tech-mono text-[10px] text-[#888888]">ATELIER SPEC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Newsletter Dispatch (Isaac Sellam Sharp Input) */}
      <section className="border-b border-[#282828] bg-[#151515] px-4 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <span className="font-tech-mono text-[10px] tracking-[0.24em] text-[#8C8C8C]">
            {t('newsletterTag')}
          </span>
          <h2 className="mt-2 font-editorial text-lg font-semibold text-[#F2F2F2] sm:text-xl">
            {t('newsletterTitle')}
          </h2>

          <form onSubmit={handleNewsletter} className="mt-7 flex flex-col gap-2 sm:flex-row sm:gap-0">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (newsStatus !== 'idle') setNewsStatus('idle');
              }}
              placeholder={t('newsletterPlaceholder')}
              className="flex-1 border border-[#323232] bg-[#0B0B0B] px-4 py-3.5 font-tech-mono text-xs tracking-[0.12em] text-[#F2F2F2] placeholder:text-[#5E5E5E] focus:border-[#F2F2F2] focus:outline-none"
            />
            <button
              type="submit"
              disabled={newsStatus === 'loading'}
              className="border border-[#F2F2F2] bg-[#F2F2F2] px-8 py-3.5 font-editorial text-[11px] font-semibold text-[#0B0B0B] transition-colors hover:bg-transparent hover:text-[#F2F2F2] sm:border-l-0"
            >
              {t('newsletterBtn')}
            </button>
          </form>

          {newsStatus === 'success' && (
            <p className="mt-3 font-tech-mono text-[11px] tracking-[0.16em] text-[#DFDFDF]">
              {t('newsletterSuccess')}
            </p>
          )}
          {newsStatus === 'duplicate' && (
            <p className="mt-3 font-tech-mono text-[11px] tracking-[0.16em] text-[#9A9A9A]">
              {t('newsletterDuplicate')}
            </p>
          )}
          {newsStatus === 'error' && (
            <p className="mt-3 font-tech-mono text-[11px] tracking-[0.16em] text-[#C92A2A]">
              {lang === 'ru' ? 'ПРОВЕРЬТЕ КОРРЕКТНОСТЬ EMAIL.' : 'CHECK EMAIL FORMAT.'}
            </p>
          )}
        </div>
      </section>

      {/* 7. Architectural 3-Column Service Strip (Isaac Sellam Bottom Strip — Strict 1px Hairlines) */}
      <section className="border-b border-[#282828] bg-[#0B0B0B]">
        <div className="mx-auto grid max-w-atelier grid-cols-1 divide-y divide-[#282828] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex flex-col justify-between p-8 sm:p-10">
            <div>
              <ShieldCheck className="h-5 w-5 text-[#9A9A9A]" strokeWidth={1.25} />
              <h3 className="mt-4 font-editorial text-xs font-semibold text-[#F2F2F2]">
                {t('service1Title')}
              </h3>
              <p className="mt-2 font-sans text-xs leading-relaxed text-[#9A9A9A]">
                {t('service1Desc')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOverlay('track')}
              className="mt-5 self-start atelier-link font-tech-mono text-[10px] tracking-[0.18em] text-[#DFDFDF]"
            >
              {t('service1Link')} →
            </button>
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-10">
            <div>
              <Globe className="h-5 w-5 text-[#9A9A9A]" strokeWidth={1.25} />
              <h3 className="mt-4 font-editorial text-xs font-semibold text-[#F2F2F2]">
                {t('service2Title')}
              </h3>
              <p className="mt-2 font-sans text-xs leading-relaxed text-[#9A9A9A]">
                {t('service2Desc')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOverlay('country')}
              className="mt-5 self-start atelier-link font-tech-mono text-[10px] tracking-[0.18em] text-[#DFDFDF]"
            >
              {t('service2Link')} →
            </button>
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-10">
            <div>
              <Layers className="h-5 w-5 text-[#9A9A9A]" strokeWidth={1.25} />
              <h3 className="mt-4 font-editorial text-xs font-semibold text-[#F2F2F2]">
                {t('service3Title')}
              </h3>
              <p className="mt-2 font-sans text-xs leading-relaxed text-[#9A9A9A]">
                {t('service3Desc')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'lab' })}
              className="mt-5 self-start atelier-link font-tech-mono text-[10px] tracking-[0.18em] text-[#DFDFDF]"
            >
              {t('service3Link')} →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
