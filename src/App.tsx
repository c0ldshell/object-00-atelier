import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Overlays } from './components/Overlays';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { LookbookPage } from './pages/LookbookPage';
import { LabPage } from './pages/LabPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ATELIER_EASE } from './components/MotionPrimitives';

const AppShell: React.FC = () => {
  const { route, toast } = useStore();

  const routeKey =
    route.page === 'product'
      ? `product-${route.slug}`
      : route.page === 'catalog'
        ? `catalog-${route.filter || 'all'}`
        : route.page;

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0B] text-[#F2F2F2]">
      <Header />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: ATELIER_EASE }}
          >
            {route.page === 'home' && <HomePage />}
            {route.page === 'catalog' && <CatalogPage initialFilter={route.filter} />}
            {route.page === 'product' && <ProductDetailPage slug={route.slug} />}
            {route.page === 'lookbook' && <LookbookPage />}
            {route.page === 'lab' && <LabPage />}
            {route.page === 'checkout' && <CheckoutPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <CartDrawer />
      <Overlays />

      {/* Minimal Brutalist Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.3, ease: ATELIER_EASE }}
            className="fixed bottom-6 right-6 z-50 border border-[#3E3E3E] bg-[#0B0B0B]/95 px-5 py-3 font-tech-mono text-[10px] tracking-[0.18em] text-[#F2F2F2] backdrop-blur-sm"
          >
            <span className="mr-2 inline-block h-1.5 w-1.5 bg-[#C92A2A] align-middle" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}

export default App;
