import Link from 'next/link';
import FlatCostCalculator from '@/components/FlatCostCalculator';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCard } from '@/components/AffiliateCard';
import { ZONES } from '@/data/zones';
import { CITY_GUIDES } from '@/data/guides';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">India True Flat Cost &amp; Home Loan EMI Calculator</h1>
        <p className="text-sm text-slate-600">Updated for FY 2026–27 State Stamp Duty, Registration Caps, GST, MODT, 18% Brokerage GST, and RBI Dec 2026 Repo Rate (6.00%).</p>
      </header>

      <FlatCostCalculator initialZoneId="pune_pmc" />

      <AdSlot slot="home_below_calc" />
      <AffiliateCard cityName="India" />

      <section className="pt-6 border-t border-slate-200 space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">City-Wise Stamp Duty &amp; GST Guides (FY 2026–27)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {CITY_GUIDES.map((g) => (
            <Link key={g.citySlug} href={`/guides/${g.citySlug}`} className="p-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-xs font-semibold text-slate-800 transition">
              {g.cityName} Stamp Duty &amp; GST →
            </Link>
          ))}
        </div>
      </section>

      <section className="pt-6 border-t border-slate-200 space-y-3">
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
