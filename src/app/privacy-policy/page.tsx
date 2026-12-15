import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy covering calculator inputs, feedback storage, Google AdSense, Vercel analytics, and affiliate disclosures for TrueFlatCost India.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-6 text-sm text-slate-700 leading-relaxed">
      <h1 className="text-2xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="text-xs text-slate-500">Last updated: December 2026</p>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">1. Information We Collect</h2>
        <p>Calculator inputs are processed in your browser and are not saved by the application. If a feedback endpoint is configured, submitted feedback and any optional contact details are sent to that endpoint. Without an endpoint, feedback is saved only in your browser and is not sent to TrueFlatCost.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
        <p>When AdSense is configured, we use Google AdSense to display advertisements. Third-party vendors, including Google, may use cookies or similar technologies to serve ads based on your prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads based on your visit to this site and/or other sites on the Internet.</p>
        <p>You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">Google Ads Settings</a> or <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">aboutads.info</a>.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">3. Analytics, Performance &amp; Hosting</h2>
        <p>We use Vercel Web Analytics and Speed Insights to measure site usage and performance. When hosted on Vercel, server-side tracing and platform logs may also process technical request and performance information. See <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">Vercel’s Privacy Policy</a> for information about its processing.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">4. Affiliate Links</h2>
        <p>Some outbound links to home-loan comparison portals, credit-score checkers, or home interior services are affiliate links. If you click through and complete an eligible action, we may earn a referral commission at no additional cost to you.</p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold text-slate-900">5. Contact &amp; Data Deletion</h2>
        <p>Feedback stored locally can be removed by clearing this site’s browser data. To request deletion of feedback submitted to a configured endpoint or ask privacy questions, please use our <a href="/feedback" className="text-indigo-600 underline">Feedback page</a>.</p>
      </section>
    </main>
  );
}
