import type { Metadata } from 'next';
import Link from 'next/link';
import AffordabilityCalculator from '@/components/AffordabilityCalculator';

export const metadata: Metadata = {
  title: 'Home Affordability Calculator for India',
  description: 'Estimate a home-buying budget from monthly income, existing EMIs, down payment, loan rate, tenure, and local purchase costs.',
  alternates: { canonical: '/affordability' },
};

export default function AffordabilityPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-indigo-700">Home</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-slate-700">Home affordability</span>
      </nav>
      <header className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Home planning tool</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Estimate a comfortable home budget</h1>
        <p className="text-base leading-7 text-slate-600">Start with the monthly EMI that fits your income and current debts, then see an indicative property budget and estimated cash needed upfront for your selected location.</p>
      </header>
      <AffordabilityCalculator />
    </main>
  );
}
