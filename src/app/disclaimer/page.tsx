import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer & No-Guarantee Policy | TrueFlatCost India',
  description: 'Important statutory verification, RBI home loan benchmark, TDS, and affiliate disclosure disclaimers for TrueFlatCost India.',
  alternates: { canonical: '/disclaimer' },
};

export default function DisclaimerPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-6 text-sm text-slate-700 leading-relaxed">
      <h1 className="text-2xl font-bold text-slate-900">Disclaimer &amp; No-Guarantee Policy</h1>
      <p className="text-xs text-slate-500">Last updated: December 2026</p>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">1. Educational Estimates Only (Not Legal or Tax Advice)</h2>
        <p>All stamp duty, registration, local body cess, GST, MODT, Section 194-IA TDS, and EMI calculations are indicative educational estimates. State stamp acts, municipal notifications, and Ready Reckoner / Circle Rates change periodically. Always verify exact payable duties on your official State IGR portal or Sub-Registrar Office (SRO) before purchasing e-stamps or executing an Agreement for Sale.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">2. No Guarantee of Home Loan Sanction or Interest Rate</h2>
        <p>Displayed home loan interest rates reflect public post-December 2026 RBI 6.00% repo benchmarks. Final sanction, interest rate, processing fee, and Loan-to-Value (LTV) ratio depend solely on lender underwriting, your credit score, income profile, and property legal/technical clearance.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">3. Affiliate &amp; Sponsorship Disclosure</h2>
        <p>TrueFlatCost India is free to use. We may earn advertising revenue via Google AdSense and partner referral fees from sponsored links to home loan, credit score, or home interior partners—at zero extra cost to users.</p>
      </section>
    </main>
  );
}
