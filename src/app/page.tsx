import Link from 'next/link';
import { Calculator, Flame, MapPin, Scale, Sparkles, TrendingUp, Wallet } from 'lucide-react';
import FlatCostCalculator from '@/components/FlatCostCalculator';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCard } from '@/components/AffiliateCard';
import { ZONES } from '@/data/zones';
import { CITY_GUIDES } from '@/data/guides';
import { PROPERTY_TOOLS } from '@/data/tools';

const toolIcons: Record<string, typeof Calculator> = {
  '/rent-vs-buy': TrendingUp,
  '/prepayment-calculator': Flame,
  '/affordability': Wallet,
  '/emi-calculator': Calculator,
};

const marketTicker = [
  { label: 'RBI Repo Rate', value: '6.00%' },
  { label: 'Pune PMC / PCMC', value: '7% M · 6% W' },
  { label: 'Mumbai BMC', value: '6% M · 5% W' },
  { label: 'Gurgaon MCG', value: '7% M · 5% W' },
  { label: 'Affordable GST (≤ ₹45L)', value: '1%' },
];

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 sm:py-10 space-y-10">
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm dark:border-emerald-800/70 dark:bg-emerald-950/70 dark:text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" /> FY 2026–27 Verified Indian Real Estate Engine
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> 17 Sub-Jurisdictions · 68 Localities
          </span>
        </div>

        <div className="max-w-3xl space-y-3">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.1]">
            Know the{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-indigo-600 bg-clip-text text-transparent dark:from-emerald-400 dark:via-cyan-400 dark:to-violet-400">
              True Cost
            </span>{' '}
            of Any Flat in India.
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Don&apos;t get blindsided by hidden stamp duty, registration caps, 1% vs. 5% GST, MODT, or 20-year bank interest. Simulate exact locality rates, compare PMC vs. PMRDA, and visualize every rupee live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {marketTicker.map((item) => (
            <div key={item.label} className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/90 px-3.5 py-2 text-xs shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
              <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
              <span className="font-bold tabular-nums text-slate-900 dark:text-emerald-300">{item.value}</span>
            </div>
          ))}
        </div>
      </header>

      <FlatCostCalculator />

      <AdSlot slot="home_below_calc" />
      <AffiliateCard cityName="India" />

      <section id="more-tools" className="scroll-mt-20 space-y-4 border-t border-slate-200/80 pt-8 dark:border-slate-800">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Interactive Home-Buying Suite</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Compare renting vs. buying with crossover curves, slash loan interest with prepayments, or map your safe monthly EMI budget.</p>
          </div>
          <Link href="/tools" className="inline-flex min-h-[40px] items-center text-sm font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-400">
            Browse all planning tools →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_TOOLS.map((tool) => {
            const Icon = toolIcons[tool.href] ?? Scale;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-3xl border border-slate-200/90 bg-white p-5 shadow-fintech transition hover:-translate-y-0.5 hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-emerald-500/60"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-950/60 dark:text-emerald-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3.5 font-bold text-slate-900 dark:text-white">{tool.title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">{tool.description}</p>
                <span className="mt-3.5 inline-block text-xs font-semibold text-emerald-700 dark:text-emerald-400">{tool.action} →</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="city-guides" className="pt-8 border-t border-slate-200/80 space-y-3 dark:border-slate-800">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">City-Wise Stamp Duty &amp; GST Guides (FY 2026–27)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {CITY_GUIDES.map((g) => (
            <Link key={g.citySlug} href={`/guides/${g.citySlug}`} className="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-400 text-xs font-semibold text-slate-800 shadow-sm transition dark:bg-slate-900/90 dark:border-slate-800 dark:text-slate-200 dark:hover:border-emerald-500/60">
              {g.cityName} Stamp Duty &amp; GST →
            </Link>
          ))}
        </div>
      </section>

      <section id="locality-calculators" className="pt-8 border-t border-slate-200/80 space-y-3 dark:border-slate-800">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">City &amp; Locality Calculators</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {ZONES.map((z) => (
            <Link key={z.id} href={`/${z.citySlug}/${z.localitySlug}`} className="p-3.5 rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-400 text-xs font-semibold text-slate-800 shadow-sm transition dark:bg-slate-900/90 dark:border-slate-800 dark:text-slate-200 dark:hover:border-emerald-500/60">
              {z.name} ({z.state}) →
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
