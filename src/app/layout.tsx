import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import SiteNavigation from '@/components/SiteNavigation';
import { getSiteUrl } from '@/lib/site-url';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });
const siteUrl = getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
const configuredAdsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '';
const adsenseClient = /^ca-pub-(?!0{16}$)\d{16}$/.test(configuredAdsenseClient)
  ? configuredAdsenseClient
  : '';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'India True Flat Cost & Home Loan EMI Calculator (FY 2026–27)',
    template: '%s | TrueFlatCost India',
  },
  description: 'Estimate stamp duty, registration, GST, resale brokerage, MODT, 1% TDS, and home loan EMI across Pune, Mumbai, Bengaluru, Hyderabad, Delhi NCR & Chennai.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'India True Flat Cost & Home Loan EMI Calculator (FY 2026–27)',
    description: 'Indicative all-in flat purchase cost estimates with state stamp duty, GST, MODT, interactive charts, and home loan EMI.',
    url: siteUrl,
    siteName: 'TrueFlatCost India',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'India True Flat Cost & Home Loan EMI Calculator (FY 2026–27)',
    description: 'Stamp duty, registration, GST, MODT & interactive EMI calculator for Indian home buyers.',
  },
  verification: {
    google: 'oLPPlYA_zy4D9zHekNKpKfUUyVqjxgomO08wKxHFYyU',
  },
  robots: { index: true, follow: true },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('tfc-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'TrueFlatCost India — Flat Cost & Home Loan EMI Calculator',
    url: siteUrl,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${inter.className} hero-mesh bg-[#f6f8fb] text-slate-900 dark:bg-[#070b14] dark:text-slate-100 min-h-screen flex flex-col antialiased`}>
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-3 z-50 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only"
        >
          Skip to main content
        </a>
        {adsenseClient && (
          <Script
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
          />
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />

        <SiteNavigation />

        <div id="main-content" className="flex-1">{children}</div>

        <footer className="mt-14 border-t border-slate-200/80 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/80">
          <div className="max-w-6xl mx-auto px-4 py-8 text-xs text-slate-500 dark:text-slate-400 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="font-semibold text-slate-800 dark:text-slate-200">TrueFlatCost India · FY 2026–27 Real Estate Cost Engine</div>
              <div className="flex flex-wrap gap-4 font-medium text-slate-600 dark:text-slate-300">
                <Link href="/tools" className="hover:text-emerald-600 dark:hover:text-emerald-400">Planning Tools</Link>
                <Link href="/guides" className="hover:text-emerald-600 dark:hover:text-emerald-400">City Stamp Duty Guides</Link>
                <Link href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400">About</Link>
                <Link href="/feedback" className="hover:text-emerald-600 dark:hover:text-emerald-400">Feedback</Link>
                <Link href="/privacy-policy" className="hover:text-emerald-600 dark:hover:text-emerald-400">Privacy Policy</Link>
                <Link href="/disclaimer" className="hover:text-emerald-600 dark:hover:text-emerald-400">Disclaimer</Link>
              </div>
            </div>
            <p><strong>No-Guarantee Disclaimer:</strong> All figures are indicative educational estimates—not legal, tax, or financial advice. Verify exact stamp duty, registration, and cess on official state IGR portals before payment. Home loan sanction and rates depend solely on lender underwriting and RBI norms.</p>
            <p><strong>Advertising &amp; Affiliate Disclosure:</strong> This site is free to use and supported by Google AdSense and partner referral links at no extra cost to you.</p>
          </div>
        </footer>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
