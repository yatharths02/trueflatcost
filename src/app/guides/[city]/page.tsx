import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CITY_GUIDES, getGuideByCity } from '@/data/guides';
import { AdSlot } from '@/components/AdSlot';
import { AffiliateCard } from '@/components/AffiliateCard';
import { getSiteUrl } from '@/lib/site-url';

export function generateStaticParams() {
  return CITY_GUIDES.map((g) => ({ city: g.citySlug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const g = getGuideByCity(city);
  if (!g) return {};
  return {
    title: g.title,
    description: g.metaDescription,
    alternates: { canonical: `/guides/${g.citySlug}` },
    openGraph: {
      title: g.title,
      description: g.metaDescription,
      type: 'article',
    },
  };
}

export default async function CityGuidePage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const g = getGuideByCity(city);
  if (!g) notFound();

  const baseUrl = getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: g.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Calculator', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'City Guides', item: `${baseUrl}/guides` },
      { '@type': 'ListItem', position: 3, name: g.cityName, item: `${baseUrl}/guides/${g.citySlug}` },
    ],
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-10 space-y-6 text-sm text-slate-700">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <nav className="text-xs text-slate-500 flex items-center gap-1.5">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/guides" className="hover:underline">City Guides</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium">{g.cityName}</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{g.title}</h1>
        <p className="text-slate-600">{g.metaDescription}</p>
        <div className="pt-1">
          <Link href={g.calcPath} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition">
            Open Live {g.cityName} Flat Cost &amp; EMI Calculator →
          </Link>
        </div>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <h2 className="text-base font-bold text-slate-900">At-a-Glance Statutory Rates ({g.state})</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <dt className="font-semibold text-slate-500">Stamp Duty</dt>
            <dd className="font-bold text-slate-900 mt-1">{g.stampSummary}</dd>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <dt className="font-semibold text-slate-500">Registration Fee</dt>
            <dd className="font-bold text-slate-900 mt-1">{g.regSummary}</dd>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <dt className="font-semibold text-slate-500">GST Rule</dt>
            <dd className="font-bold text-slate-900 mt-1">{g.gstSummary}</dd>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <dt className="font-semibold text-slate-500">Home Loan MODT</dt>
            <dd className="font-bold text-slate-900 mt-1">{g.modtSummary}</dd>
          </div>
        </dl>
      </section>

      <AdSlot slot={`guide_${g.citySlug}_mid`} />

      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <h2 className="text-base font-bold text-slate-900">Worked Example: {g.samplePriceLabel}</h2>
        <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
          {g.sampleBreakdown.map((row) => (
            <div key={row.item} className="px-3.5 py-2.5 flex justify-between gap-3 bg-white">
              <span>{row.item}</span>
              <span className="font-bold text-slate-900 tabular-nums shrink-0">{row.amount}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-base font-bold text-slate-900">Key Rules {g.cityName} Buyers Must Check</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
          {g.keyRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
        <p className="text-xs text-slate-500 pt-1">
          Official Government Portal:{' '}
          <a href={g.portalUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-medium">{g.portalName}</a>
        </p>
      </section>

      <AffiliateCard cityName={g.cityName} />

      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-2.5">
          {g.faqs.map((f) => (
            <div key={f.q} className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{f.q}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
