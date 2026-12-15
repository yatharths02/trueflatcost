// @vitest-environment jsdom

import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FeedbackForm } from '@/components/FeedbackForm';

describe('FeedbackForm', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.unstubAllEnvs();
  });

  it('clearly reports when feedback is saved locally but not sent', async () => {
    vi.stubEnv('NEXT_PUBLIC_FEEDBACK_ENDPOINT', '');
    render(<FeedbackForm />);

    fireEvent.change(screen.getByPlaceholderText(/Report a stamp duty/), {
      target: { value: 'Please verify this rate.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Submit Feedback' }));

    expect(await screen.findByText(/Saved only in this browser; it has not been sent/)).not.toBeNull();
    expect(JSON.parse(localStorage.getItem('trueflatcost_feedback') || '[]')).toEqual([
      expect.objectContaining({ message: 'Please verify this rate.' }),
    ]);
  });
});
