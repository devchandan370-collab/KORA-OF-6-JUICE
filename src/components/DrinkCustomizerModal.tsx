import { useEffect, useState } from 'react';
import { Minus, Plus, X, Check } from 'lucide-react';
import {
  CupSizeId,
  FLAVOUR_UNIVERSES,
  ICE_OPTIONS,
  MenuBeverage,
  SIZE_OPTIONS,
  SWEETNESS_OPTIONS,
  TOPPING_OPTIONS,
} from '../data/beverages';
import {
  calculateItemUnitPrice,
  DrinkCustomization,
  formatCurrency,
  getDefaultCustomization,
  getMilkOptionsForCategory,
} from '../utils/pricing';
import { getAlphaCutoutUrl } from '../utils/alphaCutout';

interface DrinkCustomizerModalProps {
  beverage: MenuBeverage | null;
  initialSize?: CupSizeId;
  onClose: () => void;
  onAddToBag: (
    beverage: MenuBeverage,
    customization: DrinkCustomization,
    quantity: number
  ) => void;
}

export function DrinkCustomizerModal({
  beverage,
  initialSize = 'regular',
  onClose,
  onAddToBag,
}: DrinkCustomizerModalProps) {
  const [customization, setCustomization] = useState<DrinkCustomization>(() =>
    getDefaultCustomization(beverage?.category ?? 'Matcha', initialSize)
  );
  const [quantity, setQuantity] = useState(1);
  const [cupSrc, setCupSrc] = useState<string>('');

  useEffect(() => {
    if (!beverage) return;
    setCustomization(getDefaultCustomization(beverage.category, initialSize));
    setQuantity(1);
    const universe =
      FLAVOUR_UNIVERSES.find((u) => u.id === beverage.heroUniverseId) ??
      FLAVOUR_UNIVERSES[0];
    setCupSrc(universe.cupImagePath);
    getAlphaCutoutUrl(universe.cupImagePath).then(setCupSrc);
  }, [beverage, initialSize]);

  useEffect(() => {
    if (!beverage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [beverage, onClose]);

  if (!beverage) return null;

  const milkOptions = getMilkOptionsForCategory(beverage.category);
  const unitPrice = calculateItemUnitPrice(beverage.basePrice, customization);
  const totalPrice = Math.round(unitPrice * quantity * 100) / 100;

  const toggleTopping = (toppingId: string) => {
    setCustomization((prev) => {
      const exists = prev.toppingIds.includes(toppingId);
      return {
        ...prev,
        toppingIds: exists
          ? prev.toppingIds.filter((id) => id !== toppingId)
          : [...prev.toppingIds, toppingId],
      };
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="customizer-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#FAF8F3] text-stone-950 rounded-3xl shadow-2xl overflow-hidden border border-stone-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-stone-200 bg-white">
          <div className="flex items-center gap-4 min-w-0">
            <div
              style={{ backgroundColor: beverage.tintHex }}
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden"
            >
              {cupSrc && (
                <img
                  src={cupSrc}
                  alt={beverage.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-contain"
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">
                {beverage.category}
              </p>
              <h2
                id="customizer-title"
                className="font-display text-xl font-extrabold truncate"
              >
                {beverage.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close customization dialog"
            className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto drawer-scroll p-6 space-y-6">
          {/* 1. Cup Size */}
          <fieldset>
            <legend className="text-sm font-bold text-stone-900 mb-2.5">
              Cup Size
            </legend>
            <div className="grid grid-cols-3 gap-2.5">
              {SIZE_OPTIONS.map((size) => {
                const selected = customization.size === size.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() =>
                      setCustomization((prev) => ({ ...prev, size: size.id }))
                    }
                    aria-pressed={selected}
                    className={`flex flex-col items-start p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-stone-950 text-white border-stone-950'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <span className="text-sm font-semibold">{size.label}</span>
                    <span
                      className={`text-xs mt-0.5 tabular-nums ${
                        selected ? 'text-stone-300' : 'text-stone-500'
                      }`}
                    >
                      {size.volumeOz} oz{' '}
                      {size.priceDelta === 0
                        ? '· Base'
                        : size.priceDelta > 0
                          ? `· +${formatCurrency(size.priceDelta)}`
                          : `· -${formatCurrency(Math.abs(size.priceDelta))}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Milk / Base Pairing */}
          <fieldset>
            <legend className="text-sm font-bold text-stone-900 mb-2.5">
              {beverage.category === 'Fruit Refreshers'
                ? 'Base Infusion'
                : 'Milk Selection'}
            </legend>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {milkOptions.map((milk) => {
                const selected = customization.milkId === milk.id;
                return (
                  <button
                    key={milk.id}
                    type="button"
                    onClick={() =>
                      setCustomization((prev) => ({ ...prev, milkId: milk.id }))
                    }
                    aria-pressed={selected}
                    className={`flex flex-col items-start p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-stone-950 text-white border-stone-950'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <span className="text-sm font-semibold leading-snug">
                      {milk.label}
                    </span>
                    <span
                      className={`text-xs mt-0.5 tabular-nums ${
                        selected ? 'text-stone-300' : 'text-stone-500'
                      }`}
                    >
                      {milk.priceDelta === 0
                        ? 'Included'
                        : `+${formatCurrency(milk.priceDelta)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Ice Level & 4. Sweetness */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <fieldset>
              <legend className="text-sm font-bold text-stone-900 mb-2.5">
                Ice Level
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {ICE_OPTIONS.map((opt) => {
                  const selected = customization.ice === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setCustomization((prev) => ({ ...prev, ice: opt.id }))
                      }
                      aria-pressed={selected}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-stone-950 text-white border-stone-950'
                          : 'bg-white text-stone-800 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-bold text-stone-900 mb-2.5">
                Sweetness
              </legend>
              <div className="flex flex-wrap gap-2">
                {SWEETNESS_OPTIONS.map((opt) => {
                  const selected = customization.sweetness === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setCustomization((prev) => ({
                          ...prev,
                          sweetness: opt.id,
                        }))
                      }
                      aria-pressed={selected}
                      className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-stone-950 text-white border-stone-950'
                          : 'bg-white text-stone-800 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* 5. Toppings */}
          <fieldset>
            <legend className="text-sm font-bold text-stone-900 mb-2.5">
              Toppings & Finishes
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TOPPING_OPTIONS.map((topping) => {
                const selected = customization.toppingIds.includes(topping.id);
                return (
                  <button
                    key={topping.id}
                    type="button"
                    onClick={() => toggleTopping(topping.id)}
                    aria-pressed={selected}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      selected
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-800 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-medium">
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          selected
                            ? 'bg-white text-stone-950 border-white'
                            : 'border-stone-300'
                        }`}
                      >
                        {selected && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                      <span>{topping.label}</span>
                    </span>
                    <span
                      className={`text-xs font-mono tabular-nums ${
                        selected ? 'text-stone-300' : 'text-stone-500'
                      }`}
                    >
                      +{formatCurrency(topping.priceDelta)}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Sticky Footer: Quantity + Dynamic Pricing + Add CTA */}
        <div className="px-6 py-4 bg-white border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span
              data-testid="customizer-qty"
              className="w-8 text-center font-mono text-base font-bold tabular-nums"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(12, q + 1))}
              aria-label="Increase quantity"
              className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            data-testid="customizer-add-btn"
            onClick={() => {
              onAddToBag(beverage, customization, quantity);
              onClose();
            }}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-stone-950 text-white text-sm font-bold hover:bg-stone-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Add to Bag</span>
            <span className="font-mono tabular-nums" data-testid="customizer-total">
              {formatCurrency(totalPrice)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
