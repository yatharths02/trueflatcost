import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FlatCostCalculator from '@/components/FlatCostCalculator';
import { ZONES, getZoneByRoute } from '@/data/zones';

export function generateStaticParams() {
  return ZONES.map((z) => ({ city: z.citySlug, locality: z.localitySlug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string; locality: string }> }): Promise<Metadata> {
  const { city, locality } = await params;
  const zone = getZoneByRoute(city, locality);
  if (!zone) return {};
  return {
    title: `${zone.name} Flat Cost, Stamp Duty (${zone.stamp.male}%) & Home Loan EMI Calculator (2026)`,
    description: `Indicative FY 2026–27 ${zone.name} (${zone.state}) stamp duty (${zone.stamp.male}% men / ${zone.stamp.women}% women), registration (${zone.regPct}%), GST, resale brokerage, MODT & home loan EMI estimate.`,
    alternates: { canonical: `/${zone.citySlug}/${zone.localitySlug}` },
  };
}

export default async function LocalityPage({ params }: { params: Promise<{ city: string; locality: string }> }) {
  const { city, locality } = await params;
  const zone = getZoneByRoute(city, locality);
  if (!zone) notFound();

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is the stamp duty in ${zone.name} in 2026?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${zone.name} (${zone.state}) stamp duty is ${zone.stamp.male}% for men and ${zone.stamp.women}% for women-only registration, with ${zone.regPct}% registration fee. ${zone.caveat}`,
        },
      },
    ],
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
        <Link href="/" className="hover:underline">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#locality-calculators" className="hover:underline">City &amp; locality calculators</Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-800">{zone.name}</span>
      </nav>
      <header className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{zone.name} Flat Cost &amp; EMI Calculator (2026)</h1>
        <p className="text-sm text-slate-600">{zone.caveat}</p>
      </header>
      <FlatCostCalculator initialZoneId={zone.id} />
    </main>
  );
}
