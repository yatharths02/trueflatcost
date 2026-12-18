import { calcEmi } from '@/data/zones';

function clamp(value: number, minimum: number, maximum: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(maximum, Math.max(minimum, value));
}

export interface YearlyAmortizationPoint {
  year: number;
  principalPaidRs: number;
  interestPaidRs: number;
  prepaymentRs: number;
  closingBalanceRs: number;
}

export interface AmortizationResult {
  schedule: YearlyAmortizationPoint[];
  emiRs: number;
  principalRs: number;
  originalTotalInterestRs: number;
  prepaidTotalInterestRs: number;
  interestSavedRs: number;
  originalMonths: number;
  prepaidMonths: number;
  monthsSaved: number;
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

export function calculateAmortizationSchedule(
  loanAmountL: number,
  annualRatePct: number,
  tenureYrs: number,
  extraMonthlyRs = 0,
  annualLumpSumRs = 0,
): AmortizationResult {
  const base = calculateLoanSummary(loanAmountL, annualRatePct, tenureYrs);
  const principalRs = base.principalRs;
  const monthlyRate = base.ratePct / 1200;
  const originalMonths = Math.round(base.years * 12);
  const safeExtraMonthly = clamp(extraMonthlyRs, 0, 10000000, 0);
  const safeAnnualLump = clamp(annualLumpSumRs, 0, 100000000, 0);

  if (principalRs <= 0 || base.emiRs <= 0) {
    return {
      schedule: [],
      emiRs: 0,
      principalRs: 0,
      originalTotalInterestRs: 0,
      prepaidTotalInterestRs: 0,
      interestSavedRs: 0,
      originalMonths,
      prepaidMonths: 0,
      monthsSaved: 0,
    };
  }

  let balance = principalRs;
  let totalInterestPaid = 0;
  let monthsElapsed = 0;
  const schedule: YearlyAmortizationPoint[] = [];

  for (let yr = 1; yr <= base.years && balance > 1; yr += 1) {
    let yearPrincipal = 0;
    let yearInterest = 0;
    let yearPrepay = 0;

    for (let m = 1; m <= 12 && balance > 1; m += 1) {
      monthsElapsed += 1;
      const interest = balance * monthlyRate;
      const scheduledPrincipal = Math.min(balance, Math.max(0, base.emiRs - interest));
      balance -= scheduledPrincipal;
      yearInterest += interest;
      yearPrincipal += scheduledPrincipal;
      totalInterestPaid += interest;

      if (safeExtraMonthly > 0 && balance > 0) {
        const extra = Math.min(balance, safeExtraMonthly);
        balance -= extra;
        yearPrepay += extra;
      }

      if (m === 12 && safeAnnualLump > 0 && balance > 0) {
        const lump = Math.min(balance, safeAnnualLump);
        balance -= lump;
        yearPrepay += lump;
      }
    }

    schedule.push({
      year: yr,
      principalPaidRs: yearPrincipal,
      interestPaidRs: yearInterest,
      prepaymentRs: yearPrepay,
      closingBalanceRs: Math.max(0, balance),
    });
  }

  return {
    schedule,
    emiRs: base.emiRs,
    principalRs,
    originalTotalInterestRs: base.totalInterestRs,
    prepaidTotalInterestRs: totalInterestPaid,
    interestSavedRs: Math.max(0, base.totalInterestRs - totalInterestPaid),
    originalMonths,
    prepaidMonths: monthsElapsed,
    monthsSaved: Math.max(0, originalMonths - monthsElapsed),
  };
}
