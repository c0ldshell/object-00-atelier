import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  CountryConfig,
  Language,
  OrderReceipt,
  RouteState,
} from '../types';
import { getCountryByCode } from '../data/countries';
import { getProductById, PRODUCTS } from '../data/products';
import { UI_COPY } from '../data/i18n';

export type OverlayType = null | 'menu' | 'search' | 'cart' | 'country' | 'track';

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  country: CountryConfig;
  setCountryCode: (code: string) => void;
  cart: CartItem[];
  addToCart: (productId: string, size: string, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQty: (productId: string, size: string, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotalEur: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  route: RouteState;
  navigate: (next: RouteState) => void;
  overlay: OverlayType;
  setOverlay: (o: OverlayType) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  recentOrders: OrderReceipt[];
  saveOrderLocally: (order: OrderReceipt) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseHashToRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === '') return { page: 'home' };
  const [segment, ...rest] = raw.split('/');
  const param = rest.join('/');
  if (segment === 'catalog') return { page: 'catalog', filter: param || 'all' };
  if (segment === 'product' && param) return { page: 'product', slug: param };
  if (segment === 'lookbook') return { page: 'lookbook' };
  if (segment === 'lab') return { page: 'lab' };
  if (segment === 'checkout') return { page: 'checkout' };
  return { page: 'home' };
}

function routeToHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'catalog':
      return route.filter && route.filter !== 'all' ? `#/catalog/${route.filter}` : '#/catalog';
    case 'product':
      return `#/product/${route.slug}`;
    case 'lookbook':
      return '#/lookbook';
    case 'lab':
      return '#/lab';
    case 'checkout':
      return '#/checkout';
  }
}

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, val: string): void {
  try {
    window.localStorage.setItem(key, val);
  } catch {
    // Ignore storage quota / sandbox restrictions
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = safeGet('obj00_lang');
    return saved === 'en' ? 'en' : 'ru';
  });

  const [countryCode, setCountryCodeState] = useState<string>(() => {
    return safeGet('obj00_country') || 'RU';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = safeGet('obj00_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = safeGet('obj00_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [recentOrders, setRecentOrders] = useState<OrderReceipt[]>(() => {
    try {
      const saved = safeGet('obj00_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [route, setRoute] = useState<RouteState>(() => parseHashToRoute());
  const [overlay, setOverlay] = useState<OverlayType>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    safeSet('obj00_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    safeSet('obj00_country', countryCode);
  }, [countryCode]);

  useEffect(() => {
    safeSet('obj00_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    safeSet('obj00_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    safeSet('obj00_orders', JSON.stringify(recentOrders));
  }, [recentOrders]);

  // Lock body scroll when an overlay is open
  useEffect(() => {
    document.body.style.overflow = overlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [overlay]);

  const country = useMemo(() => getCountryByCode(countryCode), [countryCode]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const t = (key: string): string => UI_COPY[lang][key] || UI_COPY.en[key] || key;

  const setLang = (next: Language) => setLangState(next);
  const setCountryCode = (code: string) => setCountryCodeState(code);

  const navigate = (next: RouteState) => {
    setOverlay(null);
    setRoute(next);
    const nextHash = routeToHash(next);
    try {
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
    } catch {
      // Ignore hash restrictions in sandboxed environments
    }
    window.scrollTo(0, 0);
  };

  const addToCart = (productId: string, size: string, openDrawer = true) => {
    const prod = getProductById(productId);
    if (!prod) return;
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.size === size);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: Math.min(10, updated[idx].quantity + 1) };
        return updated;
      }
      return [...prev, { productId, size, quantity: 1 }];
    });
    if (openDrawer) {
      setOverlay('cart');
    } else {
      showToast(`${prod.name[lang]} [${size}] — ${t('addedToBag')}`);
    }
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.size === size)));
  };

  const updateCartQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (prod) {
        showToast(
          exists
            ? `${prod.sku} — ${lang === 'ru' ? 'УДАЛЕНО ИЗ ИЗБРАННОГО' : 'REMOVED FROM ARCHIVE'}`
            : `${prod.sku} — ${t('savedInArchive')}`
        );
      }
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const saveOrderLocally = (order: OrderReceipt) => {
    setRecentOrders((prev) => [order, ...prev.filter((o) => o.orderNumber !== order.orderNumber)].slice(0, 15));
  };

  const cartCount = useMemo(() => cart.reduce((acc, i) => acc + i.quantity, 0), [cart]);

  const cartSubtotalEur = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const p = getProductById(item.productId);
        return sum + (p ? p.priceEur * item.quantity : 0);
      }, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        lang,
        setLang,
        t,
        country,
        setCountryCode,
        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        cartCount,
        cartSubtotalEur,
        wishlist,
        toggleWishlist,
        route,
        navigate,
        overlay,
        setOverlay,
        toast,
        showToast,
        recentOrders,
        saveOrderLocally,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
