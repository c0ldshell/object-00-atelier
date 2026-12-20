import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AtelierReveal, HairlineDraw, TextMaskReveal } from '../components/MotionPrimitives';

export const LabPage: React.FC = () => {
  const { lang, navigate } = useStore();

  const stages = [
    {
      num: '01',
      title: { en: 'VEGETABLE TANNING & COLD DYE', ru: 'РАСТИТЕЛЬНОЕ ДУБЛЕНИЕ И ХОЛОДНОЕ КРАШЕНИЕ' },
      body: {
        en: 'Full-grain culatta horsehide and calfskin are pit-tanned in Tuscany without chrome salts. Completed coats and knitwear undergo cold iron-oxide and mineral plaster baths in our Paris workshop so dye settles unevenly into seams and grain.',
        ru: 'Цельная конская кулатта и телячья кожа дубятся в Тоскане без хромовых солей. Готовые пальто и трикотаж проходят холодные железо-оксидные и минеральные ванны в Париже, чтобы пигмент оседал в швах и рельефе.',
      },
    },
    {
      num: '02',
      title: { en: 'ANATOMICAL J-SEAM ARCHITECTURE', ru: 'АНАТОМИЧЕСКИЙ J-КРОЙ И ШВЫ' },
      body: {
        en: 'Sleeves and trouser legs are drafted along curved human kinetic axes rather than flat tailoring blocks. External waxed-linen spine seams act as an exoskeleton that softens to match the wearer’s shoulders and elbows.',
        ru: 'Рукава и штанины строятся по изогнутым осям движения тела, а не по плоским лекалам. Наружные швы вощёной льняной нитью работают как каркас, постепенно принимающий геометрию плеч и локтей.',
      },
    },
    {
      num: '03',
      title: { en: 'FORGED OXIDIZED HARDWARE', ru: 'КОВАНАЯ ОКСИДИРОВАННАЯ ФУРНИТУРА' },
      body: {
        en: 'Every clasp, hook, and internal archive plate is cast in raw steel, acid-oxidized, and hand-brushed. Zippers are heavy-gauge Swiss Riri M8 finished in non-reflective matte gunmetal.',
        ru: 'Каждый крючок, карабин и внутренняя серийная табличка отливаются из стали, проходят кислотное оксидирование и ручную шлифовку. Молнии — тяжёлые швейцарские Riri M8 с матовым покрытием.',
      },
    },
    {
      num: '04',
      title: { en: 'SMALL-BATCH SERIAL REGISTRY', ru: 'РЕЕСТР МАЛЫХ ТИРАЖЕЙ' },
      body: {
        en: 'We produce zero seasonal surplus. Editions range from 15 to 80 numbered garments; each piece carries a stamped steel tag recording its edition number and atelier sign-off for lifetime repair eligibility.',
        ru: 'Мы не производим избыточных стоков. Тиражи составляют от 15 до 80 изделий; на каждом закреплена стальная бирка с индивидуальным номером, дающая право на пожизненный ремонт в ателье.',
      },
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
          <span className="font-tech-mono text-[10px] tracking-[0.24em] text-[#A8A8A8]">
            HEADQUARTER // LAB — RUE DE TURENNE, PARIS
          </span>
          <TextMaskReveal>
            <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#F2F2F2] sm:text-5xl">
              {lang === 'ru' ? 'ЛАБОРАТОРИЯ МАТЕРИИ // 00' : 'MATERIAL LABORATORY // 00'}
            </h1>
          </TextMaskReveal>
        </div>
      </section>

      {/* Process Grid */}
      <section className="mx-auto max-w-atelier px-4 py-16 sm:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-px bg-[#282828] border border-[#282828] md:grid-cols-2">
          {stages.map((st, idx) => (
            <AtelierReveal key={st.num} delay={idx * 0.08} className="bg-[#111111] p-8 sm:p-12">
              <span className="font-tech-mono text-xs tracking-[0.22em] text-[#C92A2A]">
                STAGE // {st.num}
              </span>
              <h2 className="mt-4 font-editorial text-lg font-semibold text-[#F2F2F2]">
                {st.title[lang]}
              </h2>
              <HairlineDraw className="my-5 bg-[#282828]" />
              <p className="font-sans text-sm leading-relaxed text-[#A8A8A8]">{st.body[lang]}</p>
            </AtelierReveal>
          ))}
        </div>

        {/* Atelier Visit / Repair Policy Block */}
        <div className="mt-16 grid grid-cols-1 gap-8 border border-[#282828] bg-[#151515] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <span className="font-tech-mono text-[10px] tracking-[0.22em] text-[#8C8C8C]">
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
