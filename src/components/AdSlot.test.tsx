// @vitest-environment jsdom

import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AdSlot } from '@/components/AdSlot';

describe('AdSlot', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
  });

  it('does not render without a valid publisher and numeric ad unit ID', () => {
    vi.stubEnv('NEXT_PUBLIC_ADSENSE_CLIENT', 'ca-pub-1234567890123456');
    render(<AdSlot slot="home_below_calc" />);
    expect(screen.queryByText('Advertisement')).toBeNull();
  });

  it('uses the configured AdSense ad unit ID', () => {
    vi.stubEnv('NEXT_PUBLIC_ADSENSE_CLIENT', 'ca-pub-1234567890123456');
    vi.stubEnv('NEXT_PUBLIC_ADSENSE_SLOT_HOME_BELOW_CALC', '1234567890');

    const { container } = render(<AdSlot slot="home_below_calc" />);

    expect(screen.getByText('Advertisement')).not.toBeNull();
    expect(container.querySelector('ins')?.getAttribute('data-ad-client')).toBe('ca-pub-1234567890123456');
    expect(container.querySelector('ins')?.getAttribute('data-ad-slot')).toBe('1234567890');
  });
});
