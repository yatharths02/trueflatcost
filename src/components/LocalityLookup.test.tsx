// @vitest-environment jsdom

import React, { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import FlatCostCalculator from '@/components/FlatCostCalculator';
import { LocalityLookup } from '@/components/LocalityLookup';
import type { LocalityMapping } from '@/data/localities';

function LocalityLookupHarness() {
  const [selectedLocality, setSelectedLocality] = useState<LocalityMapping | null>(null);

  return (
    <LocalityLookup
      selectedLocality={selectedLocality}
      onSelect={setSelectedLocality}
      onClear={() => setSelectedLocality(null)}
    />
  );
}

describe('LocalityLookup', () => {
  afterEach(cleanup);

  it('searches, selects, and clears a locality accessibly', () => {
    const { container } = render(<LocalityLookupHarness />);
    const input = screen.getByRole('combobox');

    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('listbox')).toBeNull();

    fireEvent.change(input, { target: { value: 'Wakad' } });
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('listbox')).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Wakad/ }));
    expect((input as HTMLInputElement).value).toBe('');
    expect(screen.getByText('Wakad')).not.toBeNull();
    expect(screen.getByText(/PCMC/)).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Clear locality selection' }));
    expect(screen.queryByText('Wakad')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Clear locality selection' })).toBeNull();

    expect(container.querySelector('#locality-results')).toBeNull();
  });

  it('does not render suggestions when the query has no matches', () => {
    render(
      <LocalityLookup
        selectedLocality={null}
        onSelect={vi.fn()}
        onClear={vi.fn()}
      />,
    );
    const input = screen.getByRole('combobox');

    fireEvent.change(input, { target: { value: 'Atlantis' } });

    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('updates the calculator jurisdiction from a locality and clears the label on manual change', () => {
    render(<FlatCostCalculator initialZoneId="pune_pmc" />);
    const localityInput = screen.getByRole('combobox', { name: /Quick Locality Lookup/ });
    const zoneSelect = screen.getByLabelText('City & Local Body Zone') as HTMLSelectElement;

    fireEvent.change(localityInput, { target: { value: 'Wakad' } });
    fireEvent.click(screen.getByRole('button', { name: /Wakad/ }));

    expect(zoneSelect.value).toBe('pune_pcmc');
    expect(screen.getByText(/PCMC municipal limits are modeled/)).not.toBeNull();
    expect(screen.getByText('Wakad')).not.toBeNull();

    fireEvent.change(zoneSelect, { target: { value: 'pune_gp' } });

    expect(zoneSelect.value).toBe('pune_gp');
    expect(screen.queryByText('Wakad')).toBeNull();
    expect(screen.getByText(/Modeled at 4%/)).not.toBeNull();
  });
});
