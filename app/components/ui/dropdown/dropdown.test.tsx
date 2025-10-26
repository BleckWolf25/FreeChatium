/**
 * @file dropdown.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Dropdown component tests.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
/* eslint-disable @typescript-eslint/no-non-null-assertion */
// ---------- IMPORTS
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Dropdown } from './dropdown';

// ---------- TESTS
describe('Dropdown', () => {
  const mockItems = [
    { label: 'Item 1', value: '1' },
    { label: 'Item 2', value: '2', selected: true },
    { type: 'divider' as const },
    { label: 'Item 3', value: '3', disabled: true },
  ];

  it('renders trigger element', () => {
    render(<Dropdown trigger={<button>Open</button>} items={mockItems} />);
    expect(screen.getByText('Open')).toBeInTheDocument();
  });

  it('opens menu on trigger click', () => {
    render(<Dropdown trigger={<button>Open</button>} items={mockItems} />);
    fireEvent.click(screen.getByText('Open'));
    expect(screen.getByText('Item 1')).toBeInTheDocument();
  });

  it('calls onSelect when item is clicked', () => {
    const onSelect = vi.fn();
    render(
      <Dropdown
        trigger={<button>Open</button>}
        items={mockItems}
        onSelect={onSelect}
      />
    );
    fireEvent.click(screen.getByText('Open'));
    fireEvent.click(screen.getByText('Item 1'));
    expect(onSelect).toHaveBeenCalledWith('1');
  });

  it('does not open when disabled', () => {
    render(
      <Dropdown trigger={<button>Open</button>} items={mockItems} disabled />
    );
    fireEvent.click(screen.getByText('Open'));
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });

  it('filters items when searchable', async () => {
    render(
      <Dropdown trigger={<button>Open</button>} items={mockItems} searchable />
    );
    fireEvent.click(screen.getByText('Open'));
    const searchInput = screen.getByPlaceholderText('Search...');
    fireEvent.change(searchInput, { target: { value: 'Item 1' } });
    await new Promise((resolve) => setTimeout(resolve, 350));
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.queryByText('Item 2')).not.toBeInTheDocument();
  });

  it('navigates with arrow keys', () => {
    const onSelect = vi.fn();
    render(
      <Dropdown
        trigger={<button>Open</button>}
        items={mockItems}
        onSelect={onSelect}
      />
    );
    fireEvent.click(screen.getByText('Open'));
    const item1 = screen.getByText('Item 1');
    fireEvent.keyDown(item1.closest('button')!, { key: 'ArrowDown' });
    fireEvent.keyDown(item1.closest('button')!, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledWith('1');
  });
});
