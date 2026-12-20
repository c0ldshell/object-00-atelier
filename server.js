import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const NEWSLETTER_FILE = path.join(DATA_DIR, 'newsletter.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Mirror authoritative pricing & country matrix server-side for order validation
const PRODUCT_PRICES = {
  'obj-001': { sku: 'OBJ-001-HRS', priceEur: 2180, hsCode: '4203.10' },
  'obj-002': { sku: 'OBJ-002-PLM', priceEur: 1640, hsCode: '6201.40' },
  'obj-003': { sku: 'OBJ-003-SCP', priceEur: 1890, hsCode: '4203.10' },
  'obj-004': { sku: 'OBJ-004-ASH', priceEur: 1480, hsCode: '6201.20' },
  'raw-005': { sku: 'RAW-005-MNL', priceEur: 460, hsCode: '6110.20' },
  'raw-006': { sku: 'RAW-006-CND', priceEur: 340, hsCode: '6110.20' },
  'raw-007': { sku: 'RAW-007-TRS', priceEur: 220, hsCode: '6109.10' },
  'raw-008': { sku: 'RAW-008-FRM', priceEur: 580, hsCode: '6110.11' },
  'obj-009': { sku: 'OBJ-009-TCT', priceEur: 720, hsCode: '6203.42' },
  'obj-010': { sku: 'OBJ-010-ANV', priceEur: 1190, hsCode: '6403.91' },
};

const COUNTRY_RULES = {
  RU: { currency: 'RUB', symbol: '₽', rate: 104, regime: 'DDU', vat: 0, duty: 0.15, deMinimis: 200, shipping: { 'ru-air-express': { price: 45, freeOver: 1400 }, 'ru-atelier-hand': { price: 85 } } },
  FR: { currency: 'EUR', symbol: '€', rate: 1, regime: 'EU_INCLUDED', vat: 0.2, duty: 0, deMinimis: 999999, shipping: { 'fr-courier': { price: 18, freeOver: 750 }, 'fr-atelier-pickup': { price: 0 } } },
  DE: { currency: 'EUR', symbol: '€', rate: 1, regime: 'EU_INCLUDED', vat: 0.19, duty: 0, deMinimis: 999999, shipping: { 'eu-dhl-express': { price: 25, freeOver: 800 } } },
  IT: { currency: 'EUR', symbol: '€', rate: 1, regime: 'EU_INCLUDED', vat: 0.22, duty: 0, deMinimis: 999999, shipping: { 'it-dhl-express': { price: 25, freeOver: 800 } } },
  US: { currency: 'USD', symbol: '$', rate: 1.09, regime: 'DDP', vat: 0.08, duty: 0.06, deMinimis: 740, shipping: { 'us-dhl-ddp': { price: 40, freeOver: 1200 }, 'us-fedex-prio': { price: 65 } } },
  GB: { currency: 'GBP', symbol: '£', rate: 0.85, regime: 'DDP', vat: 0.2, duty: 0.04, deMinimis: 155, shipping: { 'gb-dhl-ddp': { price: 32, freeOver: 1000 } } },
  SG: { currency: 'SGD', symbol: 'S$', rate: 1.46, regime: 'DDP', vat: 0.09, duty: 0, deMinimis: 0, shipping: { 'sg-dhl-ddp': { price: 42, freeOver: 1200 } } },
  JP: { currency: 'JPY', symbol: '¥', rate: 164, regime: 'DDP', vat: 0.1, duty: 0.08, deMinimis: 100, shipping: { 'jp-dhl-ddp': { price: 45, freeOver: 1300 } } },
  CH: { currency: 'CHF', symbol: 'CHF ', rate: 0.94, regime: 'DDP', vat: 0.081, duty: 0, deMinimis: 0, shipping: { 'ch-dhl-ddp': { price: 28, freeOver: 900 } } },
  AE: { currency: 'AED', symbol: 'AED ', rate: 4.0, regime: 'DDP', vat: 0.05, duty: 0.05, deMinimis: 250, shipping: { 'ae-dhl-ddp': { price: 40, freeOver: 1200 } } },
  KZ: { currency: 'KZT', symbol: '₸', rate: 535, regime: 'DDU', vat: 0, duty: 0.15, deMinimis: 200, shipping: { 'kz-dhl': { price: 42, freeOver: 1300 } } },
  KR: { currency: 'KRW', symbol: '₩', rate: 1510, regime: 'DDP', vat: 0.1, duty: 0.08, deMinimis: 135, shipping: { 'kr-dhl-ddp': { price: 45, freeOver: 1300 } } },
};

const VALID_PROMOS = { ARCHIVE10: 0.1, LAB00: 0.1 };

function computeQuote(items, countryCode, shippingOptionId, promoCode) {
  const rule = COUNTRY_RULES[countryCode] || COUNTRY_RULES.FR;
  let subtotalEur = 0;
  for (const item of items) {
    const prod = PRODUCT_PRICES[item.productId];
    if (!prod) continue;
    const qty = Math.max(1, Math.min(20, Number(item.quantity) || 1));
    subtotalEur += prod.priceEur * qty;
  }

  const normalizedPromo = typeof promoCode === 'string' ? promoCode.trim().toUpperCase() : '';
  const discountRate = VALID_PROMOS[normalizedPromo] || 0;
  const discountEur = Math.round(subtotalEur * discountRate);
  const netSubtotalEur = Math.max(0, subtotalEur - discountEur);

  const shipKeys = Object.keys(rule.shipping);
  const shipRule = rule.shipping[shippingOptionId] || rule.shipping[shipKeys[0]];
  const freeOver = shipRule.freeOver || 0;
  const shippingEur = freeOver > 0 && netSubtotalEur >= freeOver ? 0 : shipRule.price;
  const freeShippingRemainingEur = freeOver > 0 ? Math.max(0, freeOver - netSubtotalEur) : 0;

  let dutiesEur = 0;
  let vatEur = 0;

  if (rule.regime === 'DDP') {
    const dutiable = Math.max(0, netSubtotalEur - rule.deMinimis);
    dutiesEur = Math.round(dutiable * rule.duty);
    vatEur = Math.round((netSubtotalEur + dutiesEur) * rule.vat);
  } else if (rule.regime === 'DDU') {
    // Informational estimate of border duty (not charged at checkout under DDU/DAP)
    const dutiable = Math.max(0, netSubtotalEur - rule.deMinimis);
    dutiesEur = Math.round(dutiable * rule.duty);
    vatEur = 0;
  }

  const totalEur =
    rule.regime === 'DDP'
      ? netSubtotalEur + shippingEur + dutiesEur + vatEur
      : netSubtotalEur + shippingEur;

  const convert = (eur) => Math.round(eur * rule.rate);

  return {
    countryCode,
    currency: rule.currency,
    symbol: rule.symbol,
    subtotalEur,
    discountEur,
    shippingEur,
    dutiesEur,
    vatEur,
    totalEur,
    subtotalLocal: convert(subtotalEur),
    discountLocal: convert(discountEur),
    shippingLocal: convert(shippingEur),
    dutiesLocal: convert(dutiesEur),
    vatLocal: convert(vatEur),
    totalLocal: convert(totalEur),
    customsRegime: rule.regime,
    freeShippingRemainingEur,
    promoApplied: discountRate > 0 ? normalizedPromo : undefined,
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'OBJECT // 00 ATELIER' });
});

app.post('/api/shipping/quote', (req, res) => {
  const { items = [], countryCode = 'RU', shippingOptionId = '', promoCode = '' } = req.body || {};
  if (!Array.isArray(items)) {
    return res.status(400).json({ error: 'Invalid items payload' });
  }
  return res.json(computeQuote(items, countryCode, shippingOptionId, promoCode));
});

app.post('/api/orders', (req, res) => {
  const body = req.body || {};
  const { items, customer, shippingOptionId, shippingCarrier, shippingMethodName, transitEstimate, paymentMethod, promoCode, language } = body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one garment.' });
  }
  if (!customer || !customer.email || !customer.firstName || !customer.lastName || !customer.city || !customer.addressLine1) {
    return res.status(400).json({ error: 'Required shipping fields are incomplete.' });
  }

  const quote = computeQuote(items, customer.countryCode || 'RU', shippingOptionId, promoCode);
  const randCode = Math.random().toString(36).slice(2, 6).toUpperCase();
  const orderNumber = `OBJ-00-2026-${randCode}`;

  const receipt = {
    orderNumber,
    createdAt: new Date().toISOString(),
    status: 'CONFIRMED',
    language: language === 'en' ? 'en' : 'ru',
    customer,
    shippingOptionId,
    shippingCarrier: shippingCarrier || 'ATELIER EXPRESS',
    shippingMethodName: shippingMethodName || { en: 'Insured International Courier', ru: 'Застрахованная международная доставка' },
    transitEstimate: transitEstimate || { en: '3–7 business days', ru: '3–7 рабочих дней' },
    paymentMethod: paymentMethod || 'card_intl',
    items: items.map((i) => ({
      sku: i.sku || PRODUCT_PRICES[i.productId]?.sku || 'OBJ-000',
      name: i.name,
      size: i.size,
      quantity: i.quantity,
      unitPriceEur: PRODUCT_PRICES[i.productId]?.priceEur || i.unitPriceEur || 0,
      hsCode: PRODUCT_PRICES[i.productId]?.hsCode || '6201.40',
      image: i.image,
    })),
    quote,
  };

  const orders = readJson(ORDERS_FILE, []);
  orders.unshift(receipt);
  writeJson(ORDERS_FILE, orders.slice(0, 200));

  return res.status(201).json(receipt);
});

app.get('/api/orders/:orderNumber', (req, res) => {
  const code = String(req.params.orderNumber || '').trim().toUpperCase();
  const orders = readJson(ORDERS_FILE, []);
  const found = orders.find((o) => o.orderNumber.toUpperCase() === code);
  if (!found) {
    return res.status(404).json({ error: 'Order not found' });
  }
  return res.json(found);
});

app.post('/api/newsletter', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  const subscribers = readJson(NEWSLETTER_FILE, []);
  if (subscribers.some((s) => s.email === email)) {
    return res.status(200).json({ status: 'duplicate' });
  }
  subscribers.push({ email, joinedAt: new Date().toISOString() });
  writeJson(NEWSLETTER_FILE, subscribers);
  return res.status(201).json({ status: 'subscribed' });
});

// Serve standalone preview.html directly if present
const previewFile = path.join(__dirname, 'preview.html');
app.get('/preview.html', (_req, res) => {
  if (fs.existsSync(previewFile)) return res.sendFile(previewFile);
  return res.status(404).send('preview.html not built');
});

// Serve static production frontend
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { maxAge: '7d' }));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(PORT, HOST, () => {
  console.log(`OBJECT // 00 Atelier server listening at http://localhost:${PORT}`);
});
