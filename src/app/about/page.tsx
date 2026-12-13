import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About & Calculation Methodology | TrueFlatCost India',
  description: 'How TrueFlatCost India calculates true all-in flat purchase cost: statutory stamp duty, registration caps, GST metro rules, MODT, and RBI LTV limits.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-6 text-sm text-slate-700 leading-relaxed">
      <h1 className="text-2xl font-bold text-slate-900">About TrueFlatCost India</h1>
      <p>Most Indian real-estate calculators only show basic stamp duty or a generic EMI—leaving home buyers blindsided by ₹8–₹20 lakh in hidden costs at possession: GST on under-construction flats, parking &amp; floor-rise charges, state MODT mortgage duty, 18% GST on resale brokerage, and RBI Loan-to-Value (LTV) down-payment limits.</p>
      <p>We built TrueFlatCost India to put every statutory tax, bank charge, and builder extra on a single transparent mobile receipt across Pune, Mumbai, Bengaluru, Hyderabad, Delhi NCR, and Chennai.</p>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">Our Data &amp; Verification Standards (FY 2026–27)</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Stamp Duty &amp; Registration:</strong> Sourced from official State IGR portals (IGR Maharashtra, Kaveri Karnataka, IGRS Telangana, DORIS Delhi, Jamabandi Haryana, IGRS UP, TNREGINET).</li>
          <li><strong>GST Rules:</strong> Applies 5% standard / 1% affordable housing caps correctly—60 sqm carpet area for the 6 notified GST metros (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Kolkata) and 90 sqm for non-metros like Pune.</li>
          <li><strong>RBI Home Loan Guardrails:</strong> Incorporates the 4 December 2026 RBI 6.00% repo benchmark, RBI LTV caps (90% ≤₹30L, 80% ₹30L–₹75L, 75% &gt;₹75L), and 0% floating-rate prepayment penalty rules effective 1 January 2026.</li>
        </ul>
      </section>

      <div className="pt-2 flex flex-wrap gap-3">
        <Link href="/" className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700">Open Calculator</Link>
        <Link href="/guides" className="px-4 py-2 rounded-xl border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-50">Browse City Guides</Link>
        <Link href="/feedback" className="px-4 py-2 rounded-xl border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-50">Report a Rate Update</Link>
      </div>
    </main>
  );
}
