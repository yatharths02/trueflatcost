// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import SiteNavigation from '@/components/SiteNavigation';

describe('SiteNavigation', () => {
  afterEach(cleanup);

  it('opens the tools menu on hover and closes it when the pointer leaves', () => {
    render(<SiteNavigation />);
    const toolsButton = screen.getByRole('button', { name: /Tools/ });
    const toolsMenu = toolsButton.parentElement;

    expect(toolsButton.getAttribute('aria-expanded')).toBe('false');
    fireEvent.mouseEnter(toolsMenu!);

    expect(toolsButton.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('link', { name: 'Rent vs Buy' })).not.toBeNull();
    expect(screen.getByRole('link', { name: 'Home affordability' })).not.toBeNull();

    fireEvent.mouseLeave(toolsMenu!);
    expect(toolsButton.getAttribute('aria-expanded')).toBe('false');
  });

  it('opens the explore menu on click and closes it on Escape', () => {
    render(<SiteNavigation />);
    const exploreButton = screen.getByRole('button', { name: /Explore/ });
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });

    fireEvent.click(exploreButton);
    expect(exploreButton.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('link', { name: 'Pune' })).not.toBeNull();
    expect(screen.getByRole('link', { name: /Pune — PMC/ })).not.toBeNull();

    fireEvent.keyDown(navigation, { key: 'Escape' });
    expect(exploreButton.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(exploreButton);
  });

  it('closes an open menu when the user clicks outside navigation', () => {
    render(<SiteNavigation />);
    const toolsButton = screen.getByRole('button', { name: /Tools/ });

    fireEvent.click(toolsButton);
    expect(toolsButton.getAttribute('aria-expanded')).toBe('true');
    fireEvent.pointerDown(document.body);

    expect(toolsButton.getAttribute('aria-expanded')).toBe('false');
  });
});
