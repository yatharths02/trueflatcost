'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Wallet } from 'lucide-react';
import { ZONES, type DealType, type OwnerType } from '@/data/zones';
import { calculateAffordability } from '@/lib/affordability';
import { formatCompactINR } from '@/lib/format-money';
import { ToolNumberField } from '@/components/ToolNumberField';
import { InteractiveDonutChart } from '@/components/charts/FinanceCharts';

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

  const safeIncome = readDraft(monthlyIncomeRs, 250000);
  const safeExistingDebt = readDraft(existingMonthlyDebtRs, 0);
  const safeDti = readDraft(debtToIncomePct, 40);

  const result = useMemo(() => calculateAffordability({
    zone,
    deal,
    owner,
    monthlyIncomeRs: safeIncome,
    existingMonthlyDebtRs: safeExistingDebt,
    debtToIncomePct: safeDti,
    downPaymentPct: readDraft(downPaymentPct, 20),
    loanRatePct: readDraft(loanRatePct, 8.25),
    loanTenureYrs: readDraft(loanTenureYrs, 20),
  }), [zone, deal, owner, safeIncome, safeExistingDebt, safeDti, downPaymentPct, loanRatePct, loanTenureYrs]);

  const priceInRupees = result.maximumPurchasePriceL * 100000;
  const remainingCashflowRs = Math.max(0, safeIncome - safeExistingDebt - result.estimatedMonthlyEmiRs);
  const comfortBand = safeDti <= 30
    ? { label: 'Conservative & Safe', tone: 'bg-emerald-500/20 text-emerald-300 ring-emerald-400/30' }
    : safeDti <= 42
      ? { label: 'Balanced FOIR', tone: 'bg-sky-500/20 text-sky-300 ring-sky-400/30' }
      : { label: 'Stretched Budget', tone: 'bg-amber-500/20 text-amber-300 ring-amber-400/30' };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <section className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/90" aria-labelledby="affordability-inputs">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Start with a comfortable EMI</p>
          <h2 id="affordability-inputs" className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Your income and loan assumptions</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">The debt-to-income limit is an editable planning assumption, not a lender approval rule.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ToolNumberField id="monthly-income" label="Monthly take-home income" value={monthlyIncomeRs} onChange={setMonthlyIncomeRs} min={0} max={100000000} suffix="₹ / month" step={5000} />
          <ToolNumberField id="existing-debt" label="Existing monthly EMIs and debt" value={existingMonthlyDebtRs} onChange={setExistingMonthlyDebtRs} min={0} max={100000000} suffix="₹ / month" step={1000} />
          <ToolNumberField id="dti-limit" label="Maximum share of income for all EMIs" value={debtToIncomePct} onChange={setDebtToIncomePct} min={10} max={60} suffix="%" step={1} hint="Reduce this to leave more room for other expenses." />
          <ToolNumberField id="affordability-down-payment" label="Available down payment" value={downPaymentPct} onChange={setDownPaymentPct} min={10} max={90} suffix="%" step={1} />
          <ToolNumberField id="affordability-rate" label="Home loan interest rate" value={loanRatePct} onChange={setLoanRatePct} min={1} max={20} suffix="% p.a." step={0.05} />
          <ToolNumberField id="affordability-tenure" label="Loan tenure" value={loanTenureYrs} onChange={setLoanTenureYrs} min={1} max={35} suffix="years" />
          <div>
            <label htmlFor="affordability-zone" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">City &amp; local zone</label>
            <select id="affordability-zone" value={zoneId} onChange={(e) => setZoneId(e.target.value)} className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
              {ZONES.map((z) => <option key={z.id} value={z.id}>{z.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="affordability-deal" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">Property type</label>
            <select id="affordability-deal" value={deal} onChange={(e) => setDeal(e.target.value as DealType)} className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
              <option value="uc">Under construction</option>
              <option value="ready_builder">Ready to move</option>
              <option value="resale">Resale</option>
            </select>
          </div>
          <div>
            <label htmlFor="affordability-owner" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">Registration ownership</label>
            <select id="affordability-owner" value={owner} onChange={(e) => setOwner(e.target.value as OwnerType)} className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white">
              <option value="male">Man</option>
              <option value="women">Woman</option>
              <option value="joint">Joint owners</option>
            </select>
          </div>
        </div>
      </section>

      <section className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/90" aria-labelledby="affordability-result">
        <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-5 text-white space-y-2" aria-live="polite">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Wallet className="h-4 w-4" /> Max Property Budget
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${comfortBand.tone}`}>
              {comfortBand.label}
            </span>
          </div>
          <h2 id="affordability-result" className="text-3xl font-bold tabular-nums">{formatCompactINR(priceInRupees)}</h2>
          <p className="text-xs text-slate-300">
            Estimated EMI: <strong>{formatRupees(result.estimatedMonthlyEmiRs)}/mo</strong> · Effective down payment: <strong>{result.effectiveDownPaymentPct}%</strong>
          </p>
        </div>

        <InteractiveDonutChart
          segments={[
            { id: 'home_emi', label: 'New Home Loan EMI', value: result.estimatedMonthlyEmiRs, color: '#10b981' },
            { id: 'existing_emi', label: 'Existing EMIs / Debt', value: safeExistingDebt, color: '#f59e0b' },
            { id: 'living', label: 'Remaining Living & SIP', value: remainingCashflowRs, color: '#6366f1' },
          ]}
          centerLabel="Monthly Income"
          centerValue={formatCompactINR(safeIncome)}
        />

        <dl className="space-y-2.5 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
          <div className="flex justify-between gap-4"><dt className="text-slate-600 dark:text-slate-400">Estimated loan amount</dt><dd className="font-semibold tabular-nums text-slate-900 dark:text-white">{formatCompactINR(result.estimatedLoanRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600 dark:text-slate-400">Estimated upfront cash (incl. stamp/GST)</dt><dd className="font-semibold tabular-nums text-slate-900 dark:text-white">{formatCompactINR(result.estimatedUpfrontCashRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600 dark:text-slate-400">Estimated all-in flat cost</dt><dd className="font-bold tabular-nums text-slate-900 dark:text-white">{formatCompactINR(result.estimatedAllInCostRs)}</dd></div>
        </dl>

        <Link href="/" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300">
          Check location-specific purchase costs →
        </Link>
      </section>
    </div>
  );
}
