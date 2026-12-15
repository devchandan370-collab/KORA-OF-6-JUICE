import { useEffect, useState } from 'react';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import {
  DrinkCategory,
  FLAVOUR_UNIVERSES,
  MENU_BEVERAGES,
  MenuBeverage,
} from '../data/beverages';
import { formatCurrency } from '../utils/pricing';
import { getAlphaCutoutUrl } from '../utils/alphaCutout';

interface MenuSectionProps {
  onSelectHeroUniverse: (universeId: string) => void;
  onCustomizeBeverage: (beverage: MenuBeverage) => void;
}

const CATEGORIES: ('All' | DrinkCategory)[] = [
  'All',
  'Coffee',
  'Matcha',
  'Frappés',
  'Fruit Refreshers',
];

export function MenuSection({
  onSelectHeroUniverse,
  onCustomizeBeverage,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | DrinkCategory>('All');
  const [cutouts, setCutouts] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      FLAVOUR_UNIVERSES.map(async (u) => {
        const url = await getAlphaCutoutUrl(u.cupImagePath);
        return [u.id, url] as const;
      })
    ).then((entries) => {
      if (!cancelled) {
        setCutouts(Object.fromEntries(entries));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredBeverages =
    activeCategory === 'All'
      ? MENU_BEVERAGES
      : MENU_BEVERAGES.filter((b) => b.category === activeCategory);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#FAF8F3] text-stone-900 py-20 sm:py-28 px-5 sm:px-8 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
              Beverage Collection
            </p>
            <h2
              id="menu-heading"
              className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-950 text-balance"
            >
              Crafted cold, layered to order.
            </h2>
            <p className="mt-3 text-base text-stone-600 leading-relaxed">
              Every drink can be customized by cup size, milk pairing, ice, sweetness,
              and toppings—or opened directly in its hero flavour universe.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-stone-200/70 rounded-xl self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-stone-950 text-white shadow-sm'
                      : 'text-stone-700 hover:text-stone-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div
          data-testid="menu-grid"
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {filteredBeverages.map((drink) => {
            const universe =
              FLAVOUR_UNIVERSES.find((u) => u.id === drink.heroUniverseId) ??
              FLAVOUR_UNIVERSES[0];
            const cupSrc = cutouts[universe.id] ?? universe.cupImagePath;

            return (
              <article
                key={drink.id}
                data-testid={`menu-card-${drink.id}`}
                className="group flex flex-col justify-between bg-white rounded-2xl border border-stone-200/90 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                {/* Visual Top */}
                <div>
                  <div
                    style={{
                      background: `radial-gradient(circle at 50% 45%, ${drink.tintHex} 0%, ${drink.tintHex}88 100%)`,
                    }}
                    className="relative h-64 w-full flex items-center justify-center p-6 overflow-hidden"
                  >
                    <img
                      src={cupSrc}
                      alt={drink.name}
                      referrerPolicy="no-referrer"
                      className="h-52 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      style={{
                        filter: 'drop-shadow(0 16px 20px rgba(0, 0, 0, 0.18))',
                      }}
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 pb-4">
                    {/* Clean unboxed metadata */}
                    <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
                      <span className="uppercase tracking-wider">{drink.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{drink.caffeine}</span>
                      {drink.isSignature && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-stone-800 font-semibold">Signature</span>
                        </>
                      )}
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-stone-950">
                        {drink.name}
                      </h3>
                      <span className="font-mono text-base font-semibold tabular-nums text-stone-900 shrink-0">
                        {formatCurrency(drink.basePrice)}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                      {drink.shortNote}
                    </p>

                    <p className="mt-3 text-xs text-stone-500">{drink.ingredients}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-6 pb-6 pt-3 flex items-center gap-2.5 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => onCustomizeBeverage(drink)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-950 text-white text-sm font-semibold hover:bg-stone-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                    <span>Customize</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectHeroUniverse(drink.heroUniverseId)}
                    aria-label={`Preview ${drink.name} theme in hero`}
                    className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-stone-800 text-sm font-medium hover:bg-stone-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Hero</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
