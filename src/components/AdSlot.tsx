'use client';
import { useEffect } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({ slot, format = 'auto', className = '' }: { slot: string; format?: string; className?: string }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  useEffect(() => {
    if (!client) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ignore duplicate push in React strict mode
    }
  }, [client]);

  if (!client) return null;

  return (
    <div className={`my-6 overflow-hidden rounded-xl border border-slate-100 bg-slate-50/50 text-center ${className}`}>
      <div className="text-[10px] uppercase tracking-wider text-slate-400 pt-1">Advertisement</div>
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
