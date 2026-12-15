// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import AffordabilityCalculator from '@/components/AffordabilityCalculator';
import LoanEmiCalculator from '@/components/LoanEmiCalculator';
import RentVsBuyCalculator from '@/components/RentVsBuyCalculator';

describe('property planning tools', () => {
  afterEach(cleanup);

  it('keeps rent and purchase fields editable when cleared', () => {
    render(<RentVsBuyCalculator />);
    const rent = screen.getByLabelText('Comparable monthly rent') as HTMLInputElement;
    const price = screen.getByLabelText('Home purchase price') as HTMLInputElement;

    expect(price.value).toBe('100');
    fireEvent.change(rent, { target: { value: '' } });
    fireEvent.change(price, { target: { value: '' } });
    expect(rent.value).toBe('');
    expect(price.value).toBe('');

    fireEvent.change(rent, { target: { value: '45000' } });
    fireEvent.change(price, { target: { value: '95' } });
    expect(rent.value).toBe('45000');
    expect(price.value).toBe('95');
    expect(screen.queryByText(/NaN/)).toBeNull();
  });

  it('keeps affordability inputs editable when cleared', () => {
    render(<AffordabilityCalculator />);
    const income = screen.getByLabelText('Monthly take-home income') as HTMLInputElement;
    const debt = screen.getByLabelText('Existing monthly EMIs and debt') as HTMLInputElement;

    fireEvent.change(income, { target: { value: '' } });
    fireEvent.change(debt, { target: { value: '' } });
    expect(income.value).toBe('');
    expect(debt.value).toBe('');

    fireEvent.change(income, { target: { value: '180000' } });
    fireEvent.change(debt, { target: { value: '25000' } });
    expect(income.value).toBe('180000');
    expect(debt.value).toBe('25000');
    expect(screen.queryByText(/NaN/)).toBeNull();
  });

  it('keeps EMI inputs editable when cleared', () => {
    render(<LoanEmiCalculator />);
    const amount = screen.getByLabelText('Loan amount') as HTMLInputElement;

    fireEvent.change(amount, { target: { value: '' } });
    expect(amount.value).toBe('');
    fireEvent.change(amount, { target: { value: '65' } });
    expect(amount.value).toBe('65');
    expect(screen.queryByText(/NaN/)).toBeNull();
  });
});
