import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Shield, Globe, Lock, Truck, FileText } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COUNTRIES, formatMoney, getCountryByCode } from '../data/countries';
import { getProductById } from '../data/products';
import { OrderCustomer, OrderReceipt, QuoteBreakdown } from '../types';
import { ATELIER_EASE } from '../components/MotionPrimitives';
import { computeLocalQuote, createLocalOrderReceipt } from '../utils/localApi';

export const CheckoutPage: React.FC = () => {
  const {
    lang,
    t,
    country,
    setCountryCode,
    cart,
    clearCart,
    navigate,
    saveOrderLocally,
  } = useStore();

  const [customer, setCustomer] = useState<OrderCustomer>({
    email: '',
    firstName: '',
    lastName: '',
    phone: country.phonePrefix + ' ',
    countryCode: country.code,
    city: '',
    region: '',
    postalCode: '',
    addressLine1: '',
    addressLine2: '',
    taxId: '',
    notes: '',
  });

  const [shippingOptionId, setShippingOptionId] = useState<string>(country.shippingOptions[0].id);
  const [paymentMethod, setPaymentMethod] = useState<string>(country.paymentMethods[0]);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<'none' | 'ok' | 'invalid'>('none');
  const [quote, setQuote] = useState<QuoteBreakdown | null>(() =>
    computeLocalQuote(cart, country.code, country.shippingOptions[0].id, '')
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const activeCountry = getCountryByCode(customer.countryCode);

  // Sync country changes with global store & reset dependent courier/payment/phone prefix
  const handleCountryChange = (newCode: string) => {
    const next = getCountryByCode(newCode);
    setCountryCode(newCode);
    setCustomer((prev) => ({
      ...prev,
      countryCode: newCode,
      phone:
        prev.phone.trim() === '' || prev.phone.trim() === activeCountry.phonePrefix
          ? next.phonePrefix + ' '
          : prev.phone,
    }));
    setShippingOptionId(next.shippingOptions[0].id);
    setPaymentMethod(next.paymentMethods[0]);
  };

  // Sync if user switches country via header modal while on checkout
  useEffect(() => {
    if (country.code !== customer.countryCode) {
      setCustomer((prev) => ({ ...prev, countryCode: country.code }));
      setShippingOptionId(country.shippingOptions[0].id);
      setPaymentMethod(country.paymentMethods[0]);
    }
  }, [country.code]);

  // Live international quote calculation (uses /api when available, falls back seamlessly in standalone preview)
  useEffect(() => {
    if (cart.length === 0) return;
    let cancelled = false;
    const localEstimate = computeLocalQuote(cart, customer.countryCode, shippingOptionId, appliedPromo);
    setQuote(localEstimate);

    const fetchQuote = async () => {
      if (window.location.protocol === 'file:') return;
      try {
        const res = await fetch('/api/shipping/quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: cart,
            countryCode: customer.countryCode,
            shippingOptionId,
            promoCode: appliedPromo,
          }),
        });
        if (!res.ok) return;
        const data: QuoteBreakdown = await res.json();
        if (!cancelled) setQuote(data);
      } catch {
        // Already hydrated with accurate localEstimate
      }
    };
    fetchQuote();
    return () => {
      cancelled = true;
    };
  }, [cart, customer.countryCode, shippingOptionId, appliedPromo]);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'ARCHIVE10' || code === 'LAB00') {
      setAppliedPromo(code);
      setPromoFeedback('ok');
    } else {
      setAppliedPromo('');
      setPromoFeedback('invalid');
    }
  };

  const paymentLabel = (key: string) => {
    switch (key) {
      case 'card_intl':
        return t('paymentCard');
      case 'apple_pay':
        return t('paymentApple');
      case 'sepa':
        return t('paymentSepa');
      case 'mir_sbp':
        return t('paymentMir');
      default:
        return t('paymentWire');
    }
  };

  const selectedShippingOption =
    activeCountry.shippingOptions.find((o) => o.id === shippingOptionId) ||
    activeCountry.shippingOptions[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!customer.email || !customer.firstName || !customer.lastName || !customer.city || !customer.addressLine1 || !customer.postalCode) {
      setErrorMsg(
        lang === 'ru'
          ? 'ЗАПОЛНИТЕ ВСЕ ОБЯЗАТЕЛЬНЫЕ ПОЛЯ ПОЛУЧАТЕЛЯ И АДРЕСА.'
          : 'PLEASE COMPLETE ALL REQUIRED RECIPIENT AND ADDRESS FIELDS.'
      );
      return;
    }

    setSubmitting(true);
    const finalize = (orderData: OrderReceipt) => {
      saveOrderLocally(orderData);
      clearCart();
      setReceipt(orderData);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    try {
      if (window.location.protocol === 'file:') {
        finalize(
          createLocalOrderReceipt({
            items: cart,
            customer,
            shippingOptionId: selectedShippingOption.id,
            paymentMethod,
            promoCode: appliedPromo,
            language: lang,
          })
        );
        return;
      }

      const payloadItems = cart
        .map((c) => {
          const p = getProductById(c.productId);
          if (!p) return null;
          return {
            productId: p.id,
            sku: p.sku,
            name: p.name,
            size: c.size,
            quantity: c.quantity,
            unitPriceEur: p.priceEur,
            hsCode: p.hsCode,
            image: p.images[0],
          };
        })
        .filter(Boolean);

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: payloadItems,
          customer,
          shippingOptionId: selectedShippingOption.id,
          shippingCarrier: selectedShippingOption.carrier,
          shippingMethodName: selectedShippingOption.name,
          transitEstimate: selectedShippingOption.transitDays,
          paymentMethod,
          promoCode: appliedPromo,
          language: lang,
        }),
      });

      if (!res.ok) {
        finalize(
          createLocalOrderReceipt({
            items: cart,
            customer,
            shippingOptionId: selectedShippingOption.id,
            paymentMethod,
            promoCode: appliedPromo,
            language: lang,
          })
        );
        return;
      }

      const data: OrderReceipt = await res.json();
      finalize(data);
    } catch {
      finalize(
        createLocalOrderReceipt({
          items: cart,
          customer,
          shippingOptionId: selectedShippingOption.id,
          paymentMethod,
          promoCode: appliedPromo,
          language: lang,
        })
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Commercial Invoice Confirmation View
  if (receipt) {
    const recCountry = getCountryByCode(receipt.customer.countryCode);
    return (
      <div className="min-h-screen bg-[#0B0B0B] px-4 py-14 text-[#F2F2F2] sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: ATELIER_EASE }}
          className="mx-auto max-w-3xl border border-[#343434] bg-[#111111]"
        >
          <div className="border-b border-[#282828] bg-[#151515] p-6 sm:p-10">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] tracking-[0.22em] text-[#9A9A9A]">
              <Check className="h-3.5 w-3.5 text-[#F2F2F2]" />
              <span>{t('orderConfirmedTag')}</span>
            </div>
            <h1 className="mt-2 font-editorial text-2xl font-semibold text-[#F2F2F2] sm:text-3xl">
              {t('orderConfirmedTitle')}
            </h1>
            <p className="mt-3 font-sans text-xs leading-relaxed text-[#A8A8A8]">
              {t('orderConfirmedDesc')}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#343434] bg-[#0B0B0B] px-5 py-4">
              <div>
                <span className="block font-tech-mono text-[9px] tracking-[0.2em] text-[#7D7D7D]">
                  {t('orderRefLabel')}
                </span>
                <span className="mt-1 block font-tech-mono text-lg tracking-[0.12em] text-white">
                  {receipt.orderNumber}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={() => {
                    try {
                      navigator.clipboard?.writeText(receipt.orderNumber);
                    } catch {
                      // ignore clipboard restriction
                    }
                  }}
                  className="border border-[#383838] bg-[#141414] px-3 py-1.5 font-tech-mono text-[10px] tracking-[0.14em] text-[#DFDFDF] hover:border-[#F2F2F2] hover:text-white"
                >
                  {lang === 'ru' ? 'КОПИРОВАТЬ НОМЕР' : 'COPY REF'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="border border-[#383838] bg-[#141414] px-3 py-1.5 font-tech-mono text-[10px] tracking-[0.14em] text-[#DFDFDF] hover:border-[#F2F2F2] hover:text-white"
                >
                  {lang === 'ru' ? 'ПЕЧАТЬ ИНВОЙСА' : 'PRINT INVOICE'}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#282828] border-b border-[#282828] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="p-6 font-tech-mono text-[11px]">
              <span className="text-[9px] tracking-[0.2em] text-[#7A7A7A]">
                {lang === 'ru' ? 'ПОЛУЧАТЕЛЬ И АДРЕС' : 'RECIPIENT & DESTINATION'}
              </span>
              <p className="mt-2 text-[#F2F2F2]">
                {receipt.customer.firstName} {receipt.customer.lastName}
              </p>
              <p className="mt-1 text-[#A8A8A8]">{receipt.customer.addressLine1}</p>
              {receipt.customer.addressLine2 && (
                <p className="text-[#A8A8A8]">{receipt.customer.addressLine2}</p>
              )}
              <p className="text-[#A8A8A8]">
                {receipt.customer.city}, {receipt.customer.region} {receipt.customer.postalCode}
              </p>
              <p className="mt-1 text-[#F2F2F2]">{recCountry.name[lang]}</p>
              <p className="mt-2 text-[10px] text-[#7A7A7A]">
                {receipt.customer.email} · {receipt.customer.phone}
              </p>
            </div>

            <div className="p-6 font-tech-mono text-[11px]">
              <span className="text-[9px] tracking-[0.2em] text-[#7A7A7A]">
                {lang === 'ru' ? 'ТАМОЖЕННЫЙ РЕЖИМ И ИТОГ' : 'CUSTOMS REGIME & SETTLEMENT'}
              </span>
              <p className="mt-2 text-[#F2F2F2]">
                {receipt.quote.customsRegime === 'DDP'
                  ? t('ddpBadge')
                  : receipt.quote.customsRegime === 'EU_INCLUDED'
                    ? t('euBadge')
                    : t('dduBadge')}
              </p>
              <div className="mt-3 space-y-1.5 text-[#A8A8A8]">
                <div className="flex justify-between">
                  <span>{t('subtotal')}</span>
                  <span>{formatMoney(receipt.quote.subtotalEur, recCountry)}</span>
                </div>
                {receipt.quote.discountEur > 0 && (
                  <div className="flex justify-between text-[#DFDFDF]">
                    <span>{receipt.quote.promoApplied}</span>
                    <span>-{formatMoney(receipt.quote.discountEur, recCountry)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{t('estimatedShipping')}</span>
                  <span>
                    {receipt.quote.shippingEur === 0
                      ? t('free')
                      : formatMoney(receipt.quote.shippingEur, recCountry)}
                  </span>
                </div>
                {receipt.quote.customsRegime === 'DDP' && (
                  <div className="flex justify-between">
                    <span>{t('dutiesTaxes')}</span>
                    <span>
                      {formatMoney(receipt.quote.dutiesEur + receipt.quote.vatEur, recCountry)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#282828] pt-2 text-sm text-white">
                  <span>{t('totalLabel')}</span>
                  <span>{formatMoney(receipt.quote.totalEur, recCountry)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* HS Customs Manifest Table */}
          <div className="p-6">
            <div className="mb-3 flex items-center gap-2 font-tech-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
              <FileText className="h-3.5 w-3.5" />
              <span>{t('hsManifest')}</span>
            </div>
            <div className="space-y-3">
              {receipt.items.map((it, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border border-[#222222] bg-[#0D0D0D] p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={it.image}
                      alt={it.name[lang]}
                      className="h-14 w-11 object-cover border border-[#282828]"
                    />
                    <div>
                      <p className="font-editorial text-xs text-[#F2F2F2]">{it.name[lang]}</p>
                      <p className="mt-0.5 font-tech-mono text-[10px] text-[#888888]">
                        {it.sku} · SIZE {it.size} × {it.quantity} · HS {it.hsCode}
                      </p>
                    </div>
                  </div>
                  <span className="font-tech-mono text-xs text-[#F2F2F2]">
                    {formatMoney(it.unitPriceEur * it.quantity, recCountry)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                className="border border-[#F2F2F2] bg-[#F2F2F2] px-7 py-3.5 font-editorial text-[11px] font-semibold text-[#0B0B0B] transition-colors hover:bg-transparent hover:text-[#F2F2F2]"
              >
                {t('continueShopping')}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Empty Cart Guard
  if (cart.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#0B0B0B] px-4 text-center">
        <p className="font-tech-mono text-xs tracking-[0.2em] text-[#8C8C8C]">{t('cartEmpty')}</p>
        <button
          type="button"
          onClick={() => navigate({ page: 'catalog', filter: 'all' })}
          className="mt-6 border border-[#F2F2F2] bg-[#F2F2F2] px-7 py-3.5 font-editorial text-[11px] font-semibold text-[#0B0B0B] hover:bg-transparent hover:text-[#F2F2F2]"
        >
          {t('cartBrowse')}
        </button>
      </div>
    );
  }

  const inputClass =
    'w-full border border-[#2C2C2C] bg-[#0B0B0B] px-3.5 py-3 font-sans text-xs text-[#F2F2F2] placeholder:text-[#5C5C5C] focus:border-[#F2F2F2] focus:outline-none transition-colors';
  const labelClass = 'mb-1.5 block font-tech-mono text-[10px] tracking-[0.16em] text-[#9A9A9A]';

  return (
    <div className="min-h-screen bg-[#0B0B0B] pb-24 text-[#F2F2F2]">
      {/* Top Bar */}
      <div className="border-b border-[#282828] bg-[#121212] px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-atelier flex-wrap items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigate({ page: 'catalog', filter: 'all' })}
              className="inline-flex items-center gap-2 font-tech-mono text-[10px] tracking-[0.18em] text-[#8A8A8A] hover:text-[#F2F2F2]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t('checkoutBack')}</span>
            </button>
            <h1 className="mt-2 font-editorial text-2xl font-semibold text-[#F2F2F2]">
              {t('checkoutTitle')}
            </h1>
          </div>

          <div className="flex items-center gap-2 border border-[#2C2C2C] bg-[#0B0B0B] px-3.5 py-2 font-tech-mono text-[10px] tracking-[0.16em] text-[#CCCCCC]">
            <Lock className="h-3.5 w-3.5 text-[#8A8A8A]" />
            <span>
              {activeCountry.name[lang]} · {activeCountry.currency} ({activeCountry.customsRegime})
            </span>
          </div>
        </div>
      </div>

      {/* 3-Step Architectural Checkout Progress Bar */}
      <div className="border-b border-[#222222] bg-[#0E0E0E]">
        <div className="mx-auto grid max-w-atelier grid-cols-3 divide-x divide-[#222222] font-tech-mono text-[10px] tracking-[0.16em]">
          <div className="flex items-center justify-between px-4 py-2.5 sm:px-6">
            <span className={customer.email && customer.firstName ? 'text-[#F2F2F2]' : 'text-[#9A9A9A]'}>
              {t('stepDestination')}
            </span>
            {customer.email && customer.firstName && <Check className="h-3 w-3 text-[#F2F2F2]" />}
          </div>
          <div className="flex items-center justify-between px-4 py-2.5 sm:px-6">
            <span className={customer.city && customer.addressLine1 ? 'text-[#F2F2F2]' : 'text-[#787878]'}>
              {t('stepShipping')}
            </span>
            {customer.city && customer.addressLine1 && <Check className="h-3 w-3 text-[#F2F2F2]" />}
          </div>
          <div className="flex items-center justify-between px-4 py-2.5 sm:px-6">
            <span className="text-[#787878]">{t('stepCustomsPayment')}</span>
            <span className="hidden sm:inline text-[9px] text-[#E04444]">
              {activeCountry.customsRegime}
            </span>
          </div>
        </div>
      </div>

      {/* Two-Column Checkout Grid */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-atelier grid-cols-1 gap-8 px-4 pt-10 sm:px-8 lg:grid-cols-12"
      >
        {/* Left: Form Steps (7 cols) */}
        <div className="space-y-8 lg:col-span-7">
          {/* Step 01: Destination Country & Client Identity */}
          <section className="border border-[#282828] bg-[#121212] p-6 sm:p-8">
            <h2 className="border-b border-[#282828] pb-3.5 font-editorial text-xs font-semibold text-[#F2F2F2]">
              {t('stepDestination')}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>{t('country')} *</label>
                <div className="relative">
                  <select
                    value={customer.countryCode}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    className={`${inputClass} font-tech-mono text-xs`}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code} className="bg-[#111111]">
                        {c.name[lang]} — {c.currency} ({c.symbol.trim()}) [{c.customsRegime}]
                      </option>
                    ))}
                  </select>
                </div>
                {/* Dynamic Customs Regime Banner */}
                <div className="mt-2.5 flex items-start gap-2.5 border border-[#282828] bg-[#0D0D0D] p-3">
                  <Globe className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#9A9A9A]" />
                  <div className="text-[11px] leading-relaxed">
                    <span className="block font-tech-mono text-[10px] tracking-[0.16em] text-[#F2F2F2]">
                      {activeCountry.customsRegime === 'DDP'
                        ? t('ddpBadge')
                        : activeCountry.customsRegime === 'EU_INCLUDED'
                          ? t('euBadge')
                          : t('dduBadge')}
                    </span>
                    <p className="mt-1 font-sans text-[#9A9A9A]">
                      {activeCountry.customsNote[lang]}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className={labelClass}>{t('firstName')} *</label>
                <input
                  type="text"
                  required
                  value={customer.firstName}
                  onChange={(e) => setCustomer({ ...customer, firstName: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>{t('lastName')} *</label>
                <input
                  type="text"
                  required
                  value={customer.lastName}
                  onChange={(e) => setCustomer({ ...customer, lastName: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>{t('email')} *</label>
                <input
                  type="email"
                  required
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="client@domain.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>{t('phone')} *</label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder={`${activeCountry.phonePrefix} ...`}
                  className={`${inputClass} font-tech-mono`}
                />
              </div>
            </div>
          </section>

          {/* Step 02: Adaptive Address & Country-Specific Courier Selection */}
          <section className="border border-[#282828] bg-[#121212] p-6 sm:p-8">
            <h2 className="border-b border-[#282828] pb-3.5 font-editorial text-xs font-semibold text-[#F2F2F2]">
              {t('stepShipping')}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>{t('address1')} *</label>
                <input
                  type="text"
                  required
                  value={customer.addressLine1}
                  onChange={(e) => setCustomer({ ...customer, addressLine1: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>{t('address2')}</label>
                <input
                  type="text"
                  value={customer.addressLine2}
                  onChange={(e) => setCustomer({ ...customer, addressLine2: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>{t('city')} *</label>
                <input
                  type="text"
                  required
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>{activeCountry.regionLabel[lang]} *</label>
                <input
                  type="text"
                  required
                  value={customer.region}
                  onChange={(e) => setCustomer({ ...customer, region: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>{activeCountry.postalLabel[lang]} *</label>
                <input
                  type="text"
                  required
                  value={customer.postalCode}
                  onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                  placeholder={activeCountry.postalPlaceholder}
                  className={`${inputClass} font-tech-mono`}
                />
              </div>

              <div>
                <label className={labelClass}>{t('taxIdOptional')}</label>
                <input
                  type="text"
                  value={customer.taxId || ''}
                  onChange={(e) => setCustomer({ ...customer, taxId: e.target.value })}
                  className={`${inputClass} font-tech-mono`}
                />
              </div>
            </div>

            {/* Dynamic Courier Options for Selected Country */}
            <div className="mt-6 space-y-2.5">
              <span className={labelClass}>
                {lang === 'ru' ? 'СЛУЖБА ДОСТАВКИ' : 'DISPATCH CARRIER'}
              </span>
              {activeCountry.shippingOptions.map((opt) => {
                const selected = shippingOptionId === opt.id;
                const isFree =
                  opt.priceEur === 0 ||
                  (opt.freeOverEur && quote && quote.subtotalEur - quote.discountEur >= opt.freeOverEur);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setShippingOptionId(opt.id)}
                    className={`flex w-full items-center justify-between border p-4 text-left transition-colors ${
                      selected
                        ? 'border-[#F2F2F2] bg-[#181818]'
                        : 'border-[#282828] bg-[#0D0D0D] hover:border-[#4A4A4A]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-1 h-3 w-3 border ${
                          selected ? 'border-[#F2F2F2] bg-[#F2F2F2]' : 'border-[#555555]'
                        }`}
                      />
                      <div>
                        <p className="font-tech-mono text-[10px] tracking-[0.18em] text-[#9A9A9A]">
                          {opt.carrier}
                        </p>
                        <p className="mt-0.5 font-editorial text-xs text-[#F2F2F2]">
                          {opt.name[lang]}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 font-tech-mono text-[10px] text-[#7D7D7D]">
                          <Truck className="h-3 w-3" />
                          <span>{opt.transitDays[lang]}</span>
                        </p>
                      </div>
                    </div>

                    <span className="font-tech-mono text-xs text-[#F2F2F2]">
                      {isFree ? t('free') : formatMoney(opt.priceEur, activeCountry)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 03: Regional Payment Methods & Notes */}
          <section className="border border-[#282828] bg-[#121212] p-6 sm:p-8">
            <h2 className="border-b border-[#282828] pb-3.5 font-editorial text-xs font-semibold text-[#F2F2F2]">
              {t('stepCustomsPayment')}
            </h2>

            <div className="mt-5 space-y-2.5">
              {activeCountry.paymentMethods.map((pm) => {
                const active = paymentMethod === pm;
                return (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setPaymentMethod(pm)}
                    className={`flex w-full items-center justify-between border px-4 py-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#F2F2F2] bg-[#181818] text-white'
                        : 'border-[#282828] bg-[#0D0D0D] text-[#A2A2A2] hover:border-[#4A4A4A]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-3 w-3 border ${
                          active ? 'border-[#F2F2F2] bg-[#F2F2F2]' : 'border-[#555555]'
                        }`}
                      />
                      <span className="font-tech-mono text-[11px] tracking-[0.14em]">
                        {paymentLabel(pm)}
                      </span>
                    </div>
                    <Shield className="h-3.5 w-3.5 text-[#7A7A7A]" />
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <label className={labelClass}>{t('orderNotes')}</label>
              <textarea
                rows={2}
                value={customer.notes || ''}
                onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                className={inputClass}
              />
            </div>

            {errorMsg && (
              <div className="mt-4 border border-[#C92A2A] bg-[#1D0F0F] p-3 font-tech-mono text-[11px] tracking-[0.12em] text-[#F2F2F2]">
                {errorMsg}
              </div>
            )}
          </section>
        </div>

        {/* Right: Sticky Commercial Order Summary & HS Duties Ledger (5 cols) */}
        <aside className="lg:col-span-5">
          <div className="border border-[#282828] bg-[#121212] p-6 sm:p-8 lg:sticky lg:top-[128px]">
            <h2 className="border-b border-[#282828] pb-3.5 font-editorial text-xs font-semibold text-[#F2F2F2]">
              {lang === 'ru' ? 'СВОДКА ОТПРАВЛЕНИЯ' : 'DISPATCH SUMMARY'}
            </h2>

            {/* Line Items */}
            <div className="mt-4 max-h-[300px] space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => {
                const prod = getProductById(item.productId);
                if (!prod) return null;
                return (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-3 border-b border-[#202020] pb-3"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name[lang]}
                      className="h-20 w-16 object-cover border border-[#282828]"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="font-editorial text-[11px] text-[#F2F2F2]">
                          {prod.name[lang]}
                        </p>
                        <p className="mt-0.5 font-tech-mono text-[10px] text-[#888888]">
                          SIZE {item.size} × {item.quantity} · HS {prod.hsCode}
                        </p>
                      </div>
                      <p className="font-tech-mono text-xs text-[#DFDFDF]">
                        {formatMoney(prod.priceEur * item.quantity, activeCountry)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Archive Promo Code */}
            <div className="mt-5 flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value);
                  setPromoFeedback('none');
                }}
                placeholder={t('promoPlaceholder')}
                className="flex-1 border border-[#2C2C2C] bg-[#0B0B0B] px-3 py-2.5 font-tech-mono text-[10px] tracking-[0.14em] text-[#F2F2F2] placeholder:text-[#5C5C5C] focus:border-[#F2F2F2] focus:outline-none uppercase"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="border border-[#3A3A3A] bg-[#1A1A1A] px-4 py-2.5 font-tech-mono text-[10px] tracking-[0.16em] text-[#F2F2F2] hover:border-[#F2F2F2]"
              >
                {t('applyPromo')}
              </button>
            </div>
            {promoFeedback === 'ok' && (
              <p className="mt-2 font-tech-mono text-[10px] tracking-[0.14em] text-[#DFDFDF]">
                {t('promoApplied')}
              </p>
            )}
            {promoFeedback === 'invalid' && (
              <p className="mt-2 font-tech-mono text-[10px] tracking-[0.14em] text-[#C92A2A]">
                {t('promoInvalid')}
              </p>
            )}

            {/* Financial & Customs Breakdown */}
            <div className="mt-6 space-y-2.5 border-t border-[#282828] pt-5 font-tech-mono text-[11px]">
              <div className="flex justify-between text-[#B8B8B8]">
                <span>{t('subtotal')}</span>
                <span>{formatMoney(quote?.subtotalEur ?? 0, activeCountry)}</span>
              </div>

              {quote && quote.discountEur > 0 && (
                <div className="flex justify-between text-[#F2F2F2]">
                  <span>CODE {quote.promoApplied}</span>
                  <span>-{formatMoney(quote.discountEur, activeCountry)}</span>
                </div>
              )}

              <div className="flex justify-between text-[#B8B8B8]">
                <span>{t('estimatedShipping')}</span>
                <span>
                  {quote?.shippingEur === 0
                    ? t('free')
                    : formatMoney(quote?.shippingEur ?? selectedShippingOption.priceEur, activeCountry)}
                </span>
              </div>

              <div className="flex justify-between text-[#B8B8B8]">
                <span>{t('dutiesTaxes')}</span>
                <span>
                  {activeCountry.customsRegime === 'EU_INCLUDED'
                    ? t('included')
                    : activeCountry.customsRegime === 'DDP'
                      ? formatMoney((quote?.dutiesEur ?? 0) + (quote?.vatEur ?? 0), activeCountry)
                      : quote && quote.dutiesEur > 0
                        ? `~${formatMoney(quote.dutiesEur, activeCountry)} (${t('dueOnImport')})`
                        : t('free')}
                </span>
              </div>

              <div className="flex items-baseline justify-between border-t border-[#343434] pt-4 text-sm text-white">
                <span className="font-editorial text-xs">{t('totalLabel')}</span>
                <span className="text-lg font-semibold">
                  {formatMoney(quote?.totalEur ?? 0, activeCountry)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full border border-[#F2F2F2] bg-[#F2F2F2] py-4 font-editorial text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-transparent hover:text-[#F2F2F2] disabled:opacity-50"
            >
              {submitting ? t('processingOrder') : t('placeOrder')}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
};
