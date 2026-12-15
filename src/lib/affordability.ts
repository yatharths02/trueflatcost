import { calculateFlatCost } from '@/lib/flat-cost';
import type { DealType, OwnerType, ZoneConfig } from '@/data/zones';

export interface AffordabilityInput {
  zone: ZoneConfig;
  deal: DealType;
  owner: OwnerType;
  monthlyIncomeRs: number;
  existingMonthlyDebtRs: number;
  debtToIncomePct: number;
  downPaymentPct: number;
  loanRatePct: number;
  loanTenureYrs: number;
}

function clamp(value: number, minimum: number, maximum: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(maximum, Math.max(minimum, value));
}

function loanAmountForEmi(emiRs: number, annualRatePct: number, tenureYrs: number): number {
  const months = tenureYrs * 12;
  const monthlyRate = annualRatePct / 1200;
  if (monthlyRate === 0) return emiRs * months;
  return (emiRs * (1 - Math.pow(1 + monthlyRate, -months))) / monthlyRate;
}

export function calculateAffordability(input: AffordabilityInput) {
  const monthlyIncomeRs = clamp(input.monthlyIncomeRs, 0, 100000000, 0);
  const existingMonthlyDebtRs = clamp(input.existingMonthlyDebtRs, 0, 100000000, 0);
  const debtToIncomePct = clamp(input.debtToIncomePct, 10, 60, 40);
  const requestedDownPaymentPct = clamp(input.downPaymentPct, 10, 90, 20);
  const loanRatePct = clamp(input.loanRatePct, 1, 20, 8.25);
  const loanTenureYrs = clamp(input.loanTenureYrs, 1, 35, 20);
  const affordableEmiRs = Math.max(
    0,
    (monthlyIncomeRs * debtToIncomePct) / 100 - existingMonthlyDebtRs,
  );
  const maximumLoanRs = loanAmountForEmi(affordableEmiRs, loanRatePct, loanTenureYrs);

  let effectiveDownPaymentPct = requestedDownPaymentPct;
  let maximumPurchasePriceL = 0;
  let purchase = calculateFlatCost({
    zone: input.zone,
    deal: input.deal,
    owner: input.owner,
    basePriceL: 0,
    parkingL: 0,
    possessionL: 0,
    brokeragePct: 0,
    brokerGst: false,
    finMode: 'loan',
    downPct: effectiveDownPaymentPct,
    ratePct: loanRatePct,
    tenureYrs: loanTenureYrs,
  });

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const loanShare = 1 - effectiveDownPaymentPct / 100;
    maximumPurchasePriceL = loanShare > 0
      ? Math.min(500, maximumLoanRs / loanShare / 100000)
      : 500;
    purchase = calculateFlatCost({
      zone: input.zone,
      deal: input.deal,
      owner: input.owner,
      basePriceL: maximumPurchasePriceL,
      parkingL: 0,
      possessionL: 0,
      brokeragePct: 0,
      brokerGst: false,
      finMode: 'loan',
      downPct: effectiveDownPaymentPct,
      ratePct: loanRatePct,
      tenureYrs: loanTenureYrs,
    });

    const requiredDownPaymentPct = Math.max(requestedDownPaymentPct, purchase.rbiMinDown);
    if (requiredDownPaymentPct === effectiveDownPaymentPct) break;
    effectiveDownPaymentPct = requiredDownPaymentPct;
  }

  return {
    affordableEmiRs,
    maximumLoanRs,
    estimatedLoanRs: purchase.loanRs,
    maximumPurchasePriceL,
    effectiveDownPaymentPct,
    estimatedMonthlyEmiRs: purchase.emiRs,
    estimatedUpfrontCashRs: purchase.upfrontCashRs,
    estimatedAllInCostRs: purchase.allInCostRs,
    rbiMinDownPct: purchase.rbiMinDown,
    priceCapApplied: maximumPurchasePriceL >= 500,
  };
}
