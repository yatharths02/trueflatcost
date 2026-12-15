'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { DEFAULT_PROPERTY_PRICE_L, ZONES, type DealType, type OwnerType } from '@/data/zones';
import { calculateRentVsBuy } from '@/lib/rent-vs-buy';
import { formatCompactINR } from '@/lib/format-money';
import { ToolNumberField } from '@/components/ToolNumberField';

function readDraft(value: string, fallback: number): number {
  if (value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatRupees(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

function formatNetWorthCrossover(years: number | null, comparisonYears: number): string {
  if (years === null) return `No net-worth crossover within ${comparisonYears} years`;
  if (years < 1) return 'Net worth crosses within the first year';
  return `Estimated net-worth crossover in ${years.toFixed(1)} years`;
}

const dealLabels: Record<DealType, string> = {
  uc: 'Under construction',
  ready_builder: 'Ready to move',
  resale: 'Resale',
};

const ownerLabels: Record<OwnerType, string> = {
  male: 'Man',
  women: 'Woman',
  joint: 'Joint owners',
};

export default function RentVsBuyCalculator() {
  const [zoneId, setZoneId] = useState('pune_pmc');
  const [deal, setDeal] = useState<DealType>('ready_builder');
  const [owner, setOwner] = useState<OwnerType>('male');
  const [purchasePriceL, setPurchasePriceL] = useState(String(DEFAULT_PROPERTY_PRICE_L));
  const [monthlyRentRs, setMonthlyRentRs] = useState('30000');
  const [downPaymentPct, setDownPaymentPct] = useState('20');
  const [loanRatePct, setLoanRatePct] = useState('8.25');
  const [loanTenureYrs, setLoanTenureYrs] = useState('20');
  const [comparisonYears, setComparisonYears] = useState('10');
  const [annualRentIncreasePct, setAnnualRentIncreasePct] = useState('5');
  const [annualHomeAppreciationPct, setAnnualHomeAppreciationPct] = useState('5');
  const [annualInvestmentReturnPct, setAnnualInvestmentReturnPct] = useState('8');
  const [annualMaintenancePct, setAnnualMaintenancePct] = useState('0.5');
  const zone = ZONES.find((item) => item.id === zoneId) ?? ZONES[0];

  const result = useMemo(() => calculateRentVsBuy({
    zone,
    deal,
    owner,
    purchasePriceL: readDraft(purchasePriceL, zone.defaultPriceL),
    monthlyRentRs: readDraft(monthlyRentRs, 30000),
    downPaymentPct: readDraft(downPaymentPct, 20),
    loanRatePct: readDraft(loanRatePct, 8.25),
    loanTenureYrs: readDraft(loanTenureYrs, 20),
    comparisonYears: readDraft(comparisonYears, 10),
    annualRentIncreasePct: readDraft(annualRentIncreasePct, 5),
    annualHomeAppreciationPct: readDraft(annualHomeAppreciationPct, 5),
    annualInvestmentReturnPct: readDraft(annualInvestmentReturnPct, 8),
    annualMaintenancePct: readDraft(annualMaintenancePct, 0.5),
  }), [
    zone,
    deal,
    owner,
    purchasePriceL,
    monthlyRentRs,
    downPaymentPct,
    loanRatePct,
    loanTenureYrs,
    comparisonYears,
    annualRentIncreasePct,
    annualHomeAppreciationPct,
    annualInvestmentReturnPct,
    annualMaintenancePct,
  ]);

  const buyingCostsMore = result.cashOutflowDifferenceRs > 0;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7" aria-labelledby="rent-buy-inputs">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Compare two paths</p>
          <h2 id="rent-buy-inputs" className="mt-1 text-xl font-bold text-slate-900">Your home and rent assumptions</h2>
          <p className="mt-1 text-sm text-slate-600">Edit any figure. The estimate updates as you type; an empty field stays editable.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="rent-zone" className="mb-1.5 block text-sm font-semibold text-slate-800">City &amp; local zone</label>
            <select id="rent-zone" value={zoneId} onChange={(event) => setZoneId(event.target.value)} className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
              {ZONES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="rent-deal" className="mb-1.5 block text-sm font-semibold text-slate-800">Property type</label>
            <select id="rent-deal" value={deal} onChange={(event) => setDeal(event.target.value as DealType)} className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
              {(Object.keys(dealLabels) as DealType[]).map((value) => <option key={value} value={value}>{dealLabels[value]}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="rent-owner" className="mb-1.5 block text-sm font-semibold text-slate-800">Registration ownership</label>
            <select id="rent-owner" value={owner} onChange={(event) => setOwner(event.target.value as OwnerType)} className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
              {(Object.keys(ownerLabels) as OwnerType[]).map((value) => <option key={value} value={value}>{ownerLabels[value]}</option>)}
            </select>
          </div>
          <ToolNumberField id="purchase-price" label="Home purchase price" value={purchasePriceL} onChange={setPurchasePriceL} min={15} max={500} suffix="₹ lakh" step={1} />
          <ToolNumberField id="monthly-rent" label="Comparable monthly rent" value={monthlyRentRs} onChange={setMonthlyRentRs} min={0} max={10000000} suffix="₹ / month" step={1000} />
          <ToolNumberField id="comparison-years" label="How long will you stay?" value={comparisonYears} onChange={setComparisonYears} min={1} max={35} suffix="years" />
          <ToolNumberField id="down-payment" label="Down payment" value={downPaymentPct} onChange={setDownPaymentPct} min={10} max={90} suffix="%" step={1} />
          <ToolNumberField id="loan-rate" label="Home loan interest rate" value={loanRatePct} onChange={setLoanRatePct} min={1} max={20} suffix="% p.a." step={0.05} />
          <ToolNumberField id="loan-tenure" label="Loan tenure" value={loanTenureYrs} onChange={setLoanTenureYrs} min={1} max={35} suffix="years" />
        </div>

        <details className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <summary className="cursor-pointer text-sm font-semibold text-slate-800">Adjust long-term assumptions</summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <ToolNumberField id="rent-increase" label="Annual rent increase" value={annualRentIncreasePct} onChange={setAnnualRentIncreasePct} min={0} max={20} suffix="% p.a." step={0.5} />
            <ToolNumberField id="home-appreciation" label="Annual home value growth" value={annualHomeAppreciationPct} onChange={setAnnualHomeAppreciationPct} min={-10} max={20} suffix="% p.a." step={0.5} hint="Can be negative; future growth is uncertain." />
            <ToolNumberField id="investment-return" label="Return on money you invest" value={annualInvestmentReturnPct} onChange={setAnnualInvestmentReturnPct} min={0} max={20} suffix="% p.a." step={0.5} />
            <ToolNumberField id="maintenance" label="Annual maintenance estimate" value={annualMaintenancePct} onChange={setAnnualMaintenancePct} min={0} max={10} suffix="% of home value" step={0.1} />
          </div>
        </details>

        <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">{zone.caveat}</p>
      </section>

      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-20 lg:col-span-5" aria-labelledby="rent-buy-result">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Estimated after {result.comparisonYears} years</p>
          <h2 id="rent-buy-result" className="mt-1 text-xl font-bold text-slate-900">Rent vs buy comparison</h2>
        </div>
        <div className={`rounded-xl border p-4 ${buyingCostsMore ? 'border-amber-200 bg-amber-50' : 'border-indigo-200 bg-indigo-50'}`} aria-live="polite">
          <p className="text-sm font-semibold text-slate-700">{buyingCostsMore ? 'Buying requires more cash over' : 'Renting and investing requires more cash over'}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-slate-950">{formatCompactINR(Math.abs(result.cashOutflowDifferenceRs))} in {result.comparisonYears} years</p>
          <p className="mt-2 border-t border-slate-200/70 pt-2 text-sm font-semibold text-slate-700">{formatNetWorthCrossover(result.breakEvenYears, result.comparisonYears)}</p>
          <p className="mt-1 text-xs text-slate-600">Cash paid excludes the final home value and investment portfolio.</p>
        </div>

        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Estimated home loan EMI</dt><dd className="font-semibold tabular-nums">{formatRupees(result.emiRs)} / mo</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Cash needed to buy initially</dt><dd className="font-semibold tabular-nums">{formatCompactINR(result.upfrontBuyCashRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Rent paid over the period</dt><dd className="font-semibold tabular-nums">{formatCompactINR(result.totalRentPaidRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Mortgage payments over the period</dt><dd className="font-semibold tabular-nums">{formatCompactINR(result.totalMortgagePaidRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Home value at the end</dt><dd className="font-semibold tabular-nums">{formatCompactINR(result.futurePropertyValueRs)}</dd></div>
          <div className="flex justify-between gap-4 border-t border-slate-200 pt-3"><dt className="text-slate-700">Buyer cash paid over the period</dt><dd className="font-bold tabular-nums">{formatCompactINR(result.buyerCashOutflowRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-700">Renter cash paid over the period</dt><dd className="font-bold tabular-nums">{formatCompactINR(result.renterCashOutflowRs)}</dd></div>
          <div className="flex justify-between gap-4 border-t border-slate-200 pt-3"><dt className="text-slate-700">Buyer’s estimated net position</dt><dd className="font-bold tabular-nums">{formatCompactINR(result.buyerNetPositionRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-700">Renter’s estimated investments</dt><dd className="font-bold tabular-nums">{formatCompactINR(result.renterNetPositionRs)}</dd></div>
        </dl>

        <p className="text-xs leading-5 text-slate-500">Illustrative estimate only. It assumes the renter invests the buyer’s upfront cash and any monthly savings at the selected return. It excludes sale costs, taxes, insurance, rent deposits, and major repairs. Returns, rent, home prices, and local charges can differ materially.</p>
        <Link href="/" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-indigo-700 hover:text-indigo-900">Open the detailed flat-cost calculator →</Link>
      </section>
    </div>
  );
}
