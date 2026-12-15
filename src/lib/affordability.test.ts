import { describe, expect, it } from 'vitest';
import { ZONES } from '@/data/zones';
import { calculateAffordability } from '@/lib/affordability';

const pune = ZONES.find((zone) => zone.id === 'pune_pmc')!;

function calculate(existingMonthlyDebtRs: number) {
  return calculateAffordability({
    zone: pune,
    deal: 'ready_builder',
    owner: 'male',
    monthlyIncomeRs: 250000,
    existingMonthlyDebtRs,
    debtToIncomePct: 40,
    downPaymentPct: 20,
    loanRatePct: 8.25,
    loanTenureYrs: 20,
  });
}

describe('calculateAffordability', () => {
  it('subtracts existing debt before estimating a comfortable EMI', () => {
    const withoutDebt = calculate(0);
    const withDebt = calculate(40000);

    expect(withoutDebt.affordableEmiRs).toBe(100000);
    expect(withDebt.affordableEmiRs).toBe(60000);
    expect(withDebt.maximumPurchasePriceL).toBeLessThan(withoutDebt.maximumPurchasePriceL);
    expect(withDebt.estimatedMonthlyEmiRs).toBeLessThanOrEqual(withDebt.affordableEmiRs + 1);
    expect(withDebt.estimatedUpfrontCashRs).toBeGreaterThan(0);
  });

  it('respects the purchase calculator down-payment guardrail', () => {
    const result = calculateAffordability({
      zone: pune,
      deal: 'ready_builder',
      owner: 'male',
      monthlyIncomeRs: 500000,
      existingMonthlyDebtRs: 0,
      debtToIncomePct: 50,
      downPaymentPct: 20,
      loanRatePct: 8.25,
      loanTenureYrs: 20,
    });

    expect(result.rbiMinDownPct).toBe(25);
    expect(result.effectiveDownPaymentPct).toBe(25);
    expect(result.estimatedMonthlyEmiRs).toBeLessThanOrEqual(result.affordableEmiRs + 1);
    expect(result.estimatedLoanRs).toBeLessThanOrEqual(result.maximumLoanRs + 1);
  });

  it('keeps the estimate within the supported property-price range', () => {
    const result = calculateAffordability({
      zone: pune,
      deal: 'ready_builder',
      owner: 'male',
      monthlyIncomeRs: 10000000,
      existingMonthlyDebtRs: 0,
      debtToIncomePct: 60,
      downPaymentPct: 20,
      loanRatePct: 8.25,
      loanTenureYrs: 35,
    });

    expect(result.maximumPurchasePriceL).toBe(500);
    expect(result.priceCapApplied).toBe(true);
  });
});
