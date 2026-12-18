import { calculateFlatCost } from '@/lib/flat-cost';
import type { DealType, OwnerType, ZoneConfig } from '@/data/zones';

export interface RentVsBuyInput {
  zone: ZoneConfig;
  deal: DealType;
  owner: OwnerType;
  purchasePriceL: number;
  monthlyRentRs: number;
  downPaymentPct: number;
  loanRatePct: number;
  loanTenureYrs: number;
  comparisonYears: number;
  annualRentIncreasePct: number;
  annualHomeAppreciationPct: number;
  annualInvestmentReturnPct: number;
  annualMaintenancePct: number;
}

export interface RentVsBuyYearPoint {
  year: number;
  buyerNetWorthRs: number;
  renterNetWorthRs: number;
  homeValueRs: number;
  remainingLoanRs: number;
}

function clamp(value: number, minimum: number, maximum: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(maximum, Math.max(minimum, value));
}

export function calculateRentVsBuy(input: RentVsBuyInput) {
  const purchasePriceL = clamp(input.purchasePriceL, 15, 500, 78);
  const monthlyRentRs = clamp(input.monthlyRentRs, 0, 10000000, 30000);
  const downPaymentPct = clamp(input.downPaymentPct, 10, 90, 20);
  const loanRatePct = clamp(input.loanRatePct, 1, 20, 8.25);
  const loanTenureYrs = clamp(input.loanTenureYrs, 1, 35, 20);
  const comparisonYears = clamp(input.comparisonYears, 1, 35, 10);
  const annualRentIncreasePct = clamp(input.annualRentIncreasePct, 0, 20, 5);
  const annualHomeAppreciationPct = clamp(input.annualHomeAppreciationPct, -10, 20, 5);
  const annualInvestmentReturnPct = clamp(input.annualInvestmentReturnPct, 0, 20, 8);
  const annualMaintenancePct = clamp(input.annualMaintenancePct, 0, 10, 0.5);

  const purchase = calculateFlatCost({
    zone: input.zone,
    deal: input.deal,
    owner: input.owner,
    basePriceL: purchasePriceL,
    parkingL: 0,
    possessionL: 0,
    brokeragePct: 0,
    brokerGst: false,
    finMode: 'loan',
    downPct: downPaymentPct,
    ratePct: loanRatePct,
    tenureYrs: loanTenureYrs,
  });

  const months = Math.round(comparisonYears * 12);
  const loanMonths = Math.round(loanTenureYrs * 12);
  const monthlyLoanRate = loanRatePct / 1200;
  const monthlyInvestmentRate = Math.pow(1 + annualInvestmentReturnPct / 100, 1 / 12) - 1;
  const annualPropertyGrowth = 1 + annualHomeAppreciationPct / 100;
  const annualRentGrowth = 1 + annualRentIncreasePct / 100;
  const purchaseCostsRs = Math.max(0, purchase.allInCostRs - purchase.agreementRs);

  let remainingLoanRs = purchase.loanRs;
  let monthlyRent = monthlyRentRs;
  let totalRentPaidRs = 0;
  let totalMortgagePaidRs = 0;
  let totalMaintenancePaidRs = 0;
  let renterInvestmentsRs = purchase.upfrontCashRs;
  let buyerInvestmentsRs = 0;
  let breakEvenMonth: number | null = null;
  const yearlySeries: RentVsBuyYearPoint[] = [];

  for (let month = 1; month <= months; month += 1) {
    const completedYears = Math.floor((month - 1) / 12);
    if (month > 1 && (month - 1) % 12 === 0) {
      monthlyRent *= annualRentGrowth;
    }

    const currentHomeValueRs = purchase.agreementRs * Math.pow(annualPropertyGrowth, completedYears);
    const monthlyMaintenanceRs = (currentHomeValueRs * annualMaintenancePct) / 1200;
    const mortgagePaymentRs = month <= loanMonths ? purchase.emiRs : 0;
    if (mortgagePaymentRs > 0) {
      const interestRs = remainingLoanRs * monthlyLoanRate;
      remainingLoanRs = Math.max(0, remainingLoanRs - (mortgagePaymentRs - interestRs));
      totalMortgagePaidRs += mortgagePaymentRs;
    }

    const monthlyOwnerCostRs = mortgagePaymentRs + monthlyMaintenanceRs;
    totalRentPaidRs += monthlyRent;
    totalMaintenancePaidRs += monthlyMaintenanceRs;

    renterInvestmentsRs *= 1 + monthlyInvestmentRate;
    buyerInvestmentsRs *= 1 + monthlyInvestmentRate;
    renterInvestmentsRs += Math.max(0, monthlyOwnerCostRs - monthlyRent);
    buyerInvestmentsRs += Math.max(0, monthlyRent - monthlyOwnerCostRs);

    const exactHomeValueRs = purchase.agreementRs * Math.pow(annualPropertyGrowth, month / 12);
    const currentBuyerEquityRs = Math.max(0, exactHomeValueRs - remainingLoanRs);
    const currentBuyerNetPositionRs = currentBuyerEquityRs + buyerInvestmentsRs;
    if (breakEvenMonth === null && currentBuyerNetPositionRs >= renterInvestmentsRs) {
      breakEvenMonth = month;
    }

    if (month % 12 === 0 || month === months) {
      yearlySeries.push({
        year: Math.ceil(month / 12),
        buyerNetWorthRs: currentBuyerNetPositionRs,
        renterNetWorthRs: renterInvestmentsRs,
        homeValueRs: exactHomeValueRs,
        remainingLoanRs,
      });
    }
  }

  const futurePropertyValueRs = purchase.agreementRs * Math.pow(annualPropertyGrowth, comparisonYears);
  const buyerEquityRs = Math.max(0, futurePropertyValueRs - remainingLoanRs);
  const buyerNetPositionRs = buyerEquityRs + buyerInvestmentsRs;
  const renterNetPositionRs = renterInvestmentsRs;
  const buyerCashOutflowRs = purchase.upfrontCashRs + totalMortgagePaidRs + totalMaintenancePaidRs;
  const renterCashOutflowRs = totalRentPaidRs;

  return {
    purchasePriceRs: purchase.agreementRs,
    upfrontBuyCashRs: purchase.upfrontCashRs,
    purchaseCostsRs,
    loanRs: purchase.loanRs,
    emiRs: purchase.emiRs,
    totalRentPaidRs,
    totalMortgagePaidRs,
    totalMaintenancePaidRs,
    futurePropertyValueRs,
    remainingLoanRs,
    buyerEquityRs,
    renterInvestmentsRs,
    buyerNetPositionRs,
    renterNetPositionRs,
    buyAdvantageRs: buyerNetPositionRs - renterNetPositionRs,
    buyerCashOutflowRs,
    renterCashOutflowRs,
    cashOutflowDifferenceRs: buyerCashOutflowRs - renterCashOutflowRs,
    breakEvenYears: breakEvenMonth === null ? null : breakEvenMonth / 12,
    comparisonYears,
    yearlySeries,
  };
}
