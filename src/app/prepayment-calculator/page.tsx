import type { Metadata } from 'next';
import Link from 'next/link';
import LoanEmiCalculator from '@/components/LoanEmiCalculator';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCard } from '@/components/AffiliateCard';

export const metadata: Metadata = {
  title: 'Home Loan Prepayment & Interest-Saver Calculator (India FY 2026–27)',
  description: 'Calculate how extra monthly EMIs or annual lump-sum prepayments slash lakhs in home loan interest and cut years off your tenure in India.',
  alternates: { canonical: '/prepayment-calculator' },
};

export default function PrepaymentCalculatorPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/tools" className="hover:text-emerald-600 dark:hover:text-emerald-400">Planning tools</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-slate-800 dark:text-slate-200">Prepayment calculator</span>
      </nav>

      <header className="max-w-3xl space-y-2.5">
        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
          Zero Prepayment Penalty on Floating-Rate Home Loans (RBI Norm)
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Home Loan Prepayment &amp; Interest-Saver Calculator
        </h1>
        <p className="text-sm sm:text-base leading-6 text-slate-600 dark:text-slate-400">
          Test paying 1 extra EMI a year, adding a Diwali bonus lump sum, or topping up your monthly EMI to see exact lakhs saved and years cut off your loan.
        </p>
      </header>

      <LoanEmiCalculator />

      <AdSlot slot="prepay_below_calc" />
      <AffiliateCard cityName="India" />
    </main>
  );
}
