import type { Metadata } from 'next';
import Link from 'next/link';
import LoanEmiCalculator from '@/components/LoanEmiCalculator';

export const metadata: Metadata = {
  title: 'Home Loan EMI Calculator for India',
  description: 'Estimate monthly home loan EMI, total repayment, and interest from the loan amount, annual rate, and tenure.',
  alternates: { canonical: '/emi-calculator' },
};

export default function EmiCalculatorPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-indigo-700">Home</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-slate-700">Home loan EMI</span>
      </nav>
      <header className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Home planning tool</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Home loan EMI calculator</h1>
        <p className="text-base leading-7 text-slate-600">Estimate the monthly payment and total interest for a home loan. For a complete purchase estimate, include your location-specific duties and fees in the flat-cost calculator.</p>
      </header>
      <LoanEmiCalculator />
    </main>
  );
}
