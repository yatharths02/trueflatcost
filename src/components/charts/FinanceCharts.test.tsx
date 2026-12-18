// @vitest-environment jsdom

import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import {
  AmortizationBarChart,
  InteractiveDonutChart,
  NetWorthTrajectoryChart,
} from '@/components/charts/FinanceCharts';

describe('FinanceCharts', () => {
  afterEach(cleanup);

  it('renders InteractiveDonutChart and updates center metric on legend hover', () => {
    render(
      <InteractiveDonutChart
        segments={[
          { id: 'base', label: 'Base Property', value: 10000000, color: '#0f172a' },
          { id: 'stamp', label: 'Stamp Duty', value: 700000, color: '#10b981' },
        ]}
        centerLabel="All-In Cost"
        centerValue="₹1.07 Cr"
      />,
    );

    expect(screen.getByText('All-In Cost')).toBeTruthy();
    const stampBtn = screen.getByRole('button', { name: /Stamp Duty/i });
    fireEvent.mouseEnter(stampBtn);
    expect(screen.getByText(/6\.5% of total/)).toBeTruthy();
    fireEvent.mouseLeave(stampBtn);
    expect(screen.getByText('All-In Cost')).toBeTruthy();
  });

  it('renders AmortizationBarChart and handles empty schedules cleanly', () => {
    const { container, rerender } = render(<AmortizationBarChart schedule={[]} />);
    expect(container.firstChild).toBeNull();

    rerender(
      <AmortizationBarChart
        schedule={[
          { year: 1, principalPaidRs: 200000, interestPaidRs: 400000, prepaymentRs: 100000, closingBalanceRs: 4700000 },
          { year: 2, principalPaidRs: 230000, interestPaidRs: 370000, prepaymentRs: 100000, closingBalanceRs: 4370000 },
        ]}
      />,
    );
    expect(screen.getByRole('img', { name: /Year-by-year loan amortization chart/i })).toBeTruthy();
    expect(screen.getByText(/Prepayment/)).toBeTruthy();
  });

  it('renders NetWorthTrajectoryChart with crossover marker and handles empty series', () => {
    const { container, rerender } = render(<NetWorthTrajectoryChart series={[]} breakEvenYears={null} />);
    expect(container.firstChild).toBeNull();

    rerender(
      <NetWorthTrajectoryChart
        breakEvenYears={6.5}
        series={[
          { year: 1, buyerNetWorthRs: 1000000, renterNetWorthRs: 2200000, homeValueRs: 10500000, remainingLoanRs: 7800000 },
          { year: 10, buyerNetWorthRs: 14000000, renterNetWorthRs: 11000000, homeValueRs: 16200000, remainingLoanRs: 4500000 },
        ]}
      />,
    );
    expect(screen.getByRole('img', { name: /Rent versus Buy net worth trajectory chart/i })).toBeTruthy();
    expect(screen.getByText(/Crossover ~6\.5y/)).toBeTruthy();
  });
});
