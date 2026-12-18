'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRightLeft, BarChart3, PieChart, Share2, ShieldCheck, Sparkles } from 'lucide-react';
import { DEFAULT_PROPERTY_PRICE_L, ZONES, ZoneConfig, OwnerType, DealType } from '@/data/zones';
import { CITY_GUIDES } from '@/data/guides';
import { calculateFlatCost } from '@/lib/flat-cost';
import { calculateAmortizationSchedule } from '@/lib/loan-summary';
import { formatCompactINR } from '@/lib/format-money';
import { getSiteUrl } from '@/lib/site-url';
import { LocalityLookup } from '@/components/LocalityLookup';
import { AmortizationBarChart, InteractiveDonutChart, type DonutSegment } from '@/components/charts/FinanceCharts';
import type { LocalityMapping } from '@/data/localities';

interface Props {
  initialZoneId?: string;
}

type ComparePreset = 'none' | 'ready_vs_uc' | 'women_rebate' | 'pmrda_vs_pmc';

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
  const [chartTab, setChartTab] = useState<'purchase' | 'lifetime' | 'schedule'>('purchase');
  const [comparePreset, setComparePreset] = useState<ComparePreset>('none');

  const zone: ZoneConfig = useMemo(
    () => ZONES.find((z) => z.id === zoneId) ?? ZONES[0],
    [zoneId],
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

  const amortization = useMemo(
    () => calc.isAllCash
      ? null
      : calculateAmortizationSchedule(calc.loanRs / 100000, numericRatePct, numericTenureYrs),
    [calc.isAllCash, calc.loanRs, numericRatePct, numericTenureYrs],
  );

  const comparison = useMemo(() => {
    if (comparePreset === 'none') return null;

    let altZone = zone;
    let altDeal = deal;
    let altOwner = owner;
    let altLabel = '';

    if (comparePreset === 'ready_vs_uc') {
      altDeal = deal === 'uc' ? 'ready_builder' : 'uc';
      altLabel = altDeal === 'ready_builder' ? 'Ready-to-Move (0% GST)' : 'Under-Construction (5% GST)';
    } else if (comparePreset === 'women_rebate') {
      altOwner = owner === 'women' ? 'male' : 'women';
      altLabel = altOwner === 'women' ? 'Women-Only Registration' : 'Male Registration';
    } else if (comparePreset === 'pmrda_vs_pmc') {
      const targetId = zone.id === 'pune_pmrda' ? 'pune_pmc' : 'pune_pmrda';
      altZone = ZONES.find((z) => z.id === targetId) ?? zone;
      altLabel = altZone.id === 'pune_pmrda' ? 'Pune PMRDA Fringe' : 'Pune PMC Limits';
    }

    const altCalc = calculateFlatCost({
      zone: altZone,
      deal: altDeal,
      owner: altOwner,
      basePriceL,
      parkingL: numericParkingL,
      possessionL: numericPossessionL,
      brokeragePct: numericBrokeragePct,
      brokerGst,
      finMode,
      downPct: numericDownPct,
      ratePct: numericRatePct,
      tenureYrs: numericTenureYrs,
    });

    return {
      altLabel,
      altCalc,
      diffAllInRs: calc.allInCostRs - altCalc.allInCostRs,
      diffUpfrontRs: calc.upfrontCashRs - altCalc.upfrontCashRs,
    };
  }, [comparePreset, zone, deal, owner, basePriceL, numericParkingL, numericPossessionL, numericBrokeragePct, brokerGst, finMode, numericDownPct, numericRatePct, numericTenureYrs, calc.allInCostRs, calc.upfrontCashRs]);

  const hiddenCostRs = Math.max(0, calc.allInCostRs - basePriceL * 100000);
  const hiddenCostPct = basePriceL > 0 ? (hiddenCostRs / (basePriceL * 100000)) * 100 : 0;

  const purchaseSegments: DonutSegment[] = [
    { id: 'base', label: 'Base Property', value: basePriceL * 100000, color: '#0f172a' },
    { id: 'stamp', label: 'Stamp Duty & Reg', value: calc.stampDutyRs + calc.regFeeRs, color: '#10b981' },
    { id: 'gst', label: `GST (${calc.gstPct}%)`, value: calc.gstRs, color: '#f59e0b' },
    { id: 'extras', label: deal === 'resale' ? 'Brokerage & Society' : 'Parking & Possession', value: calc.extrasRs, color: '#6366f1' },
    { id: 'loan_fees', label: 'MODT & Bank Fees', value: calc.isAllCash ? 0 : calc.loanCostsRs, color: '#0ea5e9' },
  ];

  const lifetimeSegments: DonutSegment[] = [
    { id: 'upfront', label: 'Upfront Cash Paid', value: calc.upfrontCashRs, color: '#10b981' },
    { id: 'principal', label: 'Loan Principal', value: calc.loanRs, color: '#0ea5e9' },
    { id: 'interest', label: 'Total Bank Interest', value: calc.totalInterestRs, color: '#f59e0b' },
  ];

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
      `Base: ${fmtCompact(basePriceL * 100000)} | All-In: ${fmtCompact(calc.allInCostRs)} (+${hiddenCostPct.toFixed(1)}% over base)`,
      `Upfront Cash: ${fmtCompact(calc.upfrontCashRs)} | Total Loan: ${fmtCompact(calc.loanRs)}`,
      calc.isAllCash ? 'All-Cash Purchase (₹0 EMI)' : `EMI: ${fmtINR(calc.emiRs)}/mo @ ${numericRatePct}% (${numericTenureYrs} yrs)`,
      `Calculated free on ${siteUrl}`,
    ].join('\n');
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  }

  const affiliateUrl = process.env.NEXT_PUBLIC_AFFILIATE_LOAN_URL || '';
  const cityGuide = CITY_GUIDES.find((guide) => guide.citySlug === zone.citySlug);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 space-y-6 shadow-fintech dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-fintech-dark">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">1 · Choose your location</p>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                17 Sub-Zones
              </span>
            </div>
            <LocalityLookup
              selectedLocality={selectedLocality}
              onSelect={(locality) => {
                setZoneId(locality.zoneId);
                setSelectedLocality(locality);
              }}
              onClear={() => setSelectedLocality(null)}
            />

            <div>
              <label htmlFor="zone-select" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5">City &amp; Local Body Zone</label>
              <select
                id="zone-select"
                value={zoneId}
                onChange={(e) => {
                  setZoneId(e.target.value);
                  setSelectedLocality(null);
                }}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {ZONES.map((z) => (
                  <option key={z.id} value={z.id}>{z.name} ({z.state})</option>
                ))}
              </select>
              {zone.caveat && (
                <p className="mt-2 text-xs text-amber-900 bg-amber-50/90 border border-amber-200/80 rounded-xl px-3 py-2 dark:bg-amber-950/40 dark:border-amber-800/60 dark:text-amber-200">
                  {zone.caveat}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">2 · Add property details</p>
            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-100/90 p-1 dark:bg-slate-950">
              {(['uc', 'ready_builder', 'resale'] as DealType[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDeal(d)}
                  className={`min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold transition ${
                    deal === d
                      ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {d === 'uc' ? 'Under-Const' : d === 'ready_builder' ? 'Ready (OC)' : 'Resale'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-100/90 p-1 dark:bg-slate-950">
              {(['male', 'women', 'joint'] as OwnerType[]).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOwner(o)}
                  className={`min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold transition ${
                    owner === o
                      ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {o === 'male' ? 'Male' : o === 'women' ? 'Women-Only' : 'Joint (M+F)'}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-baseline justify-between text-sm font-semibold">
                <span className="text-slate-700 dark:text-slate-300">Base Property Price</span>
                <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">{fmtCompact(basePriceL * 100000)}</span>
              </div>
              <input
                type="range"
                min={15}
                max={500}
                step={1}
                value={Math.min(500, basePriceL)}
                onChange={(e) => setBasePriceL(Number(e.target.value))}
                className="fintech-slider w-full"
              />
              <div className="flex justify-between text-[11px] font-medium text-slate-400 tabular-nums">
                <span>₹15 L</span>
                <span>₹1 Cr</span>
                <span>₹2.5 Cr</span>
                <span>₹5 Cr</span>
              </div>
            </div>

            {deal === 'resale' ? (
              <div className="grid grid-cols-2 gap-3 bg-slate-50/90 p-3.5 rounded-2xl border border-slate-200/80 text-xs dark:bg-slate-950/60 dark:border-slate-800">
                <div>
                  <label htmlFor="brokerage-percent" className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Brokerage (%)</label>
                  <input id="brokerage-percent" type="number" step="0.25" min={0} max={5} value={brokeragePct} onChange={(e) => setBrokeragePct(e.target.value)} onBlur={(e) => setBrokeragePct(normalizeNumericInput(e.currentTarget.value, 1, 0, 5))} className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
                </div>
                <label className="flex items-center gap-2 pt-5 cursor-pointer text-slate-700 dark:text-slate-300">
                  <input type="checkbox" checked={brokerGst} onChange={(e) => setBrokerGst(e.target.checked)} className="accent-emerald-600" />
                  <span>+18% GST (Registered Broker)</span>
                </label>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 bg-slate-50/90 p-3.5 rounded-2xl border border-slate-200/80 text-xs dark:bg-slate-950/60 dark:border-slate-800">
                <div>
                  <label htmlFor="parking-cost" className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Parking &amp; Infra (₹L)</label>
                  <input id="parking-cost" type="number" step="0.5" min={0} value={parkingL} onChange={(e) => setParkingL(e.target.value)} onBlur={(e) => setParkingL(normalizeNumericInput(e.currentTarget.value, 5, 0, Number.MAX_SAFE_INTEGER))} className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
                </div>
                <div>
                  <label htmlFor="possession-cost" className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Possession &amp; Maint (₹L)</label>
                  <input id="possession-cost" type="number" step="0.25" min={0} value={possessionL} onChange={(e) => setPossessionL(e.target.value)} onBlur={(e) => setPossessionL(normalizeNumericInput(e.currentTarget.value, 1.75, 0, Number.MAX_SAFE_INTEGER))} className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">3 · Choose financing</p>
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100/90 p-1 dark:bg-slate-950">
              <button type="button" onClick={() => setFinMode('loan')} className={`min-h-[40px] rounded-xl text-xs font-semibold transition ${finMode === 'loan' ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-600 dark:text-slate-400'}`}>Home Loan (10%–90% DP)</button>
              <button type="button" onClick={() => setFinMode('cash')} className={`min-h-[40px] rounded-xl text-xs font-semibold transition ${finMode === 'cash' ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950' : 'text-slate-600 dark:text-slate-400'}`}>All-Cash (No Loan)</button>
            </div>

            {finMode === 'loan' && (
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <label htmlFor="down-payment" className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Down Payment (%)</label>
                  <input id="down-payment" type="number" min={10} max={90} value={downPct} onChange={(e) => setDownPct(e.target.value)} onBlur={(e) => setDownPct(normalizeNumericInput(e.currentTarget.value, 20, 10, 90))} className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
                </div>
                <div>
                  <label htmlFor="loan-rate" className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Rate (% p.a.)</label>
                  <input id="loan-rate" type="number" step="0.05" min={1} max={20} value={ratePct} onChange={(e) => setRatePct(e.target.value)} onBlur={(e) => setRatePct(normalizeNumericInput(e.currentTarget.value, 8.25, 1, 20))} className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
                </div>
                <div>
                  <label htmlFor="loan-tenure" className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">Tenure (Yrs)</label>
                  <input id="loan-tenure" type="number" min={1} max={35} value={tenureYrs} onChange={(e) => setTenureYrs(e.target.value)} onBlur={(e) => setTenureYrs(normalizeNumericInput(e.currentTarget.value, 20, 1, 35))} className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
                </div>
              </div>
            )}

            {!calc.isAllCash && numericDownPct < calc.rbiMinDown && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex justify-between items-center gap-2 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200">
                <span>RBI LTV Rule requires at least <strong>{calc.rbiMinDown}%</strong> down payment for this loan slab.</span>
                <button type="button" onClick={() => setDownPct(String(calc.rbiMinDown))} className="shrink-0 px-2.5 py-1 rounded-lg bg-amber-600 text-white font-semibold">Set {calc.rbiMinDown}%</button>
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-6 rounded-3xl border border-slate-200/90 bg-white shadow-fintech overflow-hidden dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-fintech-dark">
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                <Sparkles className="h-3.5 w-3.5" />
                +{hiddenCostPct.toFixed(1)}% over base price ({fmtCompact(hiddenCostRs)} taxes &amp; extras)
              </span>
              <span className="text-[11px] font-medium text-slate-400">{zone.state}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10">
                <div className="text-[11px] font-medium text-slate-400">All-In Cost</div>
                <div className="mt-0.5 text-2xl font-bold tabular-nums text-white">{fmtCompact(calc.allInCostRs)}</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10">
                <div className="text-[11px] font-medium text-slate-400">Upfront Cash Needed</div>
                <div className="mt-0.5 text-2xl font-bold text-emerald-400 tabular-nums">{fmtCompact(calc.upfrontCashRs)}</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10">
                <div className="text-[11px] font-medium text-slate-400">Total Home Loan</div>
                <div className="mt-0.5 text-xl font-bold text-sky-300 tabular-nums">{fmtCompact(calc.loanRs)}</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10">
                <div className="text-[11px] font-medium text-slate-400">Monthly EMI</div>
                <div className="mt-0.5 text-xl font-bold text-amber-300 tabular-nums">{calc.isAllCash ? '₹0' : fmtINR(calc.emiRs)}</div>
              </div>
            </div>

            <div className="rounded-xl bg-black/30 px-4 py-2.5 text-xs flex justify-between items-center ring-1 ring-white/10">
              <span className="text-slate-300">True Lifetime Cost (incl. Bank Interest)</span>
              <span className="text-sm font-bold tabular-nums text-white">{fmtCompact(calc.lifetimeCostRs)}</span>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Visual Breakdown</span>
                <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold dark:bg-slate-950">
                  <button
                    type="button"
                    onClick={() => setChartTab('purchase')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition ${chartTab === 'purchase' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                  >
                    <PieChart className="h-3.5 w-3.5" /> Cost Split
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartTab('lifetime')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition ${chartTab === 'lifetime' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                  >
                    Lifetime
                  </button>
                  {!calc.isAllCash && (
                    <button
                      type="button"
                      onClick={() => setChartTab('schedule')}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition ${chartTab === 'schedule' ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                    >
                      <BarChart3 className="h-3.5 w-3.5" /> Loan Graph
                    </button>
                  )}
                </div>
              </div>

              {chartTab === 'purchase' && (
                <InteractiveDonutChart
                  segments={purchaseSegments}
                  centerLabel="All-In Cost"
                  centerValue={fmtCompact(calc.allInCostRs)}
                />
              )}
              {chartTab === 'lifetime' && (
                <InteractiveDonutChart
                  segments={lifetimeSegments}
                  centerLabel="Lifetime Outflow"
                  centerValue={fmtCompact(calc.lifetimeCostRs)}
                />
              )}
              {chartTab === 'schedule' && amortization && (
                <AmortizationBarChart schedule={amortization.schedule} />
              )}
            </div>

            <details className="group rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
              <summary className="cursor-pointer list-none p-3.5 font-semibold text-slate-800 dark:text-slate-200 flex justify-between gap-3">
                <span>View itemized cost breakdown</span>
                <span aria-hidden="true" className="text-emerald-600 dark:text-emerald-400 group-open:rotate-180 transition-transform">⌄</span>
              </summary>
              <div className="overflow-x-auto border-t border-slate-200 dark:border-slate-800">
                <table aria-label="Estimated cost breakdown" className="w-full min-w-[360px] text-left text-[11px]">
                  <thead className="bg-slate-50 text-slate-500 dark:bg-slate-950 dark:text-slate-400">
                    <tr>
                      <th scope="col" className="px-3 py-2 font-semibold">Cost item</th>
                      <th scope="col" className="px-3 py-2 text-right font-semibold">Amount</th>
                      <th scope="col" className="px-3 py-2 text-right font-semibold">Running total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {costBreakdown.map((line) => (
                      <tr key={line.label}>
                        <th scope="row" className="px-3 py-2 font-medium text-slate-700 dark:text-slate-300">{line.label}</th>
                        <td className="px-3 py-2 text-right tabular-nums text-slate-900 dark:text-slate-200">{fmtINR(line.amountRs)}</td>
                        <td className="px-3 py-2 text-right font-semibold tabular-nums text-slate-900 dark:text-white">{fmtINR(line.runningTotalRs)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-slate-100 p-3 space-y-1.5 dark:border-slate-800">
                <div className="flex justify-between gap-3 text-slate-600 dark:text-slate-400">
                  <span>Estimated loan interest</span>
                  <span className="font-semibold tabular-nums text-slate-900 dark:text-white">{fmtINR(calc.totalInterestRs)}</span>
                </div>
                <div className="flex justify-between gap-3 font-bold text-slate-900 dark:text-white">
                  <span>Lifetime cost including interest</span>
                  <span className="tabular-nums">{fmtINR(calc.lifetimeCostRs)}</span>
                </div>
                {calc.tdsRs > 0 && (
                  <p className="pt-1 text-slate-500 dark:text-slate-400">
                    TDS u/s 194-IA: {fmtINR(calc.tdsRs)} is deducted from the seller and is not an extra cost.
                  </p>
                )}
              </div>
            </details>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {cityGuide && (
                <Link href={`/guides/${cityGuide.citySlug}`} className="flex items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-2.5 text-center font-semibold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950">
                  Read {cityGuide.cityName} guide →
                </Link>
              )}
              <button type="button" onClick={handleWhatsAppShare} className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-semibold text-slate-800 transition hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <Share2 className="h-3.5 w-3.5" /> Share on WhatsApp
              </button>
              {affiliateUrl && (
                <a href={affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" className="sm:col-span-2 block w-full text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition">
                  Check Home Loan Pre-Approval (₹0 Fee) →
                </a>
              )}
              <button type="button" onClick={handleRazorpayCheckout} className="sm:col-span-2 flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold dark:bg-indigo-600 dark:hover:bg-indigo-500 transition">
                <ShieldCheck className="h-4 w-4" /> Unlock ₹99 Buyer Negotiator &amp; TDS PDF (UPI)
              </button>
            </div>
            {checkoutMsg && <p role="status" aria-live="polite" className="p-2.5 rounded-xl bg-emerald-50 text-xs text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">{checkoutMsg}</p>}
          </div>
        </aside>
      </div>

      {/* Instant Side-by-Side Scenario Comparator */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-fintech dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <ArrowRightLeft className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Instant Side-by-Side Scenario Check</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Tap any preset to see exact ₹ savings against your current flat selection.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { id: 'ready_vs_uc', label: deal === 'uc' ? 'Compare vs Ready (0% GST)' : 'Compare vs Under-Const' },
              { id: 'women_rebate', label: owner === 'women' ? 'Compare vs Male Buyer' : 'Compare vs Women-Only' },
              { id: 'pmrda_vs_pmc', label: zone.id === 'pune_pmrda' ? 'Compare vs Pune PMC' : 'Compare vs Pune PMRDA' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setComparePreset((cur) => (cur === item.id ? 'none' : (item.id as ComparePreset)))}
                className={`rounded-xl border px-3 py-2 font-semibold transition ${
                  comparePreset === item.id
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {comparison && (
          <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <p className="font-semibold text-slate-500 dark:text-slate-400">Current Selection</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">{fmtCompact(calc.allInCostRs)}</p>
              <p className="mt-1 text-slate-600 dark:text-slate-400">Upfront Cash: {fmtCompact(calc.upfrontCashRs)}</p>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/40">
              <p className="font-semibold text-indigo-700 dark:text-indigo-300">{comparison.altLabel}</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">{fmtCompact(comparison.altCalc.allInCostRs)}</p>
              <p className="mt-1 text-slate-600 dark:text-slate-400">Upfront Cash: {fmtCompact(comparison.altCalc.upfrontCashRs)}</p>
            </div>
            <div className={`rounded-2xl border p-4 ${comparison.diffAllInRs >= 0 ? 'border-emerald-200 bg-emerald-50/80 dark:border-emerald-800/70 dark:bg-emerald-950/40' : 'border-amber-200 bg-amber-50/80 dark:border-amber-800/70 dark:bg-amber-950/40'}`}>
              <p className="font-semibold text-slate-700 dark:text-slate-300">Net Difference</p>
              <p className={`mt-1 text-lg font-bold tabular-nums ${comparison.diffAllInRs >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                {comparison.diffAllInRs >= 0 ? `Save ${fmtCompact(comparison.diffAllInRs)}` : `Costs ${fmtCompact(Math.abs(comparison.diffAllInRs))} more`}
              </p>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                Upfront cash delta: {comparison.diffUpfrontRs >= 0 ? `−${fmtCompact(comparison.diffUpfrontRs)}` : `+${fmtCompact(Math.abs(comparison.diffUpfrontRs))}`}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
