import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | TrueFlatCost India',
  description: 'Privacy policy covering browser storage, Google AdSense advertising cookies, analytics, and affiliate disclosures for TrueFlatCost India.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-6 text-sm text-slate-700 leading-relaxed">
      <h1 className="text-2xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="text-xs text-slate-500">Last updated: December 2026</p>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">1. Information We Collect</h2>
        <p>TrueFlatCost India is a client-side real estate cost and EMI calculator. Numbers you type into the calculator (property price, down payment, loan rate, and saved quotes) are stored locally in your browser via <code>localStorage</code> and are not sold to third parties. If you voluntarily submit the Feedback form, we receive only the message and optional contact details you submit.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
        <p>We use Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads based on your visit to this site and/or other sites on the Internet.</p>
        <p>You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">Google Ads Settings</a> or <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">aboutads.info</a>.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">3. Affiliate Links</h2>
        <p>Some outbound links to home-loan comparison portals, credit-score checkers, or home interior services are affiliate links. If you click through and complete an eligible action, we may earn a referral commission at no additional cost to you.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">4. Contact &amp; Data Deletion</h2>
        <p>To request deletion of any feedback submission or ask privacy questions, please use our <a href="/feedback" className="text-indigo-600 underline">Feedback page</a>.</p>
      </section>
    </main>
  );
}
