'use client';

import React, { useState } from 'react';
import { formatCompactINR } from '@/lib/format-money';
import type { YearlyAmortizationPoint } from '@/lib/loan-summary';
import type { RentVsBuyYearPoint } from '@/lib/rent-vs-buy';

export interface DonutSegment {
  id: string;
  label: string;
  value: number;
  color: string;
}

interface DonutProps {
  segments: DonutSegment[];
  centerLabel: string;
  centerValue: string;
  size?: number;
}

export function InteractiveDonutChart({
  segments,
  centerLabel,
  centerValue,
  size = 188,
}: DonutProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const validSegments = segments.filter((s) => s.value > 0);
  const total = validSegments.reduce((acc, s) => acc + s.value, 0);

  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const activeSegment = validSegments.find((s) => s.id === activeId) ?? null;
  const displayLabel = activeSegment ? activeSegment.label : centerLabel;
  const displayValue = activeSegment ? formatCompactINR(activeSegment.value) : centerValue;
  const displayPct = activeSegment && total > 0
    ? `${((activeSegment.value / total) * 100).toFixed(1)}% of total`
    : 'Hover slice to inspect';

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full -rotate-90" role="img" aria-label={`${centerLabel}: ${centerValue}`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-100 dark:text-slate-800"
          />
          {total > 0 && validSegments.map((seg) => {
            const pct = seg.value / total;
            const dashLength = Math.max(0, pct * circumference - 2);
            const dashOffset = -cumulative * circumference;
            cumulative += pct;
            const isActive = activeId === seg.id;
            const isDimmed = activeId !== null && !isActive;

            return (
              <circle
                key={seg.id}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isActive ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={`${dashLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
                onMouseEnter={() => setActiveId(seg.id)}
                onMouseLeave={() => setActiveId(null)}
                className="cursor-pointer transition-all duration-200"
                style={{ opacity: isDimmed ? 0.35 : 1 }}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <span className="line-clamp-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {displayLabel}
          </span>
          <span className="mt-0.5 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
            {displayValue}
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
            {displayPct}
          </span>
        </div>
      </div>

      <div className="w-full flex-1 space-y-2">
        {validSegments.map((seg) => {
          const pct = total > 0 ? (seg.value / total) * 100 : 0;
          const isActive = activeId === seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onMouseEnter={() => setActiveId(seg.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(seg.id)}
              onBlur={() => setActiveId(null)}
              className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                isActive
                  ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-600/60 dark:bg-emerald-950/40'
                  : 'border-slate-200/80 bg-slate-50/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: seg.color }} />
                <span className="truncate font-medium text-slate-700 dark:text-slate-200">{seg.label}</span>
              </span>
              <span className="shrink-0 tabular-nums font-bold text-slate-900 dark:text-white">
                {formatCompactINR(seg.value)}{' '}
                <span className="font-normal text-slate-500 dark:text-slate-400">({pct.toFixed(1)}%)</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface AmortizationChartProps {
  schedule: YearlyAmortizationPoint[];
  height?: number;
}

export function AmortizationBarChart({ schedule, height = 210 }: AmortizationChartProps) {
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);
  if (schedule.length === 0) return null;

  const maxAnnualOutflow = Math.max(
    1,
    ...schedule.map((pt) => pt.principalPaidRs + pt.interestPaidRs + pt.prepaymentRs),
  );
  const maxBalance = Math.max(1, schedule[0].closingBalanceRs + schedule[0].principalPaidRs + schedule[0].prepaymentRs);

  const width = 560;
  const padL = 10;
  const padR = 10;
  const padT = 18;
  const padB = 26;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;
  const slotW = chartW / schedule.length;
  const barW = Math.max(6, Math.min(22, slotW * 0.66));

  const balancePath = schedule
    .map((pt, idx) => {
      const x = padL + idx * slotW + slotW / 2;
      const y = padT + chartH - (pt.closingBalanceRs / maxBalance) * chartH;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const activePoint = schedule.find((p) => p.year === hoveredYear) ?? schedule[Math.min(schedule.length - 1, Math.floor(schedule.length / 2))];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/70">
        <span className="font-bold text-slate-900 dark:text-white">Year {activePoint.year}</span>
        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <span className="text-emerald-700 dark:text-emerald-400">
            Principal: <strong>{formatCompactINR(activePoint.principalPaidRs)}</strong>
          </span>
          <span className="text-amber-600 dark:text-amber-400">
            Interest: <strong>{formatCompactINR(activePoint.interestPaidRs)}</strong>
          </span>
          {activePoint.prepaymentRs > 0 && (
            <span className="text-sky-600 dark:text-sky-400">
              Prepaid: <strong>{formatCompactINR(activePoint.prepaymentRs)}</strong>
            </span>
          )}
          <span className="text-slate-600 dark:text-slate-300">
            Balance: <strong>{formatCompactINR(activePoint.closingBalanceRs)}</strong>
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full min-w-[300px]" role="img" aria-label="Year-by-year loan amortization chart">
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padT + chartH * (1 - frac);
            return (
              <line
                key={frac}
                x1={padL}
                x2={width - padR}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeDasharray="3 4"
                className="text-slate-200 dark:text-slate-800"
              />
            );
          })}

          {schedule.map((pt, idx) => {
            const x = padL + idx * slotW + (slotW - barW) / 2;
            const interestH = (pt.interestPaidRs / maxAnnualOutflow) * chartH;
            const principalH = (pt.principalPaidRs / maxAnnualOutflow) * chartH;
            const prepayH = (pt.prepaymentRs / maxAnnualOutflow) * chartH;
            const isHovered = activePoint.year === pt.year;

            const yPrincipal = padT + chartH - principalH;
            const yPrepay = yPrincipal - prepayH;
            const yInterest = yPrepay - interestH;

            return (
              <g
                key={pt.year}
                onMouseEnter={() => setHoveredYear(pt.year)}
                onMouseLeave={() => setHoveredYear(null)}
                className="cursor-pointer"
              >
                <rect
                  x={padL + idx * slotW}
                  y={padT}
                  width={slotW}
                  height={chartH}
                  fill={isHovered ? 'rgba(16,185,129,0.08)' : 'transparent'}
                  rx={4}
                />
                <rect x={x} y={yPrincipal} width={barW} height={Math.max(0, principalH)} fill="#10b981" rx={2} />
                {prepayH > 0 && (
                  <rect x={x} y={yPrepay} width={barW} height={Math.max(0, prepayH)} fill="#0ea5e9" rx={2} />
                )}
                <rect x={x} y={yInterest} width={barW} height={Math.max(0, interestH)} fill="#f59e0b" rx={2} />

                {(pt.year === 1 || pt.year === schedule.length || pt.year % Math.max(1, Math.ceil(schedule.length / 6)) === 0) && (
                  <text
                    x={padL + idx * slotW + slotW / 2}
                    y={height - 6}
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px] font-medium dark:fill-slate-400"
                  >
                    Y{pt.year}
                  </text>
                )}
              </g>
            );
          })}

          <path
            d={balancePath}
            fill="none"
            stroke="#6366f1"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none"
          />
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-600 dark:text-slate-400">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />Principal</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />Interest</span>
        {schedule.some((s) => s.prepaymentRs > 0) && (
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-sky-500" />Prepayment</span>
        )}
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 bg-indigo-500" />Remaining Loan Balance</span>
      </div>
    </div>
  );
}

interface NetWorthChartProps {
  series: RentVsBuyYearPoint[];
  breakEvenYears: number | null;
}

export function NetWorthTrajectoryChart({ series, breakEvenYears }: NetWorthChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  if (series.length === 0) return null;

  const width = 580;
  const height = 240;
  const padL = 14;
  const padR = 14;
  const padT = 22;
  const padB = 28;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const allVals = series.flatMap((p) => [p.buyerNetWorthRs, p.renterNetWorthRs, 0]);
  const minVal = Math.min(...allVals);
  const maxVal = Math.max(1, ...allVals);
  const span = Math.max(1, maxVal - minVal);

  const getX = (idx: number) =>
    series.length === 1 ? padL + chartW / 2 : padL + (idx / (series.length - 1)) * chartW;
  const getY = (val: number) => padT + chartH - ((val - minVal) / span) * chartH;

  const buyerPath = series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.buyerNetWorthRs).toFixed(1)}`).join(' ');
  const renterPath = series.map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.renterNetWorthRs).toFixed(1)}`).join(' ');

  const buyerArea = `${buyerPath} L ${getX(series.length - 1).toFixed(1)} ${getY(minVal).toFixed(1)} L ${getX(0).toFixed(1)} ${getY(minVal).toFixed(1)} Z`;

  const activeIdx = hoveredIdx ?? series.length - 1;
  const active = series[activeIdx];
  const zeroY = getY(0);

  let breakEvenX: number | null = null;
  if (breakEvenYears !== null && series.length > 1) {
    const clampedYr = Math.min(series[series.length - 1].year, Math.max(series[0].year, breakEvenYears));
    const frac = (clampedYr - series[0].year) / Math.max(1, series[series.length - 1].year - series[0].year);
    breakEvenX = padL + frac * chartW;
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/70">
        <span className="font-bold text-slate-900 dark:text-white">Year {active.year} Snapshot</span>
        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <span className="text-emerald-700 dark:text-emerald-400">
            Buy Net Wealth: <strong>{formatCompactINR(active.buyerNetWorthRs)}</strong>
          </span>
          <span className="text-indigo-600 dark:text-indigo-400">
            Rent + SIP Corpus: <strong>{formatCompactINR(active.renterNetWorthRs)}</strong>
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full min-w-[300px]" role="img" aria-label="Rent versus Buy net worth trajectory chart">
          <defs>
            <linearGradient id="buyerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0, 0.33, 0.66, 1].map((f) => {
            const y = padT + chartH * f;
            return (
              <line key={f} x1={padL} x2={width - padR} y1={y} y2={y} stroke="currentColor" strokeDasharray="3 4" className="text-slate-200 dark:text-slate-800" />
            );
          })}

          {minVal < 0 && (
            <line x1={padL} x2={width - padR} y1={zeroY} y2={zeroY} stroke="currentColor" strokeWidth={1.2} className="text-slate-400 dark:text-slate-600" />
          )}

          <path d={buyerArea} fill="url(#buyerGrad)" />
          <path d={buyerPath} fill="none" stroke="#10b981" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          <path d={renterPath} fill="none" stroke="#6366f1" strokeWidth={3} strokeDasharray="6 4" strokeLinecap="round" strokeLinejoin="round" />

          {breakEvenX !== null && (
            <g>
              <line x1={breakEvenX} x2={breakEvenX} y1={padT} y2={padT + chartH} stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4 3" />
              <rect x={Math.min(width - 110, Math.max(padL, breakEvenX - 44))} y={2} width={92} height={18} rx={9} fill="#f59e0b" />
              <text
                x={Math.min(width - 110, Math.max(padL, breakEvenX - 44)) + 46}
                y={14}
                textAnchor="middle"
                className="fill-slate-950 text-[9px] font-bold"
              >
                Crossover ~{breakEvenYears?.toFixed(1)}y
              </text>
            </g>
          )}

          {series.map((p, idx) => {
            const x = getX(idx);
            const isFocused = idx === activeIdx;
            const hitW = chartW / Math.max(1, series.length);
            return (
              <g
                key={p.year}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <rect x={x - hitW / 2} y={padT} width={hitW} height={chartH} fill="transparent" />
                {isFocused && (
                  <>
                    <line x1={x} x2={x} y1={padT} y2={padT + chartH} stroke="currentColor" className="text-slate-300 dark:text-slate-700" />
                    <circle cx={x} cy={getY(p.buyerNetWorthRs)} r={5} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
                    <circle cx={x} cy={getY(p.renterNetWorthRs)} r={5} fill="#6366f1" stroke="#ffffff" strokeWidth={2} />
                  </>
                )}
                {(idx === 0 || idx === series.length - 1 || p.year % Math.max(1, Math.ceil(series.length / 6)) === 0) && (
                  <text x={x} y={height - 7} textAnchor="middle" className="fill-slate-500 text-[10px] font-medium dark:fill-slate-400">
                    Yr {p.year}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-600 dark:text-slate-400">
        <span className="flex items-center gap-1.5"><span className="h-1 w-4 rounded-full bg-emerald-500" />Buying Net Wealth (Equity − Closing Costs)</span>
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 border-t-2 border-dashed border-indigo-500" />Renting + Investing Savings (SIP)</span>
      </div>
    </div>
  );
}
