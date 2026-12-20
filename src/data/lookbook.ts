import { LookbookEntry } from '../types';

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'lb-01',
    code: 'LOOK 01 // MONOLITH CONCRETE',
    title: {
      en: 'LAYERED WAXED LINEN & BOILED WOOL',
      ru: 'МНОГОСЛОЙНЫЙ ВОЩЁНЫЙ ЛЁН И ВАЛЯНАЯ ШЕРСТЬ',
    },
    caption: {
      en: 'Plomb 520 GSM waxed linen coat worn over coarse Ferrum merino knit, Tectonic articulated drop-crotch trouser, and hand-lasted Anvil horsehide combat boots.',
      ru: 'Пальто Plomb из вощёного льна 520 г/м² поверх джемпера Ferrum крупной вязки, брюки Tectonic с заниженным шагом и ботинки Anvil из конской кожи.',
    },
    location: { en: 'SECTOR IV — RAW CONCRETE HALL, PARIS', ru: 'СЕКТОР IV — БЕТОННЫЙ ЗАЛ, ПАРИЖ' },
    image: '/images/lookbook-01.jpg',
    productIds: ['obj-002', 'raw-008', 'obj-009', 'obj-010'],
  },
  {
    id: 'lb-02',
    code: 'LOOK 02 // ANATOMICAL SPINE',
    title: {
      en: 'CARAPACE CULATTA BACK ARCHITECTURE',
      ru: 'АРХИТЕКТУРА СПИНЫ CARAPACE CULATTA',
    },
    caption: {
      en: 'Exposed central spine seam cut from 1.4mm Tuscan vegetable-tanned horsehide. Articulated J-sleeves mold permanently to the wearer’s posture over time.',
      ru: 'Наружный центральный шов по позвоночнику из тосканской конской кожи 1.4 мм. Изогнутые J-рукава со временем фиксируют индивидуальную геометрию движений.',
    },
    location: { en: 'ATELIER STUDIO — NORTH LIGHT', ru: 'АТЕЛЬЕ-СТУДИЯ — СЕВЕРНЫЙ СВЕТ' },
    image: '/images/lookbook-04.jpg',
    productIds: ['obj-001', 'raw-007', 'obj-009'],
  },
  {
    id: 'lb-03',
    code: 'LOOK 03 // LEAD PATINA',
    title: {
      en: 'PLOMB FULL-LENGTH SILHOUETTE',
      ru: 'УДЛИНЁННЫЙ СИЛУЭТ PLOMB',
    },
    caption: {
      en: 'Cold-dyed Belgian linen canvas rubbed with dry mineral wax and closed with four forged iron clasps.',
      ru: 'Бельгийский лён холодного крашения с сухой минеральной пропиткой и четырьмя коваными железными крючками.',
    },
    location: { en: 'ATELIER ARCHIVE — ROOM 00', ru: 'АРХИВ АТЕЛЬЕ — ЗАЛ 00' },
    image: '/images/lookbook-02.jpg',
    productIds: ['obj-002', 'obj-010'],
  },
  {
    id: 'lb-04',
    code: 'LOOK 04 // FELTED VOLUME',
    title: {
      en: 'ASH BOILED MELTON DRAPE',
      ru: 'ДРАПИРОВКА ВАЛЯНОЙ ШЕРСТИ ASH',
    },
    caption: {
      en: '640 GSM boiled wool and ramie overcoat paired with Anvil horsehide boots. Raw frayed edges frame the monolithic vertical drape.',
      ru: 'Пальто из валяной шерсти 640 г/м² с волокном рами в паре с ботинками Anvil. Необработанные края подчёркивают вертикальную пластику.',
    },
    location: { en: 'ATELIER ARCHIVE — ROOM 00', ru: 'АРХИВ АТЕЛЬЕ — ЗАЛ 00' },
    image: '/images/lookbook-03.jpg',
    productIds: ['obj-004', 'raw-005', 'obj-010'],
  },
];
