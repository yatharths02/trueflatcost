'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { DEFAULT_PROPERTY_PRICE_L, ZONES, type DealType, type OwnerType } from '@/data/zones';
import { calculateRentVsBuy } from '@/lib/rent-vs-buy';
import { formatCompactINR } from '@/lib/format-money';
import { ToolNumberField } from '@/components/ToolNumberField';
import { NetWorthTrajectoryChart } from '@/components/charts/FinanceCharts';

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

  const buyWins = result.buyAdvantageRs >= 0;

  return (
    <div className="space-y-6">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <section className="space-y-6 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/90" aria-labelledby="rent-buy-inputs">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Compare two paths</p>
            <h2 id="rent-buy-inputs" className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Your home and rent assumptions</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Edit any figure to see the net-worth crossover curve update live.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="rent-zone" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">City &amp; local zone</label>
              <select id="rent-zone" value={zoneId} onChange={(e) => setZoneId(e.target.value)} className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
                {ZONES.map((z) => <option key={z.id} value={z.id}>{z.name}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="rent-deal" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">Property type</label>
              <select id="rent-deal" value={deal} onChange={(e) => setDeal(e.target.value as DealType)} className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
                {(Object.keys(dealLabels) as DealType[]).map((key) => <option key={key} value={key}>{dealLabels[key]}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="rent-owner" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">Registration ownership</label>
              <select id="rent-owner" value={owner} onChange={(e) => setOwner(e.target.value as OwnerType)} className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
                {(Object.keys(ownerLabels) as OwnerType[]).map((key) => <option key={key} value={key}>{ownerLabels[key]}</option>)}
              </select>
            </div>
            <ToolNumberField id="purchase-price" label="Home purchase price" value={purchasePriceL} onChange={setPurchasePriceL} min={15} max={500} suffix="₹ lakh" step={1} />
            <ToolNumberField id="monthly-rent" label="Comparable monthly rent" value={monthlyRentRs} onChange={setMonthlyRentRs} min={0} max={10000000} suffix="₹ / month" step={1000} />
            <ToolNumberField id="comparison-years" label="How long will you stay?" value={comparisonYears} onChange={setComparisonYears} min={1} max={35} suffix="years" />
            <ToolNumberField id="down-payment" label="Down payment" value={downPaymentPct} onChange={setDownPaymentPct} min={10} max={90} suffix="%" step={1} />
            <ToolNumberField id="loan-rate" label="Home loan interest rate" value={loanRatePct} onChange={setLoanRatePct} min={1} max={20} suffix="% p.a." step={0.05} />
            <ToolNumberField id="loan-tenure" label="Loan tenure" value={loanTenureYrs} onChange={setLoanTenureYrs} min={1} max={35} suffix="years" />
          </div>

          <details className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <summary className="cursor-pointer text-sm font-semibold text-slate-800 dark:text-slate-200">Growth &amp; investment assumptions</summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <ToolNumberField id="rent-increase" label="Annual rent increase" value={annualRentIncreasePct} onChange={setAnnualRentIncreasePct} min={0} max={20} suffix="% p.a." step={0.5} />
              <ToolNumberField id="home-appreciation" label="Annual home value growth" value={annualHomeAppreciationPct} onChange={setAnnualHomeAppreciationPct} min={-10} max={20} suffix="% p.a." step={0.5} hint="Can be negative; future growth is uncertain." />
              <ToolNumberField id="investment-return" label="Return on money you invest" value={annualInvestmentReturnPct} onChange={setAnnualInvestmentReturnPct} min={0} max={20} suffix="% p.a." step={0.5} />
              <ToolNumberField id="maintenance" label="Annual maintenance estimate" value={annualMaintenancePct} onChange={setAnnualMaintenancePct} min={0} max={10} suffix="% of home value" step={0.1} />
            </div>
          </details>
        </section>

        <section className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/90" aria-labelledby="rent-buy-result">
          <div className={`rounded-2xl p-5 text-white ${buyWins ? 'bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-950' : 'bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950'}`} aria-live="polite">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <TrendingUp className="h-4 w-4" />
              <span>{result.comparisonYears}-Year Net Wealth Verdict</span>
            </div>
            <h2 id="rent-buy-result" className="mt-1.5 text-2xl font-bold tabular-nums">
              {buyWins
                ? `Buying leads by ${formatCompactINR(result.buyAdvantageRs)}`
                : `Renting + SIP leads by ${formatCompactINR(Math.abs(result.buyAdvantageRs))}`}
            </h2>
            <p className="mt-1 text-xs text-slate-300">{formatNetWorthCrossover(result.breakEvenYears, result.comparisonYears)}</p>
          </div>

          <NetWorthTrajectoryChart series={result.yearlySeries} breakEvenYears={result.breakEvenYears} />

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <p className="font-semibold text-emerald-800 dark:text-emerald-300">Buyer Net Position</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">{formatCompactINR(result.buyerNetPositionRs)}</p>
              <p className="mt-0.5 text-slate-600 dark:text-slate-400">Home est: {formatCompactINR(result.futurePropertyValueRs)}</p>
            </div>
            <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
              <p className="font-semibold text-indigo-800 dark:text-indigo-300">Renter SIP Corpus</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">{formatCompactINR(result.renterNetPositionRs)}</p>
              <p className="mt-0.5 text-slate-600 dark:text-slate-400">Total rent: {formatCompactINR(result.totalRentPaidRs)}</p>
            </div>
          </div>

          <dl className="space-y-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
            <div className="flex justify-between gap-4"><dt className="text-slate-600 dark:text-slate-400">All-in home buy cost (price + stamp/reg/GST/MODT)</dt><dd className="font-bold tabular-nums text-slate-900 dark:text-white">{formatCompactINR(result.purchasePriceRs + result.purchaseCostsRs)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-600 dark:text-slate-400">Upfront cash to buy (DP + stamp/GST)</dt><dd className="font-semibold tabular-nums text-slate-900 dark:text-white">{formatRupees(result.upfrontBuyCashRs)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-600 dark:text-slate-400">Estimated monthly EMI</dt><dd className="font-semibold tabular-nums text-slate-900 dark:text-white">{formatRupees(result.emiRs)}/mo</dd></div>
          </dl>

          <Link href="/" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300">
            Open the detailed flat-cost calculator →
          </Link>
        </section>
      </div>
    </div>
  );
}
