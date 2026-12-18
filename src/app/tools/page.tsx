import type { Metadata } from 'next';
import Link from 'next/link';
import { Calculator, Flame, Home, TrendingUp, Wallet } from 'lucide-react';
import { PROPERTY_TOOLS } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Home-Buying Planning Tools for India',
  description: 'Explore free home-buying tools for India: rent vs buy comparison, loan prepayment saver, home affordability, loan EMI, and location-specific flat costs.',
  alternates: { canonical: '/tools' },
};

const iconMap: Record<string, typeof Calculator> = {
  '/rent-vs-buy': TrendingUp,
  '/prepayment-calculator': Flame,
  '/affordability': Wallet,
  '/emi-calculator': Calculator,
};

export default function ToolsPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">Home</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-slate-700 dark:text-slate-200">Planning tools</span>
      </nav>
      <header className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Plan with clarity</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">Home-buying planning tools</h1>
        <p className="text-base leading-7 text-slate-600 dark:text-slate-400">Compare buying vs. renting, simulate loan prepayments, estimate your safe budget, and uncover true all-in flat costs.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PROPERTY_TOOLS.map((tool) => {
          const Icon = iconMap[tool.href] ?? Calculator;
          return (
            <Link key={tool.href} href={tool.href} className="group rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech transition hover:-translate-y-0.5 hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-emerald-500/60">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-950/60 dark:text-emerald-400">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-3.5 text-lg font-bold text-slate-900 dark:text-white">{tool.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{tool.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-emerald-700 dark:text-emerald-400">{tool.action} →</span>
            </Link>
          );
        })}
        <Link href="/" className="group rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech transition hover:-translate-y-0.5 hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-emerald-500/60">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950/60 dark:text-indigo-400">
            <Home className="h-5 w-5" />
          </span>
          <h2 className="mt-3.5 text-lg font-bold text-slate-900 dark:text-white">Flat purchase costs</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">Estimate stamp duty, registration, GST, loan costs, and upfront cash for your exact locality.</p>
          <span className="mt-4 inline-block text-sm font-semibold text-indigo-700 dark:text-indigo-400">Open flat-cost calculator →</span>
        </Link>
      </div>
      <p className="max-w-3xl text-xs leading-5 text-slate-500 dark:text-slate-400">All outputs are indicative estimates for planning, not financial, tax, or legal advice. Verify local charges with the relevant authorities and lenders.</p>
    </main>
  );
}
