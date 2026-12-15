import Link from 'next/link';
import FlatCostCalculator from '@/components/FlatCostCalculator';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCard } from '@/components/AffiliateCard';
import { ZONES } from '@/data/zones';
import { CITY_GUIDES } from '@/data/guides';
import { PROPERTY_TOOLS } from '@/data/tools';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">India True Flat Cost &amp; Home Loan EMI Calculator</h1>
        <p className="text-sm text-slate-600">Updated for FY 2026–27 State Stamp Duty, Registration Caps, GST, MODT, 18% Brokerage GST, and RBI Dec 2026 Repo Rate (6.00%).</p>
      </header>

      <FlatCostCalculator />

      <AdSlot slot="home_below_calc" />
      <AffiliateCard cityName="India" />

      <section id="more-tools" className="scroll-mt-20 space-y-3 border-t border-slate-200 pt-6">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold text-slate-900">More tools for your home decision</h2>
          <p className="mt-1 text-sm text-slate-600">Compare renting, estimate a comfortable budget, or quickly check a home-loan EMI.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {PROPERTY_TOOLS.map((tool) => (
            <Link key={tool.href} href={tool.href} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:shadow-sm">
              <h3 className="font-semibold text-slate-900">{tool.title}</h3>
              <p className="mt-1 text-sm leading-5 text-slate-600">{tool.description}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-indigo-700">{tool.action} →</span>
            </Link>
          ))}
        </div>
        <Link href="/tools" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-indigo-700 hover:text-indigo-900">Browse all planning tools →</Link>
      </section>

      <section id="city-guides" className="pt-6 border-t border-slate-200 space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">City-Wise Stamp Duty &amp; GST Guides (FY 2026–27)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {CITY_GUIDES.map((g) => (
            <Link key={g.citySlug} href={`/guides/${g.citySlug}`} className="p-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-xs font-semibold text-slate-800 transition">
              {g.cityName} Stamp Duty &amp; GST →
            </Link>
          ))}
        </div>
      </section>

      <section id="locality-calculators" className="pt-6 border-t border-slate-200 space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">City &amp; Locality Calculators</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {ZONES.map((z) => (
            <Link key={z.id} href={`/${z.citySlug}/${z.localitySlug}`} className="p-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-xs font-semibold text-slate-800 transition">
              {z.name} ({z.state}) →
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
