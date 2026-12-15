import type { Metadata } from 'next';
import Link from 'next/link';
import { CITY_GUIDES } from '@/data/guides';
import { AdSlot } from '@/components/AdSlot';

export const metadata: Metadata = {
  title: 'City-Wise Stamp Duty, Registration & GST Guides in India (FY 2026–27)',
  description: 'Updated FY 2026–27 stamp duty, registration caps, women buyer rebates, GST metro rules, and MODT guides for Pune, Mumbai, Bengaluru, Hyderabad, Delhi, Gurgaon, Noida & Chennai.',
  alternates: { canonical: '/guides' },
};

export default function GuidesIndexPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">India City-Wise Stamp Duty &amp; GST Guides (FY 2026–27)</h1>
        <p className="text-sm text-slate-600 mt-2">Indicative statutory rates, women-buyer rebates, registration caps, MODT mortgage duty, and worked flat cost examples for major Indian housing markets. Verify current charges with the linked official portals before purchase.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CITY_GUIDES.map((g) => (
          <Link key={g.citySlug} href={`/guides/${g.citySlug}`} className="block rounded-2xl border border-slate-200 bg-white p-5 hover:border-indigo-300 hover:shadow-sm transition space-y-2">
            <div className="text-xs font-semibold text-indigo-600">{g.state}</div>
            <h2 className="text-base font-bold text-slate-900">{g.cityName} Stamp Duty &amp; GST</h2>
            <p className="text-xs text-slate-600 line-clamp-2">{g.stampSummary}</p>
            <div className="text-xs font-semibold text-indigo-700 pt-1">Read {g.cityName} Guide →</div>
          </Link>
        ))}
      </div>

      <AdSlot slot="guides_index_bottom" />
    </main>
  );
}
