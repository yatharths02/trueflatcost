'use client';

import { useMemo, useState } from 'react';
import { Flame, Sparkles } from 'lucide-react';
import { calculateAmortizationSchedule, calculateLoanSummary } from '@/lib/loan-summary';
import { formatCompactINR } from '@/lib/format-money';
import { ToolNumberField } from '@/components/ToolNumberField';
import { AmortizationBarChart, InteractiveDonutChart } from '@/components/charts/FinanceCharts';

function readDraft(value: string, fallback: number): number {
  if (value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatRupees(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

function formatMonthsSaved(months: number): string {
  if (months <= 0) return '0 months';
  const yrs = Math.floor(months / 12);
  const rem = months % 12;
  if (yrs === 0) return `${rem} mo${rem === 1 ? '' : 's'}`;
  if (rem === 0) return `${yrs} yr${yrs === 1 ? '' : 's'}`;
  return `${yrs}y ${rem}m`;
}

export default function LoanEmiCalculator() {
  const [amountL, setAmountL] = useState('50');
  const [ratePct, setRatePct] = useState('8.5');
  const [tenureYrs, setTenureYrs] = useState('20');
  const [extraMonthlyRs, setExtraMonthlyRs] = useState('0');
  const [annualLumpSumRs, setAnnualLumpSumRs] = useState('0');

  const safeAmountL = readDraft(amountL, 50);
  const safeRatePct = readDraft(ratePct, 8.5);
  const safeTenureYrs = readDraft(tenureYrs, 20);
  const safeExtraMonthly = readDraft(extraMonthlyRs, 0);
  const safeAnnualLump = readDraft(annualLumpSumRs, 0);

  const result = useMemo(
    () => calculateLoanSummary(safeAmountL, safeRatePct, safeTenureYrs),
    [safeAmountL, safeRatePct, safeTenureYrs],
  );

  const amortization = useMemo(
    () => calculateAmortizationSchedule(safeAmountL, safeRatePct, safeTenureYrs, safeExtraMonthly, safeAnnualLump),
    [safeAmountL, safeRatePct, safeTenureYrs, safeExtraMonthly, safeAnnualLump],
  );

  const hasPrepayment = safeExtraMonthly > 0 || safeAnnualLump > 0;

  return (
    <div className="space-y-6">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <section className="space-y-6 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/90" aria-labelledby="emi-inputs">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Home loan &amp; prepayment lab</p>
            <h2 id="emi-inputs" className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Loan details</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Adjust amount, rate, tenure, or test extra prepayments to slash total interest.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <ToolNumberField id="emi-loan-amount" label="Loan amount" value={amountL} onChange={setAmountL} min={0} max={500} suffix="₹ lakh" step={1} />
            <ToolNumberField id="emi-interest-rate" label="Annual interest rate" value={ratePct} onChange={setRatePct} min={0} max={30} suffix="% p.a." step={0.05} />
            <ToolNumberField id="emi-tenure" label="Loan tenure" value={tenureYrs} onChange={setTenureYrs} min={1} max={35} suffix="years" />
          </div>

          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 space-y-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Prepayment Booster (Optional)</h3>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <button type="button" onClick={() => setAnnualLumpSumRs(String(Math.round(result.emiRs)))} className="rounded-lg bg-white px-2.5 py-1 font-semibold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100 dark:bg-slate-900 dark:text-emerald-300 dark:ring-emerald-800">
                  +1 Extra EMI/yr
                </button>
                <button type="button" onClick={() => setAnnualLumpSumRs('100000')} className="rounded-lg bg-white px-2.5 py-1 font-semibold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100 dark:bg-slate-900 dark:text-emerald-300 dark:ring-emerald-800">
                  +₹1L/yr
                </button>
                <button type="button" onClick={() => { setExtraMonthlyRs('0'); setAnnualLumpSumRs('0'); }} className="rounded-lg bg-white px-2 py-1 font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700">
                  Reset
                </button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <ToolNumberField id="emi-extra-monthly" label="Extra monthly payment" value={extraMonthlyRs} onChange={setExtraMonthlyRs} min={0} max={1000000} suffix="₹ / mo" step={1000} />
              <ToolNumberField id="emi-annual-lump" label="Annual lump-sum prepay" value={annualLumpSumRs} onChange={setAnnualLumpSumRs} min={0} max={10000000} suffix="₹ / yr" step={25000} />
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/90" aria-labelledby="emi-result">
          <div className="rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-5 text-white" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Monthly payment</p>
            <h2 id="emi-result" className="sr-only">Home loan EMI</h2>
            <p className="mt-1 text-3xl font-bold tabular-nums">{formatRupees(result.emiRs)}</p>
            {hasPrepayment && amortization.interestSavedRs > 0 && (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-500/20 px-3 py-2 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/30">
                <Sparkles className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>
                  Prepayment saves <strong>{formatCompactINR(amortization.interestSavedRs)}</strong> in interest &amp; cuts tenure by <strong>{formatMonthsSaved(amortization.monthsSaved)}</strong>!
                </span>
              </div>
            )}
          </div>

          <InteractiveDonutChart
            segments={[
              { id: 'principal', label: 'Loan Principal', value: result.principalRs, color: '#10b981' },
              { id: 'interest', label: hasPrepayment ? 'Interest (After Prepay)' : 'Total Interest', value: hasPrepayment ? amortization.prepaidTotalInterestRs : result.totalInterestRs, color: '#f59e0b' },
              ...(hasPrepayment && amortization.interestSavedRs > 0
                ? [{ id: 'saved', label: 'Interest Saved!', value: amortization.interestSavedRs, color: '#0ea5e9' }]
                : []),
            ]}
            centerLabel="Total Outflow"
            centerValue={formatCompactINR(result.principalRs + (hasPrepayment ? amortization.prepaidTotalInterestRs : result.totalInterestRs))}
          />

          <dl className="space-y-2.5 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
            <div className="flex justify-between gap-4"><dt className="text-slate-600 dark:text-slate-400">Principal</dt><dd className="font-semibold tabular-nums text-slate-900 dark:text-white">{formatRupees(result.principalRs)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-600 dark:text-slate-400">Total interest</dt><dd className="font-semibold tabular-nums text-slate-900 dark:text-white">{formatRupees(hasPrepayment ? amortization.prepaidTotalInterestRs : result.totalInterestRs)}</dd></div>
            <div className="flex justify-between gap-4 border-t border-slate-200 pt-2.5 dark:border-slate-800"><dt className="font-semibold text-slate-700 dark:text-slate-200">Total repayment</dt><dd className="font-bold tabular-nums text-slate-900 dark:text-white">{formatRupees(result.principalRs + (hasPrepayment ? amortization.prepaidTotalInterestRs : result.totalInterestRs))}</dd></div>
          </dl>
        </section>
      </div>

      {amortization.schedule.length > 0 && (
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-fintech dark:border-slate-800 dark:bg-slate-900/90">
          <div className="mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Year-by-Year Repayment &amp; Balance Curve</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Hover any year to inspect how much of your EMI goes to bank interest vs. actual home equity.</p>
          </div>
          <AmortizationBarChart schedule={amortization.schedule} />
        </section>
      )}
    </div>
  );
}
