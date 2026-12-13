import { describe, expect, it } from 'vitest';
import { calcEmi, calcModt, getZoneByRoute, ZONES } from '@/data/zones';
import { CITY_GUIDES } from '@/data/guides';

describe('jurisdiction zone data', () => {
  it('keeps zone IDs and generated route paths unique', () => {
    const ids = ZONES.map((zone) => zone.id);
    const paths = ZONES.map((zone) => `${zone.citySlug}/${zone.localitySlug}`);

    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('retains existing public routes and resolves added jurisdiction routes', () => {
    expect(getZoneByRoute('pune', 'wagholi-pmc')?.id).toBe('pune_pmc');
    expect(getZoneByRoute('pune', 'gram-panchayat-fringe')?.id).toBe('pune_gp');
    expect(getZoneByRoute('gurgaon', 'haryana-urban-flat-cost')?.id).toBe('gurgaon_urban');
    expect(getZoneByRoute('pune', 'pcmc-wakad-punawale-calculator')?.id).toBe('pune_pcmc');
    expect(getZoneByRoute('gurgaon', 'sohna-outside-mc-rural')?.id).toBe('gurgaon_rural');
    expect(getZoneByRoute('unknown', 'unknown')).toBeUndefined();
  });

  it('keeps every city-guide calculator link pointed at a generated zone route', () => {
    for (const guide of CITY_GUIDES) {
      const [, citySlug, localitySlug] = guide.calcPath.split('/');
      expect(getZoneByRoute(citySlug, localitySlug)).toBeDefined();
    }
  });
});

describe('calcEmi', () => {
  it('handles invalid amounts, zero interest, and a standard loan', () => {
    expect(calcEmi(0, 8, 20)).toBe(0);
    expect(calcEmi(100000, 8, 0)).toBe(0);
    expect(calcEmi(120000, 0, 10)).toBe(1000);
    expect(calcEmi(5000000, 8.25, 20)).toBeCloseTo(42603.28, 1);
  });
});

describe('calcModt', () => {
  it('returns zero for no loan', () => {
    expect(calcModt('pune_pmc', 0)).toBe(0);
  });

  it('applies Maharashtra rates to each supported jurisdiction prefix', () => {
    for (const zoneId of ['pune_pcmc', 'mumbai_bmc', 'thane_tmc', 'navi_mumbai_nmmc']) {
      expect(calcModt(zoneId, 1000000)).toBe(4418);
    }
    expect(calcModt('pune_pmc', 700000000)).toBe(2001418);
  });

  it('applies Bengaluru and Hyderabad MODT rates', () => {
    expect(calcModt('bengaluru_bmrda', 1000000)).toBe(5000);
    expect(calcModt('hyderabad_hmda', 1000000)).toBe(5000);
  });

  it('applies the Chennai capped rate', () => {
    expect(calcModt('chennai_tn', 1000000)).toBe(5000);
    expect(calcModt('chennai_tn', 10000000)).toBe(40000);
  });

  it('applies Uttar Pradesh and fallback mortgage estimates', () => {
    expect(calcModt('noida_up', 1000000)).toBe(5000);
    expect(calcModt('delhi_nct', 1000000)).toBe(2500);
    expect(calcModt('gurgaon_rural', 1000000)).toBe(2500);
  });
});
