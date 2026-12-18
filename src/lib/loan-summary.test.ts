import { describe, expect, it } from 'vitest';
import { calculateAmortizationSchedule, calculateLoanSummary } from '@/lib/loan-summary';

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

describe('calculateAmortizationSchedule', () => {
  it('returns an empty schedule when principal is zero', () => {
    const res = calculateAmortizationSchedule(0, 8.5, 20);
    expect(res.schedule).toEqual([]);
    expect(res.interestSavedRs).toBe(0);
    expect(res.monthsSaved).toBe(0);
  });

  it('builds a full year-by-year amortization schedule without prepayment', () => {
    const res = calculateAmortizationSchedule(50, 8.5, 20);
    expect(res.schedule).toHaveLength(20);
    expect(res.schedule[0].year).toBe(1);
    expect(res.schedule[19].closingBalanceRs).toBeLessThan(100);
    expect(res.interestSavedRs).toBeLessThan(100);
    expect(res.monthsSaved).toBe(0);
  });

  it('reduces total interest and loan tenure with extra monthly and annual lump-sum prepayments', () => {
    const res = calculateAmortizationSchedule(50, 8.5, 20, 5000, 100000);
    expect(res.interestSavedRs).toBeGreaterThan(500000);
    expect(res.monthsSaved).toBeGreaterThan(36);
    expect(res.prepaidMonths).toBeLessThan(res.originalMonths);
    expect(res.schedule.some((pt) => pt.prepaymentRs > 0)).toBe(true);
  });
});
