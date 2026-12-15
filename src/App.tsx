/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CupSizeId,
  FLAVOUR_UNIVERSES,
  FlavourUniverse,
  MENU_BEVERAGES,
  MenuBeverage,
} from './data/beverages';
import {
  buildCustomizationKey,
  calculateCartItemCount,
  calculateItemUnitPrice,
  CartItem,
  DrinkCustomization,
  getDefaultCustomization,
} from './utils/pricing';
import { LogoReveal } from './components/LogoReveal';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { MenuSection } from './components/MenuSection';
import { DrinkCustomizerModal } from './components/DrinkCustomizerModal';
import { CartDrawer } from './components/CartDrawer';
import { EditorialSections } from './components/EditorialSections';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'kori_demo_bag_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') !== '1';
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState<1 | -1>(1);
  const [selectedSize, setSelectedSize] = useState<CupSizeId>('regular');

  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);

  const [customizerTarget, setCustomizerTarget] = useState<{
    beverage: MenuBeverage;
    initialSize: CupSizeId;
  } | null>(null);

  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist cart in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  // Lenis smooth vertical scrolling + ScrollTrigger sync
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Track scroll position for top navbar contrast switch
  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(420, window.innerHeight * 0.82);
      setIsScrolledPastHero(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-dismiss feedback toast
  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const activeUniverse = FLAVOUR_UNIVERSES[activeIndex];
  const cartCount = calculateCartItemCount(cartItems);

  const handleSelectUniverse = (index: number, direction?: 1 | -1) => {
    setTransitionDirection(direction ?? (index > activeIndex ? 1 : -1));
    setActiveIndex(index);
  };

  const handleJumpToHeroUniverse = (universeId: string) => {
    const idx = FLAVOUR_UNIVERSES.findIndex((u) => u.id === universeId);
    if (idx !== -1 && idx !== activeIndex) {
      setTransitionDirection(idx > activeIndex ? 1 : -1);
      setActiveIndex(idx);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (
    beverage: MenuBeverage,
    customization: DrinkCustomization,
    quantity: number
  ) => {
    const uid = buildCustomizationKey(beverage.id, customization);
    const unitPrice = calculateItemUnitPrice(beverage.basePrice, customization);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.uid === uid);
      if (existing) {
        return prev.map((item) =>
          item.uid === uid
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          uid,
          beverageId: beverage.id,
          beverageName: beverage.name,
          heroUniverseId: beverage.heroUniverseId,
          category: beverage.category,
          basePrice: beverage.basePrice,
          customization,
          quantity,
          unitPrice,
          accentHex: beverage.accentHex,
        },
      ];
    });

    setToastMessage(`Added ${quantity} × ${beverage.name} to bag`);
  };

  const handleOpenCustomizerFromHero = (
    universe: FlavourUniverse,
    size: CupSizeId
  ) => {
    const beverage =
      MENU_BEVERAGES.find((b) => b.id === universe.id) ?? MENU_BEVERAGES[0];
    setCustomizerTarget({ beverage, initialSize: size });
  };

  const handleQuickAddFromHero = (universe: FlavourUniverse, size: CupSizeId) => {
    const beverage =
      MENU_BEVERAGES.find((b) => b.id === universe.id) ?? MENU_BEVERAGES[0];
    const customization = getDefaultCustomization(beverage.category, size);
    handleAddToBag(beverage, customization, 1);
  };

  const handleUpdateQuantity = (uid: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.uid === uid
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (uid: string) => {
    setCartItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {showIntro && <LogoReveal onComplete={() => setShowIntro(false)} />}

      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        activePalette={activeUniverse.palette}
        isScrolledPastHero={isScrolledPastHero}
      />

      <main className="flex-1">
        <HeroStage
          activeIndex={activeIndex}
          transitionDirection={transitionDirection}
          onSelectUniverse={handleSelectUniverse}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          onOpenCustomizer={handleOpenCustomizerFromHero}
          onQuickAdd={handleQuickAddFromHero}
        />

        <MenuSection
          onSelectHeroUniverse={handleJumpToHeroUniverse}
          onCustomizeBeverage={(beverage) =>
            setCustomizerTarget({ beverage, initialSize: selectedSize })
          }
        />

        <EditorialSections onSelectHeroUniverse={handleJumpToHeroUniverse} />
      </main>

      <DrinkCustomizerModal
        beverage={customizerTarget?.beverage ?? null}
        initialSize={customizerTarget?.initialSize ?? 'regular'}
        onClose={() => setCustomizerTarget(null)}
        onAddToBag={handleAddToBag}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Live Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 rounded-full bg-stone-950 text-white shadow-xl border border-stone-800 text-sm font-medium"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-xs font-bold underline underline-offset-2 text-[#E3EBCB] cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
