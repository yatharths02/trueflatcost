// @vitest-environment jsdom

import React, { useState } from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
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
    expect(screen.getByText(/models 3% stamp duty for men and 2% for women-only/)).not.toBeNull();
  });

  it('keeps loan inputs editable after they are cleared', () => {
    render(<FlatCostCalculator initialZoneId="pune_pmc" />);
    const downPayment = screen.getByLabelText('Down Payment (%)') as HTMLInputElement;
    const rate = screen.getByLabelText('Rate (% p.a.)') as HTMLInputElement;
    const tenure = screen.getByLabelText('Tenure (Yrs)') as HTMLInputElement;

    fireEvent.change(downPayment, { target: { value: '' } });
    fireEvent.change(rate, { target: { value: '' } });
    fireEvent.change(tenure, { target: { value: '' } });

    expect(downPayment.value).toBe('');
    expect(rate.value).toBe('');
    expect(tenure.value).toBe('');

    fireEvent.change(downPayment, { target: { value: '30' } });
    fireEvent.change(rate, { target: { value: '7.5' } });
    fireEvent.change(tenure, { target: { value: '15' } });

    expect(downPayment.value).toBe('30');
    expect(rate.value).toBe('7.5');
    expect(tenure.value).toBe('15');

    fireEvent.change(downPayment, { target: { value: '95' } });
    expect(downPayment.value).toBe('95');
    fireEvent.blur(downPayment);
    expect(downPayment.value).toBe('90');

    fireEvent.change(rate, { target: { value: '0' } });
    fireEvent.blur(rate);
    expect(rate.value).toBe('1');

    fireEvent.change(tenure, { target: { value: '40' } });
    fireEvent.blur(tenure);
    expect(tenure.value).toBe('35');
  });

  it('keeps property cost inputs editable and validates their bounds on blur', () => {
    render(<FlatCostCalculator initialZoneId="pune_pmc" />);
    const parking = screen.getByLabelText('Parking & Infra (₹L)') as HTMLInputElement;
    const possession = screen.getByLabelText('Possession & Maint (₹L)') as HTMLInputElement;

    fireEvent.change(parking, { target: { value: '' } });
    fireEvent.change(possession, { target: { value: '' } });
    expect(parking.value).toBe('');
    expect(possession.value).toBe('');

    fireEvent.change(parking, { target: { value: '5.5' } });
    fireEvent.change(possession, { target: { value: '2.25' } });
    expect(parking.value).toBe('5.5');
    expect(possession.value).toBe('2.25');

    fireEvent.change(parking, { target: { value: '-1' } });
    fireEvent.blur(parking);
    expect(parking.value).toBe('0');

    fireEvent.change(possession, { target: { value: '-1' } });
    fireEvent.blur(possession);
    expect(possession.value).toBe('0');
  });

  it('validates brokerage after the user finishes editing', () => {
    render(<FlatCostCalculator initialZoneId="pune_pmc" />);
    fireEvent.click(screen.getByRole('button', { name: 'Resale' }));
    const brokerage = screen.getByLabelText('Brokerage (%)') as HTMLInputElement;

    fireEvent.change(brokerage, { target: { value: '' } });
    expect(brokerage.value).toBe('');

    fireEvent.change(brokerage, { target: { value: '6' } });
    expect(brokerage.value).toBe('6');
    fireEvent.blur(brokerage);
    expect(brokerage.value).toBe('5');
  });

  it('shows an itemized running-cost estimate and the relevant city guide', () => {
    render(<FlatCostCalculator initialZoneId="pune_pmc" />);

    const guideLink = screen.getByRole('link', { name: 'Read the Pune cost guide →' });
    expect(guideLink.getAttribute('href')).toBe('/guides/pune');

    fireEvent.click(screen.getByText('View itemized cost breakdown'));
    const table = screen.getByRole('table', { name: 'Estimated cost breakdown' });
    const rows = within(table).getAllByRole('row');

    expect(within(rows[rows.length - 1]).getByText('₹95,36,498')).not.toBeNull();
    expect(screen.getByText(/TDS u\/s 194-IA: ₹83,000 is deducted from the seller/)).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'All-Cash (No Loan)' }));
    expect(within(table).queryByText('MODT and bank fees')).toBeNull();
  });
});
