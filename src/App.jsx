import { useState, useCallback, useEffect } from 'react';
import { CheckCircle2, Info, ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import MenuSection from './components/MenuSection.jsx';
import OriginsSection from './components/OriginsSection.jsx';
import BrewGuideSection from './components/BrewGuideSection.jsx';
import StorySection from './components/StorySection.jsx';
import TestimonialsAndVisit from './components/TestimonialsAndVisit.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import DevOpsModal from './components/DevOpsModal.jsx';
import { calculateCartTotals } from './utils/coffeeMath.js';

const CART_STORAGE_KEY = 'cbb_cart_v1';

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [devOpsOpen, setDevOpsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [cart]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    window.setTimeout(() => {
      setToast((curr) => (curr && curr.message === message ? null : curr));
    }, 3000);
  }, []);

  const handleAddToCart = useCallback(
    (product, chosenSize) => {
      const sizeLabel = chosenSize?.label || product.sizes[0].label;
      const unitPrice = Number((product.price + (chosenSize?.delta || 0)).toFixed(2));
      const key = `${product.id}__${sizeLabel}`;

      setCart((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            name: product.name,
            image: product.image,
            sizeLabel,
            unitPrice,
            quantity: 1,
          },
        ];
      });
      showToast(`Added ${product.name} (${sizeLabel}) to your bag`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((entry) => (entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry))
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const handleClearCart = useCallback(() => setCart([]), []);

  const { itemCount } = calculateCartTotals(cart);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#2B1810]">
      <Navbar
        cartCount={itemCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenDevOps={() => setDevOpsOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onExploreMenu={() => scrollToSection('menu')}
          onOpenBrewGuide={() => scrollToSection('brew-guide')}
        />
        <MenuSection onAddToCart={handleAddToCart} />
        <OriginsSection />
        <BrewGuideSection />
        <StorySection />
        <TestimonialsAndVisit onNotify={showToast} />
      </main>

      <Footer onOpenDevOps={() => setDevOpsOpen(true)} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <DevOpsModal isOpen={devOpsOpen} onClose={() => setDevOpsOpen(false)} />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full bg-[#2B1810] text-[#F9E79F] border border-[#F9E79F]/40 shadow-xl flex items-center justify-center hover:bg-[#F9E79F] hover:text-[#2B1810] transition-all cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#2B1810] text-[#FFF9DB] shadow-2xl border border-[#F9E79F]/40 text-sm font-medium animate-modal-in"
        >
          {toast.type === 'warning' ? (
            <Info className="w-4 h-4 text-[#F2D06B] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#F9E79F] shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
