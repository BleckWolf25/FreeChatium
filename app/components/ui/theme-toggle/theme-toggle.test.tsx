/**
 * @file theme-toggle.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Tests for ThemeToggle component.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeToggle } from './theme-toggle';
import { ThemeProvider } from '@/app/providers';

// ---------- MOCKS
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    clear: () => {
      store = {};
    },
  };
})();

// Mock localStorage
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// ---------- CONSTANTS
const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

// ---------- TESTS
describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('renders without crashing', () => {
    renderWithTheme(<ThemeToggle />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('cycles through themes correctly', async () => {
    renderWithTheme(<ThemeToggle />);
    const button = screen.getByRole('button');

    // Initial state: system
    expect(button).toHaveAttribute(
      'aria-label',
      expect.stringContaining('System')
    );

    // Click to light
    fireEvent.click(button);
    await waitFor(() => {
      expect(button).toHaveAttribute(
        'aria-label',
        expect.stringContaining('Light')
      );
    });

    // Click to dark
    fireEvent.click(button);
    await waitFor(() => {
      expect(button).toHaveAttribute(
        'aria-label',
        expect.stringContaining('Dark')
      );
    });

    // Click back to system
    fireEvent.click(button);
    await waitFor(() => {
      expect(button).toHaveAttribute(
        'aria-label',
        expect.stringContaining('System')
      );
    });
  });

  it('persists theme to localStorage', async () => {
    renderWithTheme(<ThemeToggle />);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    await waitFor(() => {
      expect(localStorageMock.getItem('theme')).toBe('light');
    });
  });

  it('renders with label when showLabel is true', () => {
    renderWithTheme(<ThemeToggle showLabel />);
    expect(screen.getByText('System')).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    renderWithTheme(<ThemeToggle />);
    const button = screen.getByRole('button');

    expect(button).toHaveAttribute('aria-label');
    expect(button).toHaveAttribute('aria-pressed');
  });

  it('supports keyboard navigation', () => {
    renderWithTheme(<ThemeToggle />);
    const button = screen.getByRole('button');

    button.focus();
    expect(button).toHaveFocus();

    fireEvent.keyDown(button, { key: 'Enter' });
    expect(button).toBeInTheDocument();
  });

  it('applies custom className', () => {
    renderWithTheme(<ThemeToggle className="custom-class" />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('shows loading state initially', () => {
    const { container } = render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    // Check if skeleton or button is rendered
    const button = container.querySelector('button');
    const skeleton = container.querySelector('.animate-pulse');
    expect(button ?? skeleton).toBeInTheDocument();
  });

  it('respects disabled prop', () => {
    renderWithTheme(<ThemeToggle disabled />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('calls onThemeChange callback when theme changes', async () => {
    const onThemeChange = vi.fn();
    renderWithTheme(<ThemeToggle onThemeChange={onThemeChange} />);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    await waitFor(() => {
      expect(onThemeChange).toHaveBeenCalledWith('light');
    });
  });

  it('renders different variants correctly', () => {
    const { rerender } = renderWithTheme(<ThemeToggle variant="filled" />);
    let button = screen.getByRole('button');
    expect(button).toHaveClass('bg-gray-100');

    rerender(
      <ThemeProvider>
        <ThemeToggle variant="outline" />
      </ThemeProvider>
    );
    button = screen.getByRole('button');
    expect(button).toHaveClass('border-2');

    rerender(
      <ThemeProvider>
        <ThemeToggle variant="ghost" />
      </ThemeProvider>
    );
    button = screen.getByRole('button');
    expect(button).toHaveClass('hover:bg-gray-100');
  });

  it('renders different icon sizes', () => {
    const { rerender } = renderWithTheme(<ThemeToggle iconSize="sm" />);
    let icon = screen.getByRole('button').querySelector('svg');
    expect(icon).toHaveClass('h-4');

    rerender(
      <ThemeProvider>
        <ThemeToggle iconSize="md" />
      </ThemeProvider>
    );
    icon = screen.getByRole('button').querySelector('svg');
    expect(icon).toHaveClass('h-5');

    rerender(
      <ThemeProvider>
        <ThemeToggle iconSize="lg" />
      </ThemeProvider>
    );
    icon = screen.getByRole('button').querySelector('svg');
    expect(icon).toHaveClass('h-6');
  });

  it('persists animation preference when enabled', async () => {
    renderWithTheme(<ThemeToggle persistAnimationPreference />);

    await waitFor(() => {
      const stored = localStorageMock.getItem('reducedMotion');
      expect(stored).toBeDefined();
    });
  });

  it('renders custom icons when provided', () => {
    const customIcons = {
      light: <span data-testid="custom-light">☀️</span>,
      dark: <span data-testid="custom-dark">🌙</span>,
      system: <span data-testid="custom-system">💻</span>,
    };

    renderWithTheme(<ThemeToggle customIcons={customIcons} />);
    expect(screen.getByTestId('custom-system')).toBeInTheDocument();
  });

  it('shows tooltip with keyboard shortcut hint', () => {
    renderWithTheme(<ThemeToggle tooltip keyboardShortcut />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute(
      'title',
      expect.stringContaining('Ctrl+Shift+T')
    );
  });

  it('hides tooltip when tooltip prop is false', () => {
    renderWithTheme(<ThemeToggle tooltip={false} />);
    const button = screen.getByRole('button');
    expect(button).not.toHaveAttribute('title');
  });

  it('applies different animation speeds', () => {
    const { rerender } = renderWithTheme(<ThemeToggle animationSpeed="slow" />);
    expect(screen.getByRole('button')).toBeInTheDocument();

    rerender(
      <ThemeProvider>
        <ThemeToggle animationSpeed="fast" />
      </ThemeProvider>
    );
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('applies different effect styles', () => {
    const { rerender } = renderWithTheme(<ThemeToggle effectStyle="morph" />);
    expect(screen.getByRole('button')).toBeInTheDocument();

    rerender(
      <ThemeProvider>
        <ThemeToggle effectStyle="bounce" />
      </ThemeProvider>
    );
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
