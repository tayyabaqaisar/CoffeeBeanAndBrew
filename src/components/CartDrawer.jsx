import { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Tag, CheckCircle2 } from 'lucide-react';
import { calculateCartTotals, formatCurrency } from '../utils/coffeeMath.js';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoMessage, setPromoMessage] = useState('');
  const [orderNumber, setOrderNumber] = useState(null);

  if (!isOpen) return null;

  const totals = calculateCartTotals(items, appliedPromo);
  const progress = Math.min(
    100,
    ((totals.freeShippingThreshold - totals.remainingForFreeShipping) /
      totals.freeShippingThreshold) *
      100
  );

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === 'BREW15') {
      setAppliedPromo('BREW15');
      setPromoMessage('15% Roast Club discount applied!');
    } else {
      setAppliedPromo('');
      setPromoMessage('Try code BREW15 for 15% off your order.');
    }
  };

  const handleCheckout = () => {
    const id = `CBB-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(id);
    onClearCart();
    setAppliedPromo('');
    setPromoInput('');
    setPromoMessage('');
  };

  const handleClose = () => {
    setOrderNumber(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1D100A]/65 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <aside
        className="animate-slide-in-right w-full max-w-md bg-[#FFFDF5] h-full shadow-2xl flex flex-col border-l border-[#E5B84B]/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#2B1810] text-[#FFF9DB] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F9E79F]" />
            <h2 className="font-serif text-xl font-bold">Your Coffee Bag</h2>
            <span className="px-2 py-0.5 rounded-full bg-[#F9E79F] text-[#2B1810] text-xs font-bold">
              {totals.itemCount}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="p-2 rounded-full hover:bg-[#4E342E] text-[#FFF9DB] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Success View */}
        {orderNumber ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#FDF3C4] text-[#2B1810] flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-[#6F4E37]" />
            </div>
            <h3 className="font-serif text-3xl font-bold text-[#2B1810]">Order Confirmed!</h3>
            <p className="text-sm text-[#6F4E37] max-w-xs leading-relaxed">
              Thank you for brewing with us. Your demo order{' '}
              <strong className="text-[#2B1810]">{orderNumber}</strong> is queued for roasting.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-4 px-7 py-3 rounded-full bg-[#2B1810] text-[#F9E79F] font-bold text-sm cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#FFF9DB] border border-[#E5B84B]/50 flex items-center justify-center text-[#8B5E3C]">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#2B1810]">Your bag is empty</h3>
            <p className="text-sm text-[#6F4E37] max-w-xs">
              Add a Honey Latte, Amber Cold Brew, or fresh single-origin beans to get started.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-3 px-6 py-2.5 rounded-full bg-[#F9E79F] text-[#2B1810] font-bold text-sm cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {/* Free shipping bar */}
            <div className="px-6 py-3.5 bg-[#FFF9DB] border-b border-[#E5B84B]/30">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4E342E] mb-2">
                <Truck className="w-4 h-4 text-[#8B5E3C]" />
                {totals.remainingForFreeShipping > 0 ? (
                  <span>
                    Add <strong>{formatCurrency(totals.remainingForFreeShipping)}</strong> more for
                    free shipping
                  </span>
                ) : (
                  <span className="text-[#2B1810]">Unlocked free fresh roastery shipping!</span>
                )}
              </div>
              <div className="h-2 rounded-full bg-[#FDF3C4] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E5B84B] to-[#6F4E37] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 p-3 rounded-2xl bg-white border border-[#E5B84B]/30 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#FFF9DB]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif font-bold text-[#2B1810] text-sm leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#8B5E3C]">{item.sizeLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#A97B56] hover:text-[#2B1810] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full bg-[#FFF9DB] border border-[#E5B84B]/40">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 text-[#2B1810] hover:bg-[#F9E79F] rounded-l-full cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-[#2B1810]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 text-[#2B1810] hover:bg-[#F9E79F] rounded-r-full cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-serif font-bold text-[#2B1810]">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer totals */}
            <div className="px-6 py-5 bg-[#FFF9DB]/70 border-t border-[#E5B84B]/40 space-y-4">
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#8B5E3C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (BREW15)"
                    className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#E5B84B]/50 text-xs text-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#2B1810]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-[#6F4E37] text-[#FFF9DB] text-xs font-bold hover:bg-[#2B1810] cursor-pointer"
                >
                  Apply
                </button>
              </form>
              {promoMessage && (
                <p className="text-xs font-semibold text-[#6F4E37] -mt-2">{promoMessage}</p>
              )}

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#4E342E]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(totals.subtotal)}</span>
                </div>
                {totals.isPromoApplied && (
                  <div className="flex justify-between text-[#6F4E37] font-semibold">
                    <span>Discount (BREW15)</span>
                    <span>-{formatCurrency(totals.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#4E342E]">
                  <span>Shipping</span>
                  <span>{totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E5B84B]/40 font-serif text-xl font-bold text-[#2B1810]">
                  <span>Total</span>
                  <span>{formatCurrency(totals.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-full bg-[#2B1810] text-[#F9E79F] font-bold text-sm hover:bg-[#4E342E] transition-colors shadow-lg cursor-pointer"
              >
                Complete Demo Order • {formatCurrency(totals.total)}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
