import {
  CupSizeId,
  DrinkCategory,
  IceLevelId,
  MILK_OPTIONS,
  MilkOption,
  SIZE_OPTIONS,
  SweetnessLevelId,
  TOPPING_OPTIONS,
} from '../data/beverages';

export interface DrinkCustomization {
  size: CupSizeId;
  milkId: string;
  ice: IceLevelId;
  sweetness: SweetnessLevelId;
  toppingIds: string[];
}

export interface CartItem {
  uid: string;
  beverageId: string;
  beverageName: string;
  heroUniverseId: string;
  category: DrinkCategory;
  basePrice: number;
  customization: DrinkCustomization;
  quantity: number;
  unitPrice: number;
  accentHex: string;
}

export function wrapIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

export function formatProgressIndicator(index: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const safeIndex = wrapIndex(index, 0, safeTotal);
  const currentStr = String(safeIndex + 1).padStart(2, '0');
  const totalStr = String(safeTotal).padStart(2, '0');
  return `${currentStr} / ${totalStr}`;
}

export function getMilkOptionsForCategory(category: DrinkCategory): MilkOption[] {
  return MILK_OPTIONS.filter((m) => m.categories.includes(category));
}

export function getDefaultCustomization(
  category: DrinkCategory,
  preferredSize: CupSizeId = 'regular'
): DrinkCustomization {
  const availableMilks = getMilkOptionsForCategory(category);
  const defaultMilk = availableMilks[0]?.id ?? 'oat-barista';
  return {
    size: preferredSize,
    milkId: defaultMilk,
    ice: 'regular',
    sweetness: '50',
    toppingIds: [],
  };
}

export function calculateItemUnitPrice(
  basePrice: number,
  customization: DrinkCustomization
): number {
  const sizeDelta =
    SIZE_OPTIONS.find((s) => s.id === customization.size)?.priceDelta ?? 0;
  const milkDelta =
    MILK_OPTIONS.find((m) => m.id === customization.milkId)?.priceDelta ?? 0;
  const toppingsDelta = customization.toppingIds.reduce((sum, id) => {
    const topping = TOPPING_OPTIONS.find((t) => t.id === id);
    return sum + (topping?.priceDelta ?? 0);
  }, 0);

  const raw = basePrice + sizeDelta + milkDelta + toppingsDelta;
  return Math.max(0.5, Math.round(raw * 100) / 100);
}

export function calculateCartSubtotal(items: CartItem[]): number {
  const raw = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return Math.round(raw * 100) / 100;
}

export function calculateCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function buildCustomizationKey(
  beverageId: string,
  c: DrinkCustomization
): string {
  const sortedToppings = [...c.toppingIds].sort().join(',');
  return `${beverageId}__${c.size}__${c.milkId}__${c.ice}__${c.sweetness}__${sortedToppings}`;
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
