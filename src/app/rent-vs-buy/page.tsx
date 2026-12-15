import type { Metadata } from 'next';
import Link from 'next/link';
import RentVsBuyCalculator from '@/components/RentVsBuyCalculator';

export const metadata: Metadata = {
  title: 'Rent vs Buy Calculator for India',
  description: 'Compare renting and investing with buying a home in India. Adjust rent, home price, loan, appreciation, maintenance, and investment assumptions.',
  alternates: { canonical: '/rent-vs-buy' },
};

export default function RentVsBuyPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-indigo-700">Home</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-slate-700">Rent vs Buy</span>
      </nav>
      <header className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Home planning tool</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Should you rent or buy a home?</h1>
        <p className="text-base leading-7 text-slate-600">Compare an estimated home-buying outcome with renting and investing the money you keep. Use assumptions that fit your plans; neither path is guaranteed to outperform.</p>
      </header>
      <RentVsBuyCalculator />
    </main>
  );
}
