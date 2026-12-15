// @vitest-environment jsdom

import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import FlatCostCalculator from '@/components/FlatCostCalculator';

describe('FlatCostCalculator affiliate link', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
  });

  it('does not render a broken placeholder when no loan affiliate URL is configured', () => {
    vi.stubEnv('NEXT_PUBLIC_AFFILIATE_LOAN_URL', '');
    render(<FlatCostCalculator />);

    expect(screen.queryByRole('link', { name: /Check Home Loan Pre-Approval/ })).toBeNull();
  });

  it('uses the configured sponsored loan affiliate URL', () => {
    vi.stubEnv('NEXT_PUBLIC_AFFILIATE_LOAN_URL', 'https://example.com/loan-offers');
    render(<FlatCostCalculator />);

    const link = screen.getByRole('link', { name: /Check Home Loan Pre-Approval/ });
    expect(link.getAttribute('href')).toBe('https://example.com/loan-offers');
    expect(link.getAttribute('rel')).toContain('sponsored');
  });
});

describe('FlatCostCalculator purchase price defaults', () => {
  afterEach(cleanup);

  it('starts the general calculator at ₹1 crore and keeps locality defaults specific', () => {
    const { unmount } = render(<FlatCostCalculator />);
    expect((screen.getByRole('slider') as HTMLInputElement).value).toBe('100');

    unmount();
    render(<FlatCostCalculator initialZoneId="pune_pmc" />);
    expect((screen.getByRole('slider') as HTMLInputElement).value).toBe('78');
  });
});
