'use client';

import { useMemo, useState } from 'react';
import { calculateLoanSummary } from '@/lib/loan-summary';
import { ToolNumberField } from '@/components/ToolNumberField';

function readDraft(value: string, fallback: number): number {
  if (value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatRupees(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

export default function LoanEmiCalculator() {
  const [amountL, setAmountL] = useState('50');
  const [ratePct, setRatePct] = useState('8.5');
  const [tenureYrs, setTenureYrs] = useState('20');
  const result = useMemo(
    () => calculateLoanSummary(readDraft(amountL, 50), readDraft(ratePct, 8.5), readDraft(tenureYrs, 20)),
    [amountL, ratePct, tenureYrs],
  );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7" aria-labelledby="emi-inputs">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Quick home loan estimate</p>
          <h2 id="emi-inputs" className="mt-1 text-xl font-bold text-slate-900">Loan details</h2>
          <p className="mt-1 text-sm text-slate-600">Change the amount, rate, or tenure to see how the monthly payment changes.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ToolNumberField id="emi-loan-amount" label="Loan amount" value={amountL} onChange={setAmountL} min={0} max={500} suffix="₹ lakh" step={1} />
          <ToolNumberField id="emi-interest-rate" label="Annual interest rate" value={ratePct} onChange={setRatePct} min={0} max={30} suffix="% p.a." step={0.05} />
          <ToolNumberField id="emi-tenure" label="Loan tenure" value={tenureYrs} onChange={setTenureYrs} min={1} max={35} suffix="years" />
        </div>
      </section>
      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-20 lg:col-span-5" aria-labelledby="emi-result">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Estimated repayment</p>
          <h2 id="emi-result" className="mt-1 text-xl font-bold text-slate-900">Home loan EMI</h2>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4" aria-live="polite">
          <p className="text-sm font-semibold text-slate-700">Monthly payment</p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-slate-950">{formatRupees(result.emiRs)}</p>
        </div>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Principal</dt><dd className="font-semibold tabular-nums">{formatRupees(result.principalRs)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-600">Total interest</dt><dd className="font-semibold tabular-nums">{formatRupees(result.totalInterestRs)}</dd></div>
          <div className="flex justify-between gap-4 border-t border-slate-200 pt-3"><dt className="font-semibold text-slate-700">Total repayment</dt><dd className="font-bold tabular-nums">{formatRupees(result.totalPaymentRs)}</dd></div>
        </dl>
        <p className="text-xs leading-5 text-slate-500">Estimate assumes the interest rate stays constant for the full tenure. Actual EMI and total interest may change with lender terms, rate resets, fees, and repayment schedule.</p>
      </section>
    </div>
  );
}
