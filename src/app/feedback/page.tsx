import type { Metadata } from 'next';
import { FeedbackForm } from '@/components/FeedbackForm';

export const metadata: Metadata = {
  title: 'Feedback & Rate Correction | TrueFlatCost India',
  description: 'Report a city stamp duty or SRO rate change, request a new Indian city, or inquire about embedding TrueFlatCost on your builder or broker site.',
  alternates: { canonical: '/feedback' },
};

export default function FeedbackPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10 space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Feedback &amp; Rate Updates</h1>
        <p className="text-sm text-slate-600 mt-1">Spotted a local SRO or municipal cess update, want another city added, or want this calculator embedded on your website? Drop a note below.</p>
      </div>
      <FeedbackForm />
    </main>
  );
}
