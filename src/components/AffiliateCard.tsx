export function AffiliateCard({ cityName = 'India' }: { cityName?: string }) {
  const loanUrl = process.env.NEXT_PUBLIC_AFFILIATE_LOAN_URL || '';
  const interiorsUrl = process.env.NEXT_PUBLIC_AFFILIATE_INTERIORS_URL || '';

  if (!loanUrl && !interiorsUrl) return null;

  return (
    <section className="my-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="text-sm font-bold text-slate-900">Helpful {cityName} Home-Buyer Resources</h2>
        <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">Partner Links · Sponsored</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {loanUrl && (
          <a
            href={loanUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="block rounded-xl border border-slate-200 bg-white p-3.5 hover:border-indigo-300 transition"
          >
            <div className="font-bold text-slate-900">Check Free CIBIL Score &amp; Compare Home Loans →</div>
            <p className="text-slate-600 mt-1">Compare post-Dec 2026 RBI 6.00% repo home loan rates from top banks before booking.</p>
          </a>
        )}
        {interiorsUrl && (
          <a
            href={interiorsUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="block rounded-xl border border-slate-200 bg-white p-3.5 hover:border-indigo-300 transition"
          >
            <div className="font-bold text-slate-900">Get Modular Kitchen &amp; Home Interior Estimate →</div>
            <p className="text-slate-600 mt-1">Plan your move-in budget accurately for {cityName} 2BHK &amp; 3BHK apartments.</p>
          </a>
        )}
      </div>
    </section>
  );
}
