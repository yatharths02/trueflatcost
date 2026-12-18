import { describe, expect, it } from 'vitest';
import { ZONES } from '@/data/zones';
import { calculateRentVsBuy } from '@/lib/rent-vs-buy';

const pune = ZONES.find((zone) => zone.id === 'pune_pmc')!;

function calculate(monthlyRentRs: number) {
  return calculateRentVsBuy({
    zone: pune,
    deal: 'ready_builder',
    owner: 'male',
    purchasePriceL: 100,
    monthlyRentRs,
    downPaymentPct: 20,
    loanRatePct: 8.25,
    loanTenureYrs: 20,
    comparisonYears: 10,
    annualRentIncreasePct: 5,
    annualHomeAppreciationPct: 5,
    annualInvestmentReturnPct: 8,
    annualMaintenancePct: 0.5,
  });
}

describe('calculateRentVsBuy', () => {
  it('models purchase costs, rent, equity, and the renter investment portfolio', () => {
    const result = calculate(30000);

    expect(result.emiRs).toBeGreaterThan(0);
    expect(result.upfrontBuyCashRs).toBeGreaterThan(0);
    expect(result.purchaseCostsRs).toBeGreaterThan(0);
    expect(result.totalRentPaidRs).toBeGreaterThan(30000 * 12 * 10);
    expect(result.buyerEquityRs).toBeGreaterThan(0);
    expect(result.renterInvestmentsRs).toBeGreaterThan(result.upfrontBuyCashRs);
    expect(Number.isFinite(result.buyAdvantageRs)).toBe(true);
    expect(result.breakEvenYears === null || result.breakEvenYears > 0).toBe(true);
    expect(result.cashOutflowDifferenceRs).toBe(
      result.buyerCashOutflowRs - result.renterCashOutflowRs,
    );
  });

  it('reflects higher rent in the comparison instead of resetting assumptions', () => {
    const lowerRent = calculate(20000);
    const higherRent = calculate(50000);

    expect(higherRent.totalRentPaidRs).toBeGreaterThan(lowerRent.totalRentPaidRs);
    expect(higherRent.buyAdvantageRs).toBeGreaterThan(lowerRent.buyAdvantageRs);
  });

  it('reports the first year when buying net worth overtakes renting and investing', () => {
    const result = calculate(50000);

    expect(result.breakEvenYears).not.toBeNull();
    expect(result.breakEvenYears).toBeLessThanOrEqual(result.comparisonYears);
  });

  it('reports no net-worth crossover when the renter stays ahead through the comparison period', () => {
    const result = calculate(20000);

    expect(result.buyAdvantageRs).toBeLessThan(0);
    expect(result.breakEvenYears).toBeNull();
  });

  it('compares cash outflow over the selected period', () => {
    const result = calculate(50000);

    expect(result.buyerCashOutflowRs).toBeGreaterThan(0);
    expect(result.renterCashOutflowRs).toBeGreaterThan(0);
    expect(Number.isFinite(result.cashOutflowDifferenceRs)).toBe(true);
  });

  it('produces stable default figures for the audited assumptions', () => {
    const result = calculate(30000);

    expect(result.purchasePriceRs).toBe(10000000);
    expect(result.upfrontBuyCashRs).toBe(2769578);
    expect(result.emiRs).toBeCloseTo(68165.25218486982, 4);
    expect(result.totalRentPaidRs).toBeCloseTo(4528041.312797578, 4);
    expect(result.buyerCashOutflowRs).toBeCloseTo(11578302.88896181, 4);
    expect(result.renterCashOutflowRs).toBeCloseTo(4528041.312797578, 4);
    expect(result.buyerNetPositionRs).toBeCloseTo(10731360.187924549, 4);
    expect(result.breakEvenYears).toBeNull();
  });

  it('returns a yearlySeries matching the comparison horizon for charting', () => {
    const result = calculate(50000);

    expect(result.yearlySeries).toHaveLength(result.comparisonYears);
    expect(result.yearlySeries[0].year).toBe(1);
    expect(result.yearlySeries[result.comparisonYears - 1].year).toBe(result.comparisonYears);
    expect(result.yearlySeries[result.comparisonYears - 1].buyerNetWorthRs).toBeCloseTo(
      result.buyerNetPositionRs,
      2,
    );
    expect(result.yearlySeries[result.comparisonYears - 1].renterNetWorthRs).toBeCloseTo(
      result.renterNetPositionRs,
      2,
    );
  });
});
