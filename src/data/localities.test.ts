import { describe, expect, it } from 'vitest';
import { LOCALITIES, searchLocalities } from '@/data/localities';
import { ZONES } from '@/data/zones';

describe('locality lookup data', () => {
  it('maps every locality to a known jurisdiction and provides its display data', () => {
    const zoneIds = new Set(ZONES.map((zone) => zone.id));

    expect(LOCALITIES.length).toBeGreaterThan(0);
    for (const locality of LOCALITIES) {
      expect(locality.name.trim()).not.toBe('');
      expect(locality.city.trim()).not.toBe('');
      expect(locality.note.trim()).not.toBe('');
      expect(zoneIds.has(locality.zoneId)).toBe(true);
    }
  });
});

describe('searchLocalities', () => {
  it('returns no results for blank queries or non-positive limits', () => {
    expect(searchLocalities('')).toEqual([]);
    expect(searchLocalities('   ')).toEqual([]);
    expect(searchLocalities('Pune', 0)).toEqual([]);
    expect(searchLocalities('Pune', -1)).toEqual([]);
  });

  it('matches locality names without case sensitivity or surrounding whitespace', () => {
    expect(searchLocalities('  kHaRaDi  ')[0]?.name).toBe('Kharadi');
  });

  it('matches city names and jurisdiction notes', () => {
    expect(searchLocalities('Navi Mumbai')[0]?.zoneId).toBe('navi_mumbai_nmmc');
    expect(searchLocalities('PMRDA fringe')[0]?.zoneId).toBe('pune_pmrda');
  });

  it('returns an empty result for unmatched queries and respects the result limit', () => {
    expect(searchLocalities('Atlantis')).toEqual([]);
    expect(searchLocalities('Pune')).toHaveLength(6);
    expect(searchLocalities('Pune', 2)).toHaveLength(2);
  });
});
