import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { FlavourPalette } from '../data/beverages';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  activePalette: FlavourPalette;
  isScrolledPastHero: boolean;
}

export function Navbar({
  cartCount,
  onOpenCart,
  activePalette,
  isScrolledPastHero,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const useDarkInk = isScrolledPastHero || activePalette.isLightStage;

  const headerClasses = isScrolledPastHero
    ? 'bg-[#FAF8F3]/95 backdrop-blur-md border-b border-stone-200 text-stone-900'
    : useDarkInk
      ? 'bg-transparent text-[#241102]'
      : 'bg-transparent text-[#FAF8F3]';

  const ctaClasses = isScrolledPastHero
    ? 'bg-stone-900 text-[#FAF8F3] hover:bg-stone-800'
    : useDarkInk
      ? 'bg-[#241102] text-[#FFF0AF] hover:bg-[#3A1E05]'
      : 'bg-white/15 backdrop-blur-md text-white border border-white/25 hover:bg-white/25';

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${headerClasses}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          className="font-display text-xl font-extrabold tracking-tight whitespace-nowrap shrink-0"
        >
          KŌRĪ
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Universes
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('menu');
            }}
            className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Menu
          </a>
          <a
            href="#craft"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('craft');
            }}
            className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Craft
          </a>
          <a
            href="#story"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('story');
            }}
            className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Story
          </a>
        </nav>

        {/* Zone 3: 1 primary action (Bag button) + mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${ctaClasses}`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Bag</span>
            <span className="tabular-nums font-mono text-xs" data-testid="bag-count">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-current/20 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden px-6 py-4 bg-[#FAF8F3] text-stone-900 border-b border-stone-200 flex flex-col gap-3 text-base font-medium"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="py-2"
          >
            Universes
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('menu');
            }}
            className="py-2"
          >
            Menu
          </a>
          <a
            href="#craft"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('craft');
            }}
            className="py-2"
          >
            Craft
          </a>
          <a
            href="#story"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('story');
            }}
            className="py-2"
          >
            Story
          </a>
        </nav>
      )}
    </header>
  );
}
