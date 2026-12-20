import { CartItem, OrderCustomer, OrderReceipt, QuoteBreakdown } from '../types';
import { getCountryByCode } from '../data/countries';
import { getProductById } from '../data/products';

const VALID_PROMOS: Record<string, number> = {
  ARCHIVE10: 0.1,
  LAB00: 0.1,
};

export function computeLocalQuote(
  items: CartItem[],
  countryCode: string,
  shippingOptionId: string,
  promoCode = ''
): QuoteBreakdown {
  const country = getCountryByCode(countryCode);
  let subtotalEur = 0;

  for (const item of items) {
    const prod = getProductById(item.productId);
    if (!prod) continue;
    const qty = Math.max(1, Math.min(20, Number(item.quantity) || 1));
    subtotalEur += prod.priceEur * qty;
  }

  const normalizedPromo = promoCode.trim().toUpperCase();
  const discountRate = VALID_PROMOS[normalizedPromo] || 0;
  const discountEur = Math.round(subtotalEur * discountRate);
  const netSubtotalEur = Math.max(0, subtotalEur - discountEur);

  const shipOpt =
    country.shippingOptions.find((o) => o.id === shippingOptionId) || country.shippingOptions[0];
  const freeOver = shipOpt.freeOverEur || 0;
  const shippingEur = freeOver > 0 && netSubtotalEur >= freeOver ? 0 : shipOpt.priceEur;
  const freeShippingRemainingEur = freeOver > 0 ? Math.max(0, freeOver - netSubtotalEur) : 0;

  let dutiesEur = 0;
  let vatEur = 0;

  if (country.customsRegime === 'DDP') {
    const dutiable = Math.max(0, netSubtotalEur - country.deMinimisEur);
    dutiesEur = Math.round(dutiable * country.dutyRate);
    vatEur = Math.round((netSubtotalEur + dutiesEur) * country.vatRate);
  } else if (country.customsRegime === 'DDU') {
    const dutiable = Math.max(0, netSubtotalEur - country.deMinimisEur);
    dutiesEur = Math.round(dutiable * country.dutyRate);
    vatEur = 0;
  }

  const totalEur =
    country.customsRegime === 'DDP'
      ? netSubtotalEur + shippingEur + dutiesEur + vatEur
      : netSubtotalEur + shippingEur;

  const convert = (eur: number) => Math.round(eur * country.rateFromEur);

  return {
    countryCode: country.code,
    currency: country.currency,
    symbol: country.symbol,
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
    customsRegime: country.customsRegime,
    freeShippingRemainingEur,
    promoApplied: discountRate > 0 ? normalizedPromo : undefined,
  };
}

export function createLocalOrderReceipt(params: {
  items: CartItem[];
  customer: OrderCustomer;
  shippingOptionId: string;
  paymentMethod: string;
  promoCode: string;
  language: 'ru' | 'en';
}): OrderReceipt {
  const country = getCountryByCode(params.customer.countryCode);
  const shipOpt =
    country.shippingOptions.find((o) => o.id === params.shippingOptionId) ||
    country.shippingOptions[0];
  const quote = computeLocalQuote(
    params.items,
    params.customer.countryCode,
    shipOpt.id,
    params.promoCode
  );
  const randCode = Math.random().toString(36).slice(2, 6).toUpperCase();

  return {
    orderNumber: `OBJ-00-2026-${randCode}`,
    createdAt: new Date().toISOString(),
    status: 'CONFIRMED',
    language: params.language,
    customer: params.customer,
    shippingOptionId: shipOpt.id,
    shippingCarrier: shipOpt.carrier,
    shippingMethodName: shipOpt.name,
    transitEstimate: shipOpt.transitDays,
    paymentMethod: params.paymentMethod,
    items: params.items
      .map((i) => {
        const p = getProductById(i.productId);
        if (!p) return null;
        return {
          sku: p.sku,
          name: p.name,
          size: i.size,
          quantity: i.quantity,
          unitPriceEur: p.priceEur,
          hsCode: p.hsCode,
          image: p.images[0],
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    quote,
  };
}
