import { describe, it, expect } from 'vitest';
import { calculateBrewRecipe, calculateCartTotals, formatCurrency } from './coffeeMath.js';
import { BREW_METHODS } from '../data/coffeeData.js';

describe('calculateBrewRecipe', () => {
  it('computes exact coffee dose and water volume for Pour Over', () => {
    const pourover = BREW_METHODS.find((m) => m.id === 'pourover');
    const recipe = calculateBrewRecipe(pourover, 2);

    expect(recipe.servings).toBe(2);
    expect(recipe.totalWaterMl).toBe(500);
    expect(recipe.coffeeGrams).toBeCloseTo(31.3, 1);
    expect(recipe.ratioLabel).toBe('1:16');
  });

  it('clamps servings between 1 and 8', () => {
    const espresso = BREW_METHODS.find((m) => m.id === 'espresso');
    expect(calculateBrewRecipe(espresso, 0).servings).toBe(1);
    expect(calculateBrewRecipe(espresso, 20).servings).toBe(8);
  });
});

describe('calculateCartTotals', () => {
  const sampleItems = [
    { unitPrice: 850, quantity: 2 },
    { unitPrice: 920, quantity: 1 },
  ];

  it('applies PKR delivery fee below Rs. 5,000 threshold', () => {
    const totals = calculateCartTotals(sampleItems);
    expect(totals.subtotal).toBe(2620);
    expect(totals.shipping).toBe(350);
    expect(totals.discount).toBe(0);
    expect(totals.total).toBe(2970);
    expect(totals.itemCount).toBe(3);
  });

  it('applies BREW15 promo discount accurately in PKR', () => {
    const totals = calculateCartTotals(sampleItems, 'brew15');
    expect(totals.isPromoApplied).toBe(true);
    expect(totals.discount).toBe(393);
    expect(totals.total).toBe(2577);
  });

  it('grants free delivery for orders at or above Rs. 5,000', () => {
    const totals = calculateCartTotals([{ unitPrice: 2850, quantity: 2 }]);
    expect(totals.shipping).toBe(0);
    expect(totals.remainingForFreeShipping).toBe(0);
    expect(totals.total).toBe(5700);
  });
});

describe('formatCurrency', () => {
  it('formats numbers as Pakistani Rupees (Rs.)', () => {
    expect(formatCurrency(850)).toBe('Rs. 850');
    expect(formatCurrency(2850)).toBe('Rs. 2,850');
  });
});
