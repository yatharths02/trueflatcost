'use client';

import React, { useMemo, useState } from 'react';
import { MapPin, Search } from 'lucide-react';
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
      <label htmlFor="locality-lookup" className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200">
        Quick Locality Lookup <span className="text-xs font-normal text-slate-500 dark:text-slate-400">(choose the applicable local-body zone)</span>
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          id="locality-lookup"
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={matches.length > 0}
          aria-controls="locality-results"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search: Kharadi, Manjari Khurd, Hinjewadi, Wakad, Thane, Sohna..."
          className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
        />
      </div>
      {matches.length > 0 && (
        <ul id="locality-results" role="listbox" className="absolute z-20 mt-1.5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
          {matches.map((locality) => (
            <li key={`${locality.city}-${locality.name}`} role="option" aria-selected={false}>
              <button
                type="button"
                onClick={() => {
                  onSelect(locality);
                  setQuery('');
                }}
                className="w-full border-b border-slate-100 px-3.5 py-2.5 text-left transition last:border-b-0 hover:bg-emerald-50 dark:border-slate-800 dark:hover:bg-slate-800"
              >
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                  {locality.name} <span className="text-xs font-normal text-slate-500 dark:text-slate-400">· {locality.city}</span>
                </span>
                <span className="block text-xs text-emerald-700 dark:text-emerald-400">{locality.note}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {selectedLocality && (
        <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-xs text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-200">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span><strong>{selectedLocality.name}</strong>: {selectedLocality.note}</span>
          </span>
          <button
            type="button"
            onClick={onClear}
            className="px-1.5 font-bold text-emerald-700 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-white"
            aria-label="Clear locality selection"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
