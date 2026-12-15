'use client';
import { useEffect } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

function getAdUnitId(slot: string): string {
  const adSlots: Record<string, string | undefined> = {
    home_below_calc: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_BELOW_CALC,
    guides_index_bottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDES_INDEX_BOTTOM,
    guide_pune_mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_PUNE_MID,
    guide_mumbai_mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_MUMBAI_MID,
    guide_bengaluru_mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_BENGALURU_MID,
    guide_hyderabad_mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_HYDERABAD_MID,
    guide_delhi_mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_DELHI_MID,
    guide_gurgaon_mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_GURGAON_MID,
    guide_noida_mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_NOIDA_MID,
    guide_chennai_mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_CHENNAI_MID,
  };
  return adSlots[slot] || '';
}

export function AdSlot({ slot, format = 'auto', className = '' }: { slot: string; format?: string; className?: string }) {
  const configuredClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '';
  const client = /^ca-pub-(?!0{16}$)\d{16}$/.test(configuredClient) ? configuredClient : '';
  const adUnitId = getAdUnitId(slot);

  useEffect(() => {
    if (!client || !adUnitId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ignore duplicate push in React strict mode
    }
  }, [client, adUnitId]);

  if (!client || !/^\d+$/.test(adUnitId)) return null;

  return (
    <div className={`my-6 overflow-hidden rounded-xl border border-slate-100 bg-slate-50/50 text-center ${className}`}>
      <div className="text-[10px] uppercase tracking-wider text-slate-400 pt-1">Advertisement</div>
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={adUnitId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
