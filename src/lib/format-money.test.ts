import { describe, expect, it } from 'vitest';
import { formatCompactINR } from '@/lib/format-money';

describe('formatCompactINR', () => {
  it('rounds amounts from 99.5 lakh to a crore display', () => {
    expect(formatCompactINR(9949999)).toBe('₹99.50 L');
    expect(formatCompactINR(9950000)).toBe('₹1.00 Cr');
    expect(formatCompactINR(10000000)).toBe('₹1.00 Cr');
  });

  it('formats lakhs, small rupee amounts, negatives, and invalid values', () => {
    expect(formatCompactINR(7850000)).toBe('₹78.50 L');
    expect(formatCompactINR(12500)).toBe('₹12,500');
    expect(formatCompactINR(-10000000)).toBe('−₹1.00 Cr');
    expect(formatCompactINR(Number.NaN)).toBe('₹0');
  });
});
