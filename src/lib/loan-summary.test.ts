import { describe, expect, it } from 'vitest';
import { calculateLoanSummary } from '@/lib/loan-summary';

describe('calculateLoanSummary', () => {
  it('calculates principal, EMI, interest, and total repayment', () => {
    const result = calculateLoanSummary(50, 8.5, 20);

    expect(result.principalRs).toBe(5000000);
    expect(result.emiRs).toBeGreaterThan(0);
    expect(result.totalPaymentRs).toBe(result.emiRs * 240);
    expect(result.totalInterestRs).toBe(result.totalPaymentRs - result.principalRs);
  });

  it('handles a zero-interest loan and clamps unsupported values', () => {
    expect(calculateLoanSummary(12, 0, 10).emiRs).toBe(10000);
    expect(calculateLoanSummary(900, 45, 50)).toMatchObject({
      principalRs: 50000000,
      ratePct: 30,
      years: 35,
    });
  });
});
