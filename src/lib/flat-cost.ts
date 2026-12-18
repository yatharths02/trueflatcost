import { calcEmi, calcModt, type DealType, type OwnerType, type ZoneConfig } from '@/data/zones';

export interface FlatCostInput {
  zone: ZoneConfig;
  deal: DealType;
  owner: OwnerType;
  basePriceL: number;
  parkingL: number;
  possessionL: number;
  brokeragePct: number;
  brokerGst: boolean;
  finMode: 'loan' | 'cash';
  downPct: number;
  ratePct: number;
  tenureYrs: number;
}

function clamp(value: number, minimum: number, maximum: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(maximum, Math.max(minimum, value));
}

export function calculateFlatCost(input: FlatCostInput) {
  const baseRs = clamp(input.basePriceL, 0, 500, 0) * 100000;
  const isResale = input.deal === 'resale';
  const parkingRs = isResale ? 0 : clamp(input.parkingL, 0, Number.MAX_SAFE_INTEGER, 0) * 100000;
  const agreementRs = baseRs + parkingRs;
  const stampPct = input.zone.stamp[input.owner];
  let stampDutyRs = agreementRs * (stampPct / 100);
  if (input.owner === 'women' && input.zone.womenFlatDiscount) {
    stampDutyRs = Math.max(0, stampDutyRs - input.zone.womenFlatDiscount);
  }

  let regFeeRs = agreementRs * (input.zone.regPct / 100);
  if (input.zone.regCap !== null) regFeeRs = Math.min(regFeeRs, input.zone.regCap);

  const gstPct = input.deal === 'uc' ? (agreementRs <= 4500000 ? 1 : 5) : 0;
  const gstRs = agreementRs * (gstPct / 100);
  const possessionRs = isResale ? 0 : clamp(input.possessionL, 0, Number.MAX_SAFE_INTEGER, 0) * 100000;
  const brokeragePct = clamp(input.brokeragePct, 0, 5, 0);
  const brokerageRs = isResale ? agreementRs * (brokeragePct / 100) : 0;
  const brokerageGstRs = isResale && input.brokerGst ? brokerageRs * 0.18 : 0;
  const societyRs = isResale ? 35000 : 0;

  const isAllCash = input.finMode === 'cash';
  const effDownPct = isAllCash ? 100 : clamp(input.downPct, 10, 90, 20);
  const downRs = agreementRs * (effDownPct / 100);
  const loanRs = isAllCash ? 0 : Math.max(0, agreementRs - downRs);
  const modtRs = isAllCash ? 0 : calcModt(input.zone.id, loanRs);
  const bankFeeRs = isAllCash ? 0 : 14160;
  const emiRs = isAllCash ? 0 : calcEmi(
    loanRs,
    clamp(input.ratePct, 1, 20, 8.25),
    clamp(input.tenureYrs, 1, 35, 20),
  );
  const tenureMonths = clamp(input.tenureYrs, 1, 35, 20) * 12;
  const totalInterestRs = isAllCash ? 0 : Math.max(0, emiRs * tenureMonths - loanRs);

  const govtTaxesRs = stampDutyRs + regFeeRs + gstRs;
  const extrasRs = parkingRs + possessionRs + brokerageRs + brokerageGstRs + societyRs;
  const loanCostsRs = modtRs + bankFeeRs;
  const allInCostRs = baseRs + extrasRs + govtTaxesRs + loanCostsRs;
  const upfrontCashRs = downRs + govtTaxesRs + possessionRs + brokerageRs + brokerageGstRs + societyRs + loanCostsRs;
  const lifetimeCostRs = allInCostRs + totalInterestRs;
  const tdsRs = agreementRs >= 5000000 ? agreementRs * 0.01 : 0;
  const rbiMinDown = loanRs > 7500000 ? 25 : loanRs > 3000000 ? 20 : 10;

  return {
    agreementRs,
    stampPct,
    stampDutyRs,
    regFeeRs,
    gstPct,
    gstRs,
    extrasRs,
    govtTaxesRs,
    loanCostsRs,
    loanRs,
    isAllCash,
    emiRs,
    totalInterestRs,
    allInCostRs,
    upfrontCashRs,
    lifetimeCostRs,
    tdsRs,
    rbiMinDown,
  };
}
