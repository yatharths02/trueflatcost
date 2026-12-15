import type { Metadata } from 'next';
import Link from 'next/link';
import { PROPERTY_TOOLS } from '@/data/tools';

export const metadata: Metadata = {
  title: 'Home-Buying Planning Tools for India',
  description: 'Explore free home-buying tools for India: rent vs buy comparison, home affordability, loan EMI, and location-specific flat costs.',
  alternates: { canonical: '/tools' },
};

export default function ToolsPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-indigo-700">Home</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-slate-700">Planning tools</span>
      </nav>
      <header className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Plan with clarity</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Home-buying planning tools</h1>
        <p className="text-base leading-7 text-slate-600">Compare the big decisions, estimate your budget, and understand the costs before choosing a property.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PROPERTY_TOOLS.map((tool) => (
          <Link key={tool.href} href={tool.href} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">{tool.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{tool.description}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-indigo-700">{tool.action} →</span>
          </Link>
        ))}
        <Link href="/" className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Flat purchase costs</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Estimate stamp duty, registration, GST, loan costs, and upfront cash for your location.</p>
          <span className="mt-4 inline-block text-sm font-semibold text-indigo-700">Open flat-cost calculator →</span>
        </Link>
      </div>
      <p className="max-w-3xl text-xs leading-5 text-slate-500">All outputs are indicative estimates for planning, not financial, tax, or legal advice. Verify local charges with the relevant authorities and lenders.</p>
    </main>
  );
}
