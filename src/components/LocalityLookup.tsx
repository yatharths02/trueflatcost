'use client';

import React, { useMemo, useState } from 'react';
import { searchLocalities, type LocalityMapping } from '@/data/localities';

interface LocalityLookupProps {
  selectedLocality: LocalityMapping | null;
  onSelect: (locality: LocalityMapping) => void;
  onClear: () => void;
}

export function LocalityLookup({
  selectedLocality,
  onSelect,
  onClear,
}: LocalityLookupProps) {
  const [query, setQuery] = useState('');
  const matches = useMemo(() => searchLocalities(query), [query]);

  return (
    <div className="relative">
      <label htmlFor="locality-lookup" className="mb-1.5 block text-sm font-semibold text-slate-800">
        Quick Locality Lookup <span className="text-xs font-normal text-slate-500">(choose the applicable local-body zone)</span>
      </label>
      <input
        id="locality-lookup"
        type="search"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={matches.length > 0}
        aria-controls="locality-results"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search: Kharadi, Hinjewadi, Wakad, Thane, Sohna..."
        className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      {matches.length > 0 && (
        <ul id="locality-results" role="listbox" className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
          {matches.map((locality) => (
            <li key={`${locality.city}-${locality.name}`} role="option" aria-selected={false}>
              <button
                type="button"
                onClick={() => {
                  onSelect(locality);
                  setQuery('');
                }}
                className="w-full border-b border-slate-100 px-3 py-2.5 text-left transition last:border-b-0 hover:bg-indigo-50"
              >
                <span className="block text-sm font-semibold text-slate-900">
                  {locality.name} <span className="text-xs font-normal text-slate-500">· {locality.city}</span>
                </span>
                <span className="block text-xs text-indigo-700">{locality.note}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {selectedLocality && (
        <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs text-indigo-900">
          <span><strong>{selectedLocality.name}</strong>: {selectedLocality.note}</span>
          <button
            type="button"
            onClick={onClear}
            className="px-1 font-bold text-indigo-600 hover:text-indigo-900"
            aria-label="Clear locality selection"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
