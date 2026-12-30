/**
 * Calculate coffee brewing recipe metrics for a chosen method and number of servings.
 */
export function calculateBrewRecipe(method, servings) {
  const safeServings = Math.max(1, Math.min(8, Number(servings) || 1));
  const totalWaterMl = Math.round(method.waterPerCupMl * safeServings);
  const coffeeGrams = Number((totalWaterMl / method.ratio).toFixed(1));
  const bloomWaterMl = Math.round(coffeeGrams * 2);

  return {
    servings: safeServings,
    totalWaterMl,
    coffeeGrams,
    bloomWaterMl,
    ratioLabel: `1:${method.ratio}`,
  };
}

export const FREE_SHIPPING_THRESHOLD_PKR = 5000;
export const STANDARD_SHIPPING_PKR = 350;

/**
 * Calculate shopping cart totals in Pakistani Rupees (Rs.)
 * including optional BREW15 promo code discount and delivery fee.
 */
export function calculateCartTotals(items, promoCode = '') {
  const subtotal = Math.round(
    items.reduce((sum, item) => sum + Number(item.unitPrice) * Number(item.quantity), 0)
  );
  const normalizedCode = promoCode.trim().toUpperCase();
  const isPromoApplied = normalizedCode === 'BREW15';
  const discount = isPromoApplied ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping =
    afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD_PKR ? 0 : STANDARD_SHIPPING_PKR;
  const total = afterDiscount + shipping;
  const itemCount = items.reduce((count, item) => count + Number(item.quantity), 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_PKR - afterDiscount);

  return {
    subtotal,
    discount,
    isPromoApplied,
    shipping,
    total,
    itemCount,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD_PKR,
    remainingForFreeShipping,
  };
}

/**
 * Format a numeric value as Pakistani Rupees (e.g., "Rs. 1,250").
 */
export function formatCurrency(amount) {
  const rounded = Math.round(Number(amount) || 0);
  return `Rs. ${rounded.toLocaleString('en-PK')}`;
}
