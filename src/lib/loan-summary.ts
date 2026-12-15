import { calcEmi } from '@/data/zones';

function clamp(value: number, minimum: number, maximum: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(maximum, Math.max(minimum, value));
}

export function calculateLoanSummary(loanAmountL: number, annualRatePct: number, tenureYrs: number) {
  const principalRs = clamp(loanAmountL, 0, 500, 0) * 100000;
  const ratePct = clamp(annualRatePct, 0, 30, 8.25);
  const years = clamp(tenureYrs, 1, 35, 20);
  const emiRs = calcEmi(principalRs, ratePct, years);
  const totalPaymentRs = emiRs * years * 12;

  return {
    principalRs,
    ratePct,
    years,
    emiRs,
    totalPaymentRs,
    totalInterestRs: Math.max(0, totalPaymentRs - principalRs),
  };
}
