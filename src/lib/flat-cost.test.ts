import { describe, expect, it } from 'vitest';
import { ZONES, calcEmi, calcModt } from '@/data/zones';
import { calculateFlatCost } from '@/lib/flat-cost';
import { getSiteUrl } from '@/lib/site-url';

describe('calcEmi', () => {
  it('calculates a standard monthly EMI', () => {
    expect(calcEmi(5000000, 8.25, 20)).toBeCloseTo(42603.28, 1);
  });

  it('returns zero for invalid loan or tenure', () => {
    expect(calcEmi(0, 8.25, 20)).toBe(0);
    expect(calcEmi(5000000, 8.25, 0)).toBe(0);
  });

  it('handles zero-interest loans', () => {
    expect(calcEmi(1200000, 0, 10)).toBe(10000);
  });
});

describe('calcModt', () => {
  it('caps Maharashtra MODT at the statutory loan and fee caps', () => {
    expect(calcModt('pune_pmc', 10000000)).toBe(31418);
    expect(calcModt('pune_pmc', 700000000)).toBe(2001418);
  });

  it('uses zone-specific rates', () => {
    expect(calcModt('bengaluru_bbmp', 5000000)).toBe(25000);
    expect(calcModt('chennai_tn', 10000000)).toBe(40000);
  });

  it('returns zero for no loan', () => {
    expect(calcModt('pune_pmc', 0)).toBe(0);
  });
});

describe('calculateFlatCost', () => {
  const pune = ZONES.find((zone) => zone.id === 'pune_pmc')!;

  it('calculates Pune under-construction purchase components', () => {
    const result = calculateFlatCost({
      zone: pune,
      deal: 'uc',
      owner: 'male',
      basePriceL: 75,
      parkingL: 5,
      possessionL: 1.75,
      brokeragePct: 1,
      brokerGst: true,
      finMode: 'loan',
      downPct: 20,
      ratePct: 8.25,
      tenureYrs: 20,
    });

    expect(result.agreementRs).toBe(8000000);
    expect(result.stampDutyRs).toBe(560000);
    expect(result.regFeeRs).toBe(30000);
    expect(result.gstRs).toBe(400000);
    expect(result.loanRs).toBe(6400000);
  });

  it('applies the Noida women-only flat stamp-duty rebate once', () => {
    const noida = ZONES.find((zone) => zone.id === 'noida_up')!;
    const result = calculateFlatCost({
      zone: noida,
      deal: 'uc',
      owner: 'women',
      basePriceL: 100,
      parkingL: 0,
      possessionL: 0,
      brokeragePct: 1,
      brokerGst: true,
      finMode: 'cash',
      downPct: 20,
      ratePct: 8.25,
      tenureYrs: 20,
    });

    expect(result.stampDutyRs).toBeCloseTo(690000, 5);
  });

  it('excludes GST and possession costs for resale purchases', () => {
    const result = calculateFlatCost({
      zone: pune,
      deal: 'resale',
      owner: 'male',
      basePriceL: 75,
      parkingL: 5,
      possessionL: 1.75,
      brokeragePct: 1,
      brokerGst: true,
      finMode: 'cash',
      downPct: 20,
      ratePct: 8.25,
      tenureYrs: 20,
    });

    expect(result.gstRs).toBe(0);
    expect(result.extrasRs).toBe(75000 + 35000 + 13500);
  });

  it('returns an RBI minimum down-payment guardrail', () => {
    const result = calculateFlatCost({
      zone: pune,
      deal: 'uc',
      owner: 'male',
      basePriceL: 500,
      parkingL: 0,
      possessionL: 0,
      brokeragePct: 1,
      brokerGst: false,
      finMode: 'loan',
      downPct: 20,
      ratePct: 8.25,
      tenureYrs: 20,
    });

    expect(result.rbiMinDown).toBe(25);
  });

  it('applies 1% GST for under-construction affordable housing up to ₹45L', () => {
    const result = calculateFlatCost({
      zone: pune,
      deal: 'uc',
      owner: 'male',
      basePriceL: 40,
      parkingL: 2,
      possessionL: 1,
      brokeragePct: 1,
      brokerGst: false,
      finMode: 'loan',
      downPct: 20,
      ratePct: 8.25,
      tenureYrs: 20,
    });

    expect(result.gstPct).toBe(1);
    expect(result.gstRs).toBe(42000);
  });
});

describe('getSiteUrl', () => {
  it('uses the production default when the setting is empty', () => {
    expect(getSiteUrl('  ')).toBe('https://trueflatcost.in');
  });

  it('normalizes a bare hostname and trailing slash', () => {
    expect(getSiteUrl(' example.com/ ')).toBe('https://example.com');
  });

  it('preserves explicit HTTP and HTTPS schemes', () => {
    expect(getSiteUrl('http://example.com/')).toBe('http://example.com');
    expect(getSiteUrl('https://example.com/path/')).toBe('https://example.com/path');
  });

  it('falls back safely when the configured URL is malformed or unsupported', () => {
    expect(getSiteUrl('not a url')).toBe('https://trueflatcost.in');
    expect(getSiteUrl('ftp://example.com')).toBe('https://trueflatcost.in');
  });

  it('accepts a quoted hostname from an environment setting', () => {
    expect(getSiteUrl('"example.com/"')).toBe('https://example.com');
  });
});
