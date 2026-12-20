import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AtelierReveal, HairlineDraw, TextMaskReveal } from '../components/MotionPrimitives';

export const LabPage: React.FC = () => {
  const { lang, navigate } = useStore();
  const [patinaStep, setPatinaStep] = useState(0);

  const stages = [
    {
      num: '01',
      image: '/images/atelier-hide.jpg',
      meta: { en: '42-DAY VEGETABLE PIT TANNING', ru: '42 ДНЯ РАСТИТЕЛЬНОГО ДУБЛЕНИЯ' },
      title: { en: 'VEGETABLE TANNING & COLD DYE', ru: 'РАСТИТЕЛЬНОЕ ДУБЛЕНИЕ И ХОЛОДНОЕ КРАШЕНИЕ' },
      body: {
        en: 'Full-grain culatta horsehide and calfskin are pit-tanned in Tuscany without chrome salts. Completed coats and knitwear undergo cold iron-oxide and mineral plaster baths in our Paris workshop so dye settles unevenly into seams and grain.',
        ru: 'Цельная конская кулатта и телячья кожа дубятся в Тоскане без хромовых солей. Готовые пальто и трикотаж проходят холодные железо-оксидные и минеральные ванны в Париже, чтобы пигмент оседал в швах и рельефе.',
      },
    },
    {
      num: '02',
      image: '/images/carapace-back.jpg',
      meta: { en: 'KINETIC BIAS PATTERNING', ru: 'КИНЕТИЧЕСКОЕ КОНСТРУИРОВАНИЕ' },
      title: { en: 'ANATOMICAL J-SEAM ARCHITECTURE', ru: 'АНАТОМИЧЕСКИЙ J-КРОЙ И ШВЫ' },
      body: {
        en: 'Sleeves and trouser legs are drafted along curved human kinetic axes rather than flat tailoring blocks. External waxed-linen spine seams act as an exoskeleton that softens to match the wearer’s shoulders and elbows.',
        ru: 'Рукава и штанины строятся по изогнутым осям движения тела, а не по плоским лекалам. Наружные швы вощёной льняной нитью работают как каркас, постепенно принимающий геометрию плеч и локтей.',
      },
    },
    {
      num: '03',
      image: '/images/atelier-hardware.jpg',
      meta: { en: 'ACID-PATINATED RAW STEEL', ru: 'КИСЛОТНОЕ ОКСИДИРОВАНИЕ СТАЛИ' },
      title: { en: 'FORGED OXIDIZED HARDWARE', ru: 'КОВАНАЯ ОКСИДИРОВАННАЯ ФУРНИТУРА' },
      body: {
        en: 'Every clasp, hook, and internal archive plate is cast in raw steel, acid-oxidized, and hand-brushed. Zippers are heavy-gauge Swiss Riri M8 finished in non-reflective matte gunmetal.',
        ru: 'Каждый крючок, карабин и внутренняя серийная табличка отливаются из стали, проходят кислотное оксидирование и ручную шлифовку. Молнии — тяжёлые швейцарские Riri M8 с матовым покрытием.',
      },
    },
    {
      num: '04',
      image: '/images/brand-logo-plaque.jpg',
      meta: { en: 'EDITIONS OF 15 TO 80 UNITS', ru: 'ТИРАЖИ ОТ 15 ДО 80 ЭКЗЕМПЛЯРОВ' },
      title: { en: 'SMALL-BATCH SERIAL REGISTRY', ru: 'РЕЕСТР МАЛЫХ ТИРАЖЕЙ' },
      body: {
        en: 'We produce zero seasonal surplus. Editions range from 15 to 80 numbered garments; each piece carries a stamped steel tag recording its edition number and atelier sign-off for lifetime repair eligibility.',
        ru: 'Мы не производим избыточных стоков. Тиражи составляют от 15 до 80 изделий; на каждом закреплена стальная бирка с индивидуальным номером, дающая право на пожизненный ремонт в ателье.',
      },
    },
  ];

  const patinaStages = [
    {
      time: { en: 'DAY 01', ru: 'ДЕНЬ 01' },
      label: { en: 'RAW ARCHITECTURAL SHELL', ru: 'СЫРОЙ АРХИТЕКТУРНЫЙ КАРКАС' },
      desc: {
        en: 'Dense 1.4mm vegetable-tanned horsehide stands under its own structure; matte dry wax absorbs light evenly across seams.',
        ru: 'Плотная конская кожа 1.4 мм держит собственную форму; матовый сухой воск равномерно поглощает свет по швам.',
      },
      metric: 'SURFACE GLOSS: 04%',
    },
    {
      time: { en: 'MONTH 06', ru: 'МЕСЯЦ 06' },
      label: { en: 'KINETIC CREASE MEMORY', ru: 'ПАМЯТЬ СКЛАДОК ДВИЖЕНИЯ' },
      desc: {
        en: 'Curved J-sleeves lock into permanent accordion folds at the inner elbow; cold-dyed linen and fleece reveal chalky graphite ridges.',
        ru: 'Изогнутые J-рукава фиксируют рельефные складки на сгибах локтей; на швах проявляется графитовая глубина холодного крашения.',
      },
      metric: 'SURFACE GLOSS: 18%',
    },
    {
      time: { en: 'YEAR 03+', ru: 'ГОД 03+' },
      label: { en: 'BURNISHED PERSONAL PATINA', ru: 'ИНДИВИДУАЛЬНАЯ ПАТИНА' },
      desc: {
        en: 'Natural body oils and friction polish high points to deep smoked charcoal while recesses stay dead-matte. Ready for Paris atelier re-waxing.',
        ru: 'Естественное трение полирует грани до глубокого антрацита при абсолютно матовых углублениях. Изделие готово к повторному вощению в ателье.',
      },
      metric: 'SURFACE GLOSS: 34%',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F2F2F2]">
      {/* Full-bleed Atelier Header Banner */}
      <section className="relative flex min-h-[56vh] items-end overflow-hidden border-b border-[#282828]">
        <img
          src="/images/lab-atelier.jpg"
          alt="OBJECT // 00 Atelier Workbench"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.55]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/35 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-atelier px-4 py-14 sm:px-8">
          <span className="font-tech-mono text-[10px] tracking-[0.24em] text-[#B8B8B8]">
            HEADQUARTER // LAB — RUE DE TURENNE 74, PARIS
          </span>
          <TextMaskReveal>
            <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#F2F2F2] sm:text-5xl">
              {lang === 'ru' ? 'ЛАБОРАТОРИЯ МАТЕРИИ // 00' : 'MATERIAL LABORATORY // 00'}
            </h1>
          </TextMaskReveal>
        </div>
      </section>

      {/* Illustrated 4-Stage Process Grid */}
      <section className="mx-auto max-w-atelier px-4 py-16 sm:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-px border border-[#282828] bg-[#282828] md:grid-cols-2">
          {stages.map((st, idx) => (
            <AtelierReveal
              key={st.num}
              delay={idx * 0.06}
              className="group flex flex-col justify-between bg-[#111111] transition-colors duration-300 hover:bg-[#141414]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#242424] bg-[#0B0B0B]">
                <img
                  src={st.image}
                  alt={st.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2 border border-[#343434] bg-[#0B0B0B]/88 px-2.5 py-1 font-tech-mono text-[10px] tracking-[0.2em]">
                  <span className="h-1.5 w-1.5 bg-[#C92A2A]" />
                  <span className="text-[#F2F2F2]">STAGE // {st.num}</span>
                </div>
                <div className="absolute bottom-3 right-3 border border-[#2C2C2C] bg-[#0B0B0B]/85 px-2.5 py-1 font-tech-mono text-[9px] tracking-[0.16em] text-[#A8A8A8]">
                  {st.meta[lang]}
                </div>
              </div>

              <div className="p-8 sm:p-10">
                <h2 className="font-editorial text-lg font-semibold text-[#F2F2F2]">
                  {st.title[lang]}
                </h2>
                <HairlineDraw className="my-5 bg-[#2A2A2A]" />
                <p className="font-sans text-sm leading-relaxed text-[#B0B0B0]">{st.body[lang]}</p>
              </div>
            </AtelierReveal>
          ))}
        </div>

        {/* Interactive Patina Evolution Study */}
        <div className="mt-16 border border-[#282828] bg-[#121212] p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#282828] pb-5">
            <div>
              <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#8E8E8E]">
                PATINA EVOLUTION // LONGITUDINAL STUDY
              </span>
              <h2 className="mt-1.5 font-editorial text-xl font-semibold text-[#F2F2F2]">
                {lang === 'ru' ? 'КАК СТАРЕЕТ КОЖА OBJECT // 00' : 'HOW OBJECT // 00 LEATHER AGES'}
              </h2>
            </div>
            <span className="font-tech-mono text-[10px] tracking-[0.18em] text-[#E04444]">
              {patinaStages[patinaStep].metric}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {patinaStages.map((ps, idx) => {
              const active = idx === patinaStep;
              return (
                <button
                  key={ps.time.en}
                  type="button"
                  onClick={() => setPatinaStep(idx)}
                  className={`border p-5 text-left transition-colors ${
                    active
                      ? 'border-[#F2F2F2] bg-[#181818]'
                      : 'border-[#262626] bg-[#0D0D0D] hover:border-[#4A4A4A]'
                  }`}
                >
                  <div className="flex items-center justify-between font-tech-mono text-[10px] tracking-[0.2em]">
                    <span className={active ? 'text-[#F2F2F2]' : 'text-[#7A7A7A]'}>
                      {ps.time[lang]}
                    </span>
                    <span className={active ? 'text-[#E04444]' : 'text-[#444444]'}>
                      {active ? '[ ACTIVE ]' : `0${idx + 1}`}
                    </span>
                  </div>
                  <p className="mt-2.5 font-editorial text-xs font-semibold text-[#F2F2F2]">
                    {ps.label[lang]}
                  </p>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#A0A0A0]">
                    {ps.desc[lang]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Atelier Visit / Repair Policy Block */}
        <div className="mt-12 grid grid-cols-1 gap-8 border border-[#282828] bg-[#151515] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#8E8E8E]">
              LIFETIME GARMENT ARCHIVE & REPAIR
            </span>
            <h3 className="mt-2 font-editorial text-xl font-semibold text-[#F2F2F2]">
              {lang === 'ru'
                ? 'РЕСТАВРАЦИЯ, ПЕРЕВОЩЕНИЕ И ИНДИВИДУАЛЬНАЯ ПОСАДКА'
                : 'RE-WAXING, RESOLING & PRIVATE ATELIER FITTINGS'}
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[#A8A8A8]">
              {lang === 'ru'
                ? 'Владельцы нумерованных изделий OBJECT // 00 могут отправить куртку или ботинки в наше ателье для повторного вощения, замены ранта Vibram или укрепления швов.'
                : 'Holders of serialized OBJECT // 00 garments may dispatch outerwear or footwear back to our Paris atelier for mineral re-waxing, Goodyear Vibram resoling, or seam reinforcement.'}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              type="button"
              onClick={() => navigate({ page: 'catalog', filter: 'all' })}
              className="inline-flex items-center gap-3 border border-[#F2F2F2] bg-[#F2F2F2] px-6 py-3.5 font-editorial text-[11px] font-semibold text-[#0B0B0B] transition-colors hover:bg-transparent hover:text-[#F2F2F2]"
            >
              <span>{lang === 'ru' ? 'ПЕРЕЙТИ К КОЛЛЕКЦИИ' : 'EXPLORE COLLECTION'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
