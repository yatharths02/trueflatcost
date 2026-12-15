'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ZONES, type DealType, type OwnerType } from '@/data/zones';
import { calculateAffordability } from '@/lib/affordability';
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

export default function AffordabilityCalculator() {
  const [zoneId, setZoneId] = useState('pune_pmc');
  const [deal, setDeal] = useState<DealType>('ready_builder');
  const [owner, setOwner] = useState<OwnerType>('male');
  const [monthlyIncomeRs, setMonthlyIncomeRs] = useState('250000');
  const [existingMonthlyDebtRs, setExistingMonthlyDebtRs] = useState('0');
  const [debtToIncomePct, setDebtToIncomePct] = useState('40');
  const [downPaymentPct, setDownPaymentPct] = useState('20');
  const [loanRatePct, setLoanRatePct] = useState('8.25');
  const [loanTenureYrs, setLoanTenureYrs] = useState('20');
  const zone = ZONES.find((item) => item.id === zoneId) ?? ZONES[0];

  const result = useMemo(() => calculateAffordability({
    zone,
    deal,
    owner,
    monthlyIncomeRs: readDraft(monthlyIncomeRs, 250000),
    existingMonthlyDebtRs: readDraft(existingMonthlyDebtRs, 0),
    debtToIncomePct: readDraft(debtToIncomePct, 40),
    downPaymentPct: readDraft(downPaymentPct, 20),
    loanRatePct: readDraft(loanRatePct, 8.25),
    loanTenureYrs: readDraft(loanTenureYrs, 20),
  }), [zone, deal, owner, monthlyIncomeRs, existingMonthlyDebtRs, debtToIncomePct, downPaymentPct, loanRatePct, loanTenureYrs]);

  const priceInRupees = result.maximumPurchasePriceL * 100000;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7" aria-labelledby="affordability-inputs">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Start with a comfortable EMI</p>
          <h2 id="affordability-inputs" className="mt-1 text-xl font-bold text-slate-900">Your income and loan assumptions</h2>
          <p className="mt-1 text-sm text-slate-600">The debt-to-income limit is an editable planning assumption, not a lender approval rule.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ToolNumberField id="monthly-income" label="Monthly take-home income" value={monthlyIncomeRs} onChange={setMonthlyIncomeRs} min={0} max={100000000} suffix="₹ / month" step={5000} />
          <ToolNumberField id="existing-debt" label="Existing monthly EMIs and debt" value={existingMonthlyDebtRs} onChange={setExistingMonthlyDebtRs} min={0} max={100000000} suffix="₹ / month" step={1000} />
          <ToolNumberField id="dti-limit" label="Maximum share of income for all EMIs" value={debtToIncomePct} onChange={setDebtToIncomePct} min={10} max={60} suffix="%" step={1} hint="Reduce this to leave more room for other expenses." />
          <ToolNumberField id="affordability-down-payment" label="Available down payment" value={downPaymentPct} onChange={setDownPaymentPct} min={10} max={90} suffix="%" step={1} />
          <ToolNumberField id="affordability-rate" label="Home loan interest rate" value={loanRatePct} onChange={setLoanRatePct} min={1} max={20} suffix="% p.a." step={0.05} />
          <ToolNumberField id="affordability-tenure" label="Loan tenure" value={loanTenureYrs} onChange={setLoanTenureYrs} min={1} max={35} suffix="years" />
          <div>
            <label htmlFor="affordability-zone" className="mb-1.5 block text-sm font-semibold text-slate-800">City &amp; local zone</label>
            <select id="affordability-zone" value={zoneId} onChange={(event) => setZoneId(event.target.value)} className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
              {ZONES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="affordability-deal" className="mb-1.5 block text-sm font-semibold text-slate-800">Property type</label>
            <select id="affordability-deal" value={deal} onChange={(event) => setDeal(event.target.value as DealType)} className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
              <option value="ready_builder">Ready to move</option>
              <option value="uc">Under construction</option>
              <option value="resale">Resale</option>
            </select>
          </div>
          <div>
            <label htmlFor="affordability-owner" className="mb-1.5 block text-sm font-semibold text-slate-800">Registration ownership</label>
            <select id="affordability-owner" value={owner} onChange={(event) => setOwner(event.target.value as OwnerType)} className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
              <option value="male">Man</option>
              <option value="women">Woman</option>
              <option value="joint">Joint owners</option>
            </select>
          </div>
        </div>

        <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">{zone.caveat}</p>
      </section>

      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-20 lg:col-span-5" aria-labelledby="affordability-result">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Indicative planning estimate</p>
          <h2 id="affordability-result" className="mt-1 text-xl font-bold text-slate-900">A possible home-buying budget</h2>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4" aria-live="polite">
          <p className="text-sm font-semibold text-slate-700">Estimated maximum property price</p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-slate-950">{formatCompactINR(priceInRupees)}</p>
          {result.priceCapApplied && <p className="mt-1 text-xs text-slate-600">The estimate reached the calculator’s ₹5 Cr input limit.</p>}
        </div>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Comfortable EMI ceiling</dt><dd className="font-semibold tabular-nums">{formatRupees(result.affordableEmiRs)} / mo</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Estimated loan amount</dt><dd className="font-semibold tabular-nums">{formatCompactINR(result.estimatedLoanRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Estimated EMI at this price</dt><dd className="font-semibold tabular-nums">{formatRupees(result.estimatedMonthlyEmiRs)} / mo</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Down payment used</dt><dd className="font-semibold tabular-nums">{result.effectiveDownPaymentPct}%</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Estimated cash needed upfront</dt><dd className="font-semibold tabular-nums">{formatCompactINR(result.estimatedUpfrontCashRs)}</dd></div>
          <div className="flex justify-between gap-4 border-t border-slate-200 pt-3"><dt className="font-semibold text-slate-700">Property plus purchase costs</dt><dd className="font-bold tabular-nums">{formatCompactINR(result.estimatedAllInCostRs)}</dd></div>
        </dl>
        <p className="text-xs leading-5 text-slate-500">This is not a loan offer or sanction amount. Lenders assess credit history, income stability, age, property, existing obligations, and their own eligibility policies. Purchase costs are estimates; verify local charges before committing.</p>
        <Link href="/" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-indigo-700 hover:text-indigo-900">Check location-specific purchase costs →</Link>
      </section>
    </div>
  );
}
