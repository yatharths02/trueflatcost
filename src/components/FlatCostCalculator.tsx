'use client';

import React, { useMemo, useState } from 'react';
import { ZONES, ZoneConfig, OwnerType, DealType, calcEmi, calcModt } from '@/data/zones';

interface Props {
  initialZoneId?: string;
}

function fmtINR(n: number) {
  return '₹' + Math.round(n || 0).toLocaleString('en-IN');
}

function fmtCompact(n: number) {
  const abs = Math.abs(n || 0);
  if (abs >= 10000000) return '₹' + (abs / 10000000).toFixed(2) + ' Cr';
  if (abs >= 100000) return '₹' + (abs / 100000).toFixed(2) + ' L';
  return fmtINR(abs);
}

export default function FlatCostCalculator({ initialZoneId = 'pune_pmc' }: Props) {
  const initialZone = ZONES.find((z) => z.id === initialZoneId) ?? ZONES[0];
  const [zoneId, setZoneId] = useState(initialZone.id);
  const [deal, setDeal] = useState<DealType>('uc');
  const [owner, setOwner] = useState<OwnerType>('male');
  const [basePriceL, setBasePriceL] = useState(initialZone.defaultPriceL);
  const [parkingL, setParkingL] = useState(5);
  const [possessionL, setPossessionL] = useState(1.75);
  const [brokeragePct, setBrokeragePct] = useState(1);
  const [brokerGst, setBrokerGst] = useState(true);
  const [finMode, setFinMode] = useState<'loan' | 'cash'>('loan');
  const [downPct, setDownPct] = useState(20);
  const [ratePct, setRatePct] = useState(8.25);
  const [tenureYrs, setTenureYrs] = useState(20);
  const [checkoutMsg, setCheckoutMsg] = useState('');

  const zone: ZoneConfig = useMemo(
    () => ZONES.find((z) => z.id === zoneId) ?? ZONES[0],
    [zoneId]
  );

  const calc = useMemo(() => {
    const baseRs = basePriceL * 100000;
    const isResale = deal === 'resale';
    const parkingRs = isResale ? 0 : parkingL * 100000;
    const agreementRs = baseRs + parkingRs;
    const stampPct = zone.stamp[owner];
    let stampDutyRs = agreementRs * (stampPct / 100);
    if (owner === 'women' && zone.womenFlatDiscount) {
      stampDutyRs = Math.max(0, stampDutyRs - zone.womenFlatDiscount);
    }
    let regFeeRs = agreementRs * (zone.regPct / 100);
    if (zone.regCap !== null) regFeeRs = Math.min(regFeeRs, zone.regCap);
    const gstPct = deal === 'uc' ? 5 : 0;
    const gstRs = agreementRs * (gstPct / 100);
    const possessionRs = isResale ? 0 : possessionL * 100000;
    const brokerageRs = isResale ? agreementRs * (brokeragePct / 100) : 0;
    const brokerageGstRs = isResale && brokerGst ? brokerageRs * 0.18 : 0;
    const societyRs = isResale ? 35000 : 0;

    const isAllCash = finMode === 'cash';
    const effDownPct = isAllCash ? 100 : Math.min(90, Math.max(10, downPct));
    const downRs = agreementRs * (effDownPct / 100);
    const loanRs = isAllCash ? 0 : Math.max(0, agreementRs - downRs);
    const modtRs = isAllCash ? 0 : calcModt(zone.id, loanRs);
    const bankFeeRs = isAllCash ? 0 : 14160;
    const emiRs = isAllCash ? 0 : calcEmi(loanRs, ratePct, tenureYrs);
    const totalInterestRs = isAllCash ? 0 : Math.max(0, emiRs * tenureYrs * 12 - loanRs);

    const govtTaxesRs = stampDutyRs + regFeeRs + gstRs;
    const extrasRs = parkingRs + possessionRs + brokerageRs + brokerageGstRs + societyRs;
    const loanCostsRs = modtRs + bankFeeRs;
    const allInCostRs = baseRs + extrasRs + govtTaxesRs + loanCostsRs;
    const upfrontCashRs = downRs + govtTaxesRs + possessionRs + brokerageRs + brokerageGstRs + societyRs + loanCostsRs;
    const lifetimeCostRs = allInCostRs + totalInterestRs;
    const tdsRs = agreementRs >= 5000000 ? agreementRs * 0.01 : 0;
    const rbiMinDown = loanRs > 7500000 ? 25 : loanRs > 3000000 ? 20 : 10;

    return {
      agreementRs, stampPct, stampDutyRs, regFeeRs, gstPct, gstRs,
      extrasRs, govtTaxesRs, loanCostsRs, loanRs, isAllCash, emiRs,
      totalInterestRs, allInCostRs, upfrontCashRs, lifetimeCostRs, tdsRs, rbiMinDown,
    };
  }, [zone, deal, owner, basePriceL, parkingL, possessionL, brokeragePct, brokerGst, finMode, downPct, ratePct, tenureYrs]);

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
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://trueflatcost.in';
    const msg = [
      `🏠 True Flat Cost (${zone.name})`,
      `Base: ${fmtCompact(basePriceL * 100000)} | All-In: ${fmtCompact(calc.allInCostRs)}`,
      `Upfront Cash: ${fmtCompact(calc.upfrontCashRs)} | Total Loan: ${fmtCompact(calc.loanRs)}`,
      calc.isAllCash ? 'All-Cash Purchase (₹0 EMI)' : `EMI: ${fmtINR(calc.emiRs)}/mo @ ${ratePct}% (${tenureYrs} yrs)`,
      `Calculated free on ${siteUrl}`,
    ].join('\n');
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  }

  const affiliateUrl = process.env.NEXT_PUBLIC_LOAN_AFFILIATE_URL || '#loan-offers';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-sm">
        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-1.5">City &amp; Local Body Zone</label>
          <select
            value={zoneId}
            onChange={(e) => setZoneId(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium"
          >
            {ZONES.map((z) => (
              <option key={z.id} value={z.id}>{z.name} ({z.state})</option>
            ))}
          </select>
        </div>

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
              <label className="font-semibold block mb-1">Brokerage (%)</label>
              <input type="number" step="0.25" min={0} max={5} value={brokeragePct} onChange={(e) => setBrokeragePct(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold" />
            </div>
            <label className="flex items-center gap-2 pt-5 cursor-pointer">
              <input type="checkbox" checked={brokerGst} onChange={(e) => setBrokerGst(e.target.checked)} />
              <span>+18% GST (Registered Broker)</span>
            </label>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
            <div>
              <label className="font-semibold block mb-1">Parking &amp; Infra (₹L)</label>
              <input type="number" step="0.5" min={0} value={parkingL} onChange={(e) => setParkingL(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold" />
            </div>
            <div>
              <label className="font-semibold block mb-1">Possession &amp; Maint (₹L)</label>
              <input type="number" step="0.25" min={0} value={possessionL} onChange={(e) => setPossessionL(Number(e.target.value) || 0)} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold" />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => setFinMode('loan')} className={`min-h-[42px] rounded-xl border text-xs font-semibold ${finMode === 'loan' ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-700'}`}>Home Loan (10%–90% DP)</button>
          <button type="button" onClick={() => setFinMode('cash')} className={`min-h-[42px] rounded-xl border text-xs font-semibold ${finMode === 'cash' ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-700'}`}>All-Cash (No Loan)</button>
        </div>

        {finMode === 'loan' && (
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <label className="font-semibold block mb-1">Down Payment (%)</label>
              <input type="number" min={10} max={90} value={downPct} onChange={(e) => setDownPct(Math.min(90, Math.max(10, Number(e.target.value) || 10)))} className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-bold" />
            </div>
            <div>
              <label className="font-semibold block mb-1">Rate (% p.a.)</label>
              <input type="number" step="0.05" min={1} max={20} value={ratePct} onChange={(e) => setRatePct(Number(e.target.value) || 8.25)} className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-bold" />
            </div>
            <div>
              <label className="font-semibold block mb-1">Tenure (Yrs)</label>
              <input type="number" min={1} max={35} value={tenureYrs} onChange={(e) => setTenureYrs(Number(e.target.value) || 20)} className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-bold" />
            </div>
          </div>
        )}

        {!calc.isAllCash && downPct < calc.rbiMinDown && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex justify-between items-center gap-2">
            <span>RBI LTV Rule requires at least <strong>{calc.rbiMinDown}%</strong> down payment for this loan slab.</span>
            <button type="button" onClick={() => setDownPct(calc.rbiMinDown)} className="px-2.5 py-1 rounded-lg bg-amber-600 text-white font-semibold">Set {calc.rbiMinDown}%</button>
          </div>
        )}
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
          <div className="flex justify-between"><span>Stamp Duty ({calc.stampPct}%)</span><span className="font-semibold tabular-nums">{fmtINR(calc.stampDutyRs)}</span></div>
          <div className="flex justify-between"><span>Registration Fee</span><span className="font-semibold tabular-nums">{fmtINR(calc.regFeeRs)}</span></div>
          <div className="flex justify-between"><span>Property GST ({calc.gstPct}%)</span><span className="font-semibold tabular-nums">{fmtINR(calc.gstRs)}</span></div>
          <div className="flex justify-between"><span>Extras / Brokerage</span><span className="font-semibold tabular-nums">{fmtINR(calc.extrasRs)}</span></div>
          {!calc.isAllCash && <div className="flex justify-between"><span>State MODT + Bank Fees</span><span className="font-semibold tabular-nums">{fmtINR(calc.loanCostsRs)}</span></div>}

          <div className="pt-3 space-y-2">
            <a href={affiliateUrl} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">
              Check Home Loan Pre-Approval (₹0 Fee) →
            </a>
            <button type="button" onClick={handleRazorpayCheckout} className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
              Unlock ₹99 Buyer Negotiator &amp; TDS PDF (UPI)
            </button>
            <button type="button" onClick={handleWhatsAppShare} className="w-full py-2 rounded-xl border border-slate-300 font-semibold text-slate-800">
              Share on WhatsApp
            </button>
          </div>
          {checkoutMsg && <p className="p-2.5 rounded-lg bg-indigo-50 text-indigo-900">{checkoutMsg}</p>}
        </div>
      </aside>
    </div>
  );
}
