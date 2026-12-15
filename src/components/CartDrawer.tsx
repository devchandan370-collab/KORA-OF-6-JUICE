import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  ICE_OPTIONS,
  MILK_OPTIONS,
  SIZE_OPTIONS,
  TOPPING_OPTIONS,
} from '../data/beverages';
import {
  calculateCartSubtotal,
  CartItem,
  formatCurrency,
} from '../utils/pricing';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (uid: string, delta: number) => void;
  onRemoveItem: (uid: string) => void;
  onClearCart: () => void;
}

interface DemoReceipt {
  orderCode: string;
  customerName: string;
  pickupWindow: string;
  subtotal: number;
  itemCount: number;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [pickupWindow, setPickupWindow] = useState('ASAP (~10 min)');
  const [orderNote, setOrderNote] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = calculateCartSubtotal(items);
  const totalCount = items.reduce((s, i) => s + i.quantity, 0);

  const describeCustomization = (item: CartItem) => {
    const sizeLabel =
      SIZE_OPTIONS.find((s) => s.id === item.customization.size)?.label ??
      item.customization.size;
    const milkLabel =
      MILK_OPTIONS.find((m) => m.id === item.customization.milkId)?.label ??
      item.customization.milkId;
    const iceLabel =
      ICE_OPTIONS.find((i) => i.id === item.customization.ice)?.label ??
      item.customization.ice;
    const toppingLabels = item.customization.toppingIds
      .map((id) => TOPPING_OPTIONS.find((t) => t.id === id)?.label)
      .filter(Boolean);

    const parts = [
      sizeLabel,
      milkLabel,
      iceLabel,
      `${item.customization.sweetness}% sweet`,
    ];
    if (toppingLabels.length > 0) {
      parts.push(toppingLabels.join(', '));
    }
    return parts.join(' · ');
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = customerName.trim();
    if (!trimmed) {
      setFormError('Please enter a name for the demonstration pickup ticket.');
      return;
    }
    if (items.length === 0) {
      setFormError('Your bag is empty.');
      return;
    }
    setFormError('');
    const randomNum = 1000 + Math.floor(Math.random() * 8999);
    setReceipt({
      orderCode: `KR-${randomNum}`,
      customerName: trimmed,
      pickupWindow,
      subtotal,
      itemCount: totalCount,
    });
    onClearCart();
    setCustomerName('');
    setOrderNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#FAF8F3] text-stone-950 shadow-2xl flex flex-col border-l border-stone-200"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold">Your Bag</h2>
            <span className="font-mono text-xs text-stone-500 tabular-nums">
              ({totalCount})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto drawer-scroll p-6 space-y-6">
          {receipt ? (
            <div
              data-testid="demo-receipt"
              className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4"
            >
              <div className="flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold">
                    Demo Ticket Created
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-stone-950">
                    Order #{receipt.orderCode}
                  </h3>
                </div>
              </div>

              <div className="text-sm text-stone-700 space-y-1.5 border-t border-stone-100 pt-4">
                <p>
                  <span className="text-stone-500">Name:</span>{' '}
                  <span className="font-semibold">{receipt.customerName}</span>
                </p>
                <p>
                  <span className="text-stone-500">Estimated pickup:</span>{' '}
                  <span className="font-semibold">{receipt.pickupWindow}</span>
                </p>
                <p>
                  <span className="text-stone-500">Items:</span>{' '}
                  <span className="font-mono tabular-nums">{receipt.itemCount}</span>
                </p>
                <p>
                  <span className="text-stone-500">Demo subtotal:</span>{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {formatCurrency(receipt.subtotal)}
                  </span>
                </p>
              </div>

              <p className="text-xs text-stone-500 leading-relaxed bg-stone-50 p-3 rounded-xl border border-stone-200">
                Demonstration checkout complete. No real payment was charged and no live
                cafe order was transmitted.
              </p>

              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
                className="w-full py-3 rounded-full bg-stone-950 text-white text-sm font-bold hover:bg-stone-800 cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-display text-xl font-bold text-stone-900">
                Your bag is empty
              </p>
              <p className="text-sm text-stone-600 max-w-xs mx-auto">
                Choose a flavour universe or customize a beverage from the menu to
                start building an order.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-full bg-stone-950 text-white text-sm font-semibold hover:bg-stone-800 cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item.uid}
                    data-testid={`cart-item-${item.beverageId}`}
                    className="bg-white rounded-2xl border border-stone-200 p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-base font-bold text-stone-950">
                          {item.beverageName}
                        </h3>
                        <p className="mt-1 text-xs text-stone-500 leading-relaxed">
                          {describeCustomization(item)}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums shrink-0">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.uid, -1)}
                          aria-label={`Decrease quantity of ${item.beverageName}`}
                          className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-sm font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.uid, 1)}
                          aria-label={`Increase quantity of ${item.beverageName}`}
                          className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.uid)}
                        aria-label={`Remove ${item.beverageName} from bag`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Demonstration Checkout Form */}
              <form
                onSubmit={handleCheckoutSubmit}
                noValidate
                className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-stone-950">
                    Demonstration Checkout
                  </h3>
                  <p className="mt-1 text-xs text-stone-500">
                    Simulated storefront checkout. No real payment or order is placed.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="demo-customer-name"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    Name for cup label
                  </label>
                  <input
                    id="demo-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Alex"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:border-stone-950"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-pickup-window"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    Simulated pickup window
                  </label>
                  <select
                    id="demo-pickup-window"
                    value={pickupWindow}
                    onChange={(e) => setPickupWindow(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:border-stone-950"
                  >
                    <option value="ASAP (~10 min)">ASAP (~10 min)</option>
                    <option value="In 20 min">In 20 min</option>
                    <option value="In 35 min">In 35 min</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-order-note"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    Preparation note (optional)
                  </label>
                  <input
                    id="demo-order-note"
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Extra napkin, light straw, etc."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:border-stone-950"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}

                <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-sm font-medium text-stone-600">
                    Demo Subtotal
                  </span>
                  <span
                    data-testid="cart-subtotal"
                    className="font-mono text-lg font-bold tabular-nums text-stone-950"
                  >
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-stone-950 text-white text-sm font-bold hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  Place Demo Order
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
