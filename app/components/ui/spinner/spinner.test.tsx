/**
 * @file spinner.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Spinner test file.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Spinner } from './spinner';

// ---------- TESTS
describe('Spinner', () => {
  describe('Rendering', () => {
    it('renders spinner correctly', () => {
      const { container } = render(<Spinner size="md" />);
      expect(container.querySelector('svg')).toBeInTheDocument();
    });

    it('has aria-hidden attribute by default', () => {
      const { container } = render(<Spinner size="md" />);
      expect(container.querySelector('svg')).toHaveAttribute(
        'aria-hidden',
        'true'
      );
    });

    it('has animate-spin class', () => {
      const { container } = render(<Spinner size="md" />);
      expect(container.querySelector('svg')).toHaveClass('animate-spin');
    });

    it('renders with label', () => {
      const { container } = render(
        <Spinner size="md" label="Loading content" />
      );
      expect(container.querySelector('svg')).toHaveAttribute(
        'aria-label',
        'Loading content'
      );
      expect(container.querySelector('svg')).toHaveAttribute(
        'aria-hidden',
        'false'
      );
    });
  });

  describe('Sizes', () => {
    it('applies xs size', () => {
      const { container } = render(<Spinner size="xs" />);
      expect(container.querySelector('svg')).toHaveClass('h-3', 'w-3');
    });

    it('applies sm size', () => {
      const { container } = render(<Spinner size="sm" />);
      expect(container.querySelector('svg')).toHaveClass('h-3.5', 'w-3.5');
    });

    it('applies md size', () => {
      const { container } = render(<Spinner size="md" />);
      expect(container.querySelector('svg')).toHaveClass('h-4', 'w-4');
    });

    it('applies lg size', () => {
      const { container } = render(<Spinner size="lg" />);
      expect(container.querySelector('svg')).toHaveClass('h-5', 'w-5');
    });

    it('applies xl size', () => {
      const { container } = render(<Spinner size="xl" />);
      expect(container.querySelector('svg')).toHaveClass('h-6', 'w-6');
    });
  });

  describe('Colors', () => {
    it('applies primary color', () => {
      const { container } = render(<Spinner color="primary" />);
      expect(container.querySelector('svg')).toHaveClass('text-gray-900');
    });

    it('applies destructive color', () => {
      const { container } = render(<Spinner color="destructive" />);
      expect(container.querySelector('svg')).toHaveClass('text-red-600');
    });

    it('applies success color', () => {
      const { container } = render(<Spinner color="success" />);
      expect(container.querySelector('svg')).toHaveClass('text-green-600');
    });

    it('applies warning color', () => {
      const { container } = render(<Spinner color="warning" />);
      expect(container.querySelector('svg')).toHaveClass('text-yellow-600');
    });
  });

  describe('Speeds', () => {
    it('applies normal speed by default', () => {
      const { container } = render(<Spinner />);
      expect(container.querySelector('svg')).toHaveClass('animate-spin');
    });

    it('applies slow speed', () => {
      const { container } = render(<Spinner speed="slow" />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveClass('animate-[spin_1.5s_linear_infinite]');
    });

    it('applies fast speed', () => {
      const { container } = render(<Spinner speed="fast" />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveClass('animate-[spin_0.5s_linear_infinite]');
    });
  });

  describe('Variants', () => {
    it('renders circular variant by default', () => {
      const { container } = render(<Spinner />);
      expect(container.querySelector('svg')).toBeInTheDocument();
      expect(container.querySelector('svg')).toHaveAttribute(
        'data-variant',
        'circular'
      );
    });

    it('renders dots variant', () => {
      const { container } = render(<Spinner variant="dots" />);
      expect(
        container.querySelector('[data-variant="dots"]')
      ).toBeInTheDocument();
      const dots = container.querySelectorAll('.rounded-full');
      expect(dots).toHaveLength(3);
    });

    it('renders bars variant', () => {
      const { container } = render(<Spinner variant="bars" />);
      expect(
        container.querySelector('[data-variant="bars"]')
      ).toBeInTheDocument();
      const bars = container.querySelectorAll('.w-1');
      expect(bars).toHaveLength(3);
    });

    it('renders pulse variant', () => {
      const { container } = render(<Spinner variant="pulse" />);
      expect(
        container.querySelector('[data-variant="pulse"]')
      ).toBeInTheDocument();
      expect(container.querySelector('.animate-ping')).toBeInTheDocument();
    });
  });

  describe('Styling', () => {
    it('applies custom className', () => {
      const { container } = render(
        <Spinner size="md" className="text-blue-500" />
      );
      expect(container.querySelector('svg')).toHaveClass('text-blue-500');
    });

    it('preserves default classes with custom className', () => {
      const { container } = render(
        <Spinner size="md" className="custom-class" />
      );
      const svg = container.querySelector('svg');
      expect(svg).toHaveClass('animate-spin', 'h-4', 'w-4', 'custom-class');
    });

    it('applies track opacity', () => {
      const { container } = render(<Spinner trackOpacity={0.5} />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveStyle({ opacity: 0.5 });
    });
  });

  describe('Data Attributes', () => {
    it('has data-size attribute', () => {
      const { container } = render(<Spinner size="lg" />);
      expect(container.querySelector('svg')).toHaveAttribute('data-size', 'lg');
    });

    it('has data-variant attribute', () => {
      const { container } = render(<Spinner variant="circular" />);
      expect(container.querySelector('svg')).toHaveAttribute(
        'data-variant',
        'circular'
      );
    });
  });

  describe('Advanced Features', () => {
    it('pauses animation when paused prop is true', () => {
      const { container } = render(<Spinner paused />);
      const svg = container.querySelector('svg');
      expect(svg).not.toHaveClass('animate-spin');
    });

    it('reverses animation direction', () => {
      const { container } = render(<Spinner reverse />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveClass('[animation-direction:reverse]');
    });
  });

  describe('Accessibility', () => {
    it('has role status when label is provided', () => {
      const { container } = render(<Spinner label="Loading" />);
      expect(container.querySelector('svg')).toHaveAttribute('role', 'status');
    });

    it('does not have role when label is not provided', () => {
      const { container } = render(<Spinner />);
      expect(container.querySelector('svg')).not.toHaveAttribute('role');
    });

    it('has aria-label when label is provided', () => {
      const { container } = render(<Spinner label="Loading data" />);
      expect(container.querySelector('svg')).toHaveAttribute(
        'aria-label',
        'Loading data'
      );
    });

    it('is hidden from screen readers by default', () => {
      const { container } = render(<Spinner />);
      expect(container.querySelector('svg')).toHaveAttribute(
        'aria-hidden',
        'true'
      );
    });
  });
});
