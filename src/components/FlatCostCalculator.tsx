'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { DEFAULT_PROPERTY_PRICE_L, ZONES, ZoneConfig, OwnerType, DealType } from '@/data/zones';
import { CITY_GUIDES } from '@/data/guides';
import { calculateFlatCost } from '@/lib/flat-cost';
import { formatCompactINR } from '@/lib/format-money';
import { getSiteUrl } from '@/lib/site-url';
import { LocalityLookup } from '@/components/LocalityLookup';
import type { LocalityMapping } from '@/data/localities';

interface Props {
  initialZoneId?: string;
}

function fmtINR(n: number) {
  return '₹' + Math.round(n || 0).toLocaleString('en-IN');
}

function fmtCompact(n: number) {
  return formatCompactINR(n || 0);
}

function getNumericInputValue(value: string, fallback: number, min: number, max: number) {
  if (value.trim() === '') return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function normalizeNumericInput(value: string, fallback: number, min: number, max: number) {
  return value.trim() === '' ? '' : String(getNumericInputValue(value, fallback, min, max));
}

export default function FlatCostCalculator({ initialZoneId }: Props) {
  const initialZone = ZONES.find((z) => z.id === (initialZoneId ?? 'pune_pmc')) ?? ZONES[0];
  const [zoneId, setZoneId] = useState(initialZone.id);
  const [deal, setDeal] = useState<DealType>('uc');
  const [owner, setOwner] = useState<OwnerType>('male');
  const initialPriceL = initialZoneId === undefined ? DEFAULT_PROPERTY_PRICE_L : initialZone.defaultPriceL;
  const [basePriceL, setBasePriceL] = useState(initialPriceL);
  const [parkingL, setParkingL] = useState('5');
  const [possessionL, setPossessionL] = useState('1.75');
  const [brokeragePct, setBrokeragePct] = useState('1');
  const [brokerGst, setBrokerGst] = useState(true);
  const [finMode, setFinMode] = useState<'loan' | 'cash'>('loan');
  const [downPct, setDownPct] = useState('20');
  const [ratePct, setRatePct] = useState('8.25');
  const [tenureYrs, setTenureYrs] = useState('20');
  const [checkoutMsg, setCheckoutMsg] = useState('');
  const [selectedLocality, setSelectedLocality] = useState<LocalityMapping | null>(null);

  const zone: ZoneConfig = useMemo(
    () => ZONES.find((z) => z.id === zoneId) ?? ZONES[0],
    [zoneId]
  );

  const numericBrokeragePct = getNumericInputValue(brokeragePct, 1, 0, 5);
  const numericParkingL = getNumericInputValue(parkingL, 5, 0, Number.MAX_SAFE_INTEGER);
  const numericPossessionL = getNumericInputValue(possessionL, 1.75, 0, Number.MAX_SAFE_INTEGER);
  const numericDownPct = getNumericInputValue(downPct, 20, 10, 90);
  const numericRatePct = getNumericInputValue(ratePct, 8.25, 1, 20);
  const numericTenureYrs = getNumericInputValue(tenureYrs, 20, 1, 35);

  const calc = useMemo(() => calculateFlatCost({
    zone,
    deal,
    owner,
    basePriceL,
    parkingL: numericParkingL,
    possessionL: numericPossessionL,
    brokeragePct: numericBrokeragePct,
    brokerGst,
    finMode,
    downPct: numericDownPct,
    ratePct: numericRatePct,
    tenureYrs: numericTenureYrs,
  }), [zone, deal, owner, basePriceL, numericParkingL, numericPossessionL, numericBrokeragePct, brokerGst, finMode, numericDownPct, numericRatePct, numericTenureYrs]);

  const costLines = [
    { label: 'Base property price', amountRs: basePriceL * 100000 },
    { label: 'Stamp duty', amountRs: calc.stampDutyRs },
    { label: 'Registration fee', amountRs: calc.regFeeRs },
    { label: `Property GST (${calc.gstPct}%)`, amountRs: calc.gstRs },
    { label: deal === 'resale' ? 'Brokerage and society costs' : 'Parking and possession costs', amountRs: calc.extrasRs },
    ...(!calc.isAllCash ? [{ label: 'MODT and bank fees', amountRs: calc.loanCostsRs }] : []),
  ];
  let runningTotalRs = 0;
  const costBreakdown = costLines.map((line) => {
    runningTotalRs += line.amountRs;
    return { ...line, runningTotalRs };
  });

  async function handleRazorpayCheckout() {
    setCheckoutMsg('Creating UPI order...');
    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ zoneId, basePriceL, allInCostRs: calc.allInCostRs }),
      });
      const data = await res.json();
      if (data.demo) {
        setCheckoutMsg(`Demo order ${data.orderId} created for ₹${data.amountInr}. Add RAZORPAY_KEY_ID in .env.local to open live UPI checkout.`);
      } else {
        setCheckoutMsg(`Live Razorpay order ${data.orderId} ready (₹${data.amountInr}). Wire window.Razorpay checkout script.`);
      }
    } catch {
      setCheckoutMsg('Could not initialize order—check server logs.');
    }
  }

  function handleWhatsAppShare() {
    const siteUrl = getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
    const msg = [
      `🏠 True Flat Cost (${zone.name})`,
      `Base: ${fmtCompact(basePriceL * 100000)} | All-In: ${fmtCompact(calc.allInCostRs)}`,
      `Upfront Cash: ${fmtCompact(calc.upfrontCashRs)} | Total Loan: ${fmtCompact(calc.loanRs)}`,
      calc.isAllCash ? 'All-Cash Purchase (₹0 EMI)' : `EMI: ${fmtINR(calc.emiRs)}/mo @ ${numericRatePct}% (${numericTenureYrs} yrs)`,
      `Calculated free on ${siteUrl}`,
    ].join('\n');
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  }

  const affiliateUrl = process.env.NEXT_PUBLIC_AFFILIATE_LOAN_URL || '';
  const cityGuide = CITY_GUIDES.find((guide) => guide.citySlug === zone.citySlug);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-sm">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">1 · Choose your location</p>
          <LocalityLookup
            selectedLocality={selectedLocality}
            onSelect={(locality) => {
              setZoneId(locality.zoneId);
              setSelectedLocality(locality);
            }}
            onClear={() => setSelectedLocality(null)}
          />

          <div>
            <label htmlFor="zone-select" className="block text-sm font-semibold text-slate-800 mb-1.5">City &amp; Local Body Zone</label>
            <select
              id="zone-select"
              value={zoneId}
              onChange={(e) => {
                setZoneId(e.target.value);
                setSelectedLocality(null);
              }}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium"
            >
              {ZONES.map((z) => (
                <option key={z.id} value={z.id}>{z.name} ({z.state})</option>
              ))}
            </select>
            {zone.caveat && (
              <p className="mt-1.5 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                {zone.caveat}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">2 · Add property details</p>
          <div className="grid grid-cols-3 gap-2">
            {(['uc', 'ready_builder', 'resale'] as DealType[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDeal(d)}
                className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold ${deal === d ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'}`}
              >
                {d === 'uc' ? 'Under-Const' : d === 'ready_builder' ? 'Ready (OC)' : 'Resale'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(['male', 'women', 'joint'] as OwnerType[]).map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => setOwner(o)}
                className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold ${owner === o ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'}`}
              >
                {o === 'male' ? 'Male' : o === 'women' ? 'Women-Only' : 'Joint (M+F)'}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm font-semibold">
              <span>Base Property Price</span>
              <span className="text-indigo-600 tabular-nums">{fmtCompact(basePriceL * 100000)}</span>
            </div>
            <input
              type="range"
              min={15}
              max={500}
              step={1}
              value={Math.min(500, basePriceL)}
              onChange={(e) => setBasePriceL(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          {deal === 'resale' ? (
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
              <div>
                <label htmlFor="brokerage-percent" className="font-semibold block mb-1">Brokerage (%)</label>
                <input id="brokerage-percent" type="number" step="0.25" min={0} max={5} value={brokeragePct} onChange={(e) => setBrokeragePct(e.target.value)} onBlur={(e) => setBrokeragePct(normalizeNumericInput(e.currentTarget.value, 1, 0, 5))} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold" />
              </div>
              <label className="flex items-center gap-2 pt-5 cursor-pointer">
                <input type="checkbox" checked={brokerGst} onChange={(e) => setBrokerGst(e.target.checked)} />
                <span>+18% GST (Registered Broker)</span>
              </label>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
              <div>
                <label htmlFor="parking-cost" className="font-semibold block mb-1">Parking &amp; Infra (₹L)</label>
                <input id="parking-cost" type="number" step="0.5" min={0} value={parkingL} onChange={(e) => setParkingL(e.target.value)} onBlur={(e) => setParkingL(normalizeNumericInput(e.currentTarget.value, 5, 0, Number.MAX_SAFE_INTEGER))} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold" />
              </div>
              <div>
                <label htmlFor="possession-cost" className="font-semibold block mb-1">Possession &amp; Maint (₹L)</label>
                <input id="possession-cost" type="number" step="0.25" min={0} value={possessionL} onChange={(e) => setPossessionL(e.target.value)} onBlur={(e) => setPossessionL(normalizeNumericInput(e.currentTarget.value, 1.75, 0, Number.MAX_SAFE_INTEGER))} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold" />
              </div>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">3 · Choose financing</p>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setFinMode('loan')} className={`min-h-[42px] rounded-xl border text-xs font-semibold ${finMode === 'loan' ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-700'}`}>Home Loan (10%–90% DP)</button>
            <button type="button" onClick={() => setFinMode('cash')} className={`min-h-[42px] rounded-xl border text-xs font-semibold ${finMode === 'cash' ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-700'}`}>All-Cash (No Loan)</button>
          </div>

          {finMode === 'loan' && (
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div>
                <label htmlFor="down-payment" className="font-semibold block mb-1">Down Payment (%)</label>
                <input id="down-payment" type="number" min={10} max={90} value={downPct} onChange={(e) => setDownPct(e.target.value)} onBlur={(e) => setDownPct(normalizeNumericInput(e.currentTarget.value, 20, 10, 90))} className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-bold" />
              </div>
              <div>
                <label htmlFor="loan-rate" className="font-semibold block mb-1">Rate (% p.a.)</label>
                <input id="loan-rate" type="number" step="0.05" min={1} max={20} value={ratePct} onChange={(e) => setRatePct(e.target.value)} onBlur={(e) => setRatePct(normalizeNumericInput(e.currentTarget.value, 8.25, 1, 20))} className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-bold" />
              </div>
              <div>
                <label htmlFor="loan-tenure" className="font-semibold block mb-1">Tenure (Yrs)</label>
                <input id="loan-tenure" type="number" min={1} max={35} value={tenureYrs} onChange={(e) => setTenureYrs(e.target.value)} onBlur={(e) => setTenureYrs(normalizeNumericInput(e.currentTarget.value, 20, 1, 35))} className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-bold" />
              </div>
            </div>
          )}

          {!calc.isAllCash && numericDownPct < calc.rbiMinDown && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex justify-between items-center gap-2">
              <span>RBI LTV Rule requires at least <strong>{calc.rbiMinDown}%</strong> down payment for this loan slab.</span>
              <button type="button" onClick={() => setDownPct(String(calc.rbiMinDown))} className="px-2.5 py-1 rounded-lg bg-amber-600 text-white font-semibold">Set {calc.rbiMinDown}%</button>
            </div>
          )}
        </div>
      </div>

      <aside className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-900 text-white p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-[11px] text-slate-400">All-In Cost</div>
              <div className="text-2xl font-bold tabular-nums">{fmtCompact(calc.allInCostRs)}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Upfront Cash</div>
              <div className="text-2xl font-bold text-emerald-400 tabular-nums">{fmtCompact(calc.upfrontCashRs)}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Total Loan</div>
              <div className="text-xl font-bold text-sky-300 tabular-nums">{fmtCompact(calc.loanRs)}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Monthly EMI</div>
              <div className="text-xl font-bold text-indigo-300 tabular-nums">{calc.isAllCash ? '₹0' : fmtINR(calc.emiRs)}</div>
            </div>
          </div>
          <div className="bg-slate-800 rounded-xl px-3.5 py-2 text-xs flex justify-between">
            <span className="text-slate-300">True Lifetime Cost (incl. Interest)</span>
            <span className="font-bold tabular-nums">{fmtCompact(calc.lifetimeCostRs)}</span>
          </div>
        </div>

        <div className="p-5 space-y-3 text-xs">
          <details className="group rounded-xl border border-slate-200">
            <summary className="cursor-pointer list-none p-3 font-semibold text-slate-800 flex justify-between gap-3">
              <span>View itemized cost breakdown</span>
              <span aria-hidden="true" className="text-indigo-600 group-open:rotate-180 transition-transform">⌄</span>
            </summary>
            <div className="overflow-x-auto border-t border-slate-200">
              <table aria-label="Estimated cost breakdown" className="w-full min-w-[380px] text-left text-[11px]">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th scope="col" className="px-3 py-2 font-semibold">Cost item</th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">Amount</th>
                    <th scope="col" className="px-3 py-2 text-right font-semibold">Running total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {costBreakdown.map((line) => (
                    <tr key={line.label}>
                      <th scope="row" className="px-3 py-2 font-medium text-slate-700">{line.label}</th>
                      <td className="px-3 py-2 text-right tabular-nums">{fmtINR(line.amountRs)}</td>
                      <td className="px-3 py-2 text-right font-semibold tabular-nums">{fmtINR(line.runningTotalRs)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-100 p-3 space-y-1.5">
              <div className="flex justify-between gap-3">
                <span>Estimated loan interest</span>
                <span className="font-semibold tabular-nums">{fmtINR(calc.totalInterestRs)}</span>
              </div>
              <div className="flex justify-between gap-3 font-bold text-slate-900">
                <span>Lifetime cost including interest</span>
                <span className="tabular-nums">{fmtINR(calc.lifetimeCostRs)}</span>
              </div>
              {calc.tdsRs > 0 && (
                <p className="pt-1 text-slate-500">
                  TDS u/s 194-IA: {fmtINR(calc.tdsRs)} is deducted from the seller and is not an extra cost.
                </p>
              )}
            </div>
          </details>

          <div className="pt-3 space-y-2">
            {cityGuide && (
              <Link href={`/guides/${cityGuide.citySlug}`} className="block rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2.5 text-center font-semibold text-indigo-800 hover:bg-indigo-100">
                Read the {cityGuide.cityName} cost guide →
              </Link>
            )}
            {affiliateUrl && (
              <a href={affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" className="block w-full text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
                Check Home Loan Pre-Approval (₹0 Fee) →
              </a>
            )}
            <button type="button" onClick={handleRazorpayCheckout} className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
              Unlock ₹99 Buyer Negotiator &amp; TDS PDF (UPI)
            </button>
            <button type="button" onClick={handleWhatsAppShare} className="w-full py-2 rounded-xl border border-slate-300 font-semibold text-slate-800">
              Share on WhatsApp
            </button>
          </div>
          {checkoutMsg && <p role="status" aria-live="polite" className="p-2.5 rounded-lg bg-indigo-50 text-indigo-900">{checkoutMsg}</p>}
        </div>
      </aside>
    </div>
  );
}
