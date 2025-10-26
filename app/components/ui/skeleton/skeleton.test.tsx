/**
 * @file skeleton.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Skeleton test file.
 *
 * @since 2025-10-25
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Skeleton } from './skeleton';

// ---------- TESTS
describe('Skeleton', () => {
  describe('Rendering', () => {
    it('renders skeleton correctly', () => {
      const { container } = render(<Skeleton />);
      expect(container.querySelector('div')).toBeInTheDocument();
    });

    it('has aria-hidden attribute', () => {
      const { container } = render(<Skeleton />);
      expect(container.querySelector('div')).toHaveAttribute(
        'aria-hidden',
        'true'
      );
    });

    it('renders multiple skeletons with count prop', () => {
      const { container } = render(<Skeleton count={3} />);
      const skeletons = container.querySelectorAll('[aria-hidden="true"]');
      expect(skeletons).toHaveLength(3);
    });

    it('wraps multiple skeletons in flex container', () => {
      const { container } = render(<Skeleton count={2} />);
      expect(container.querySelector('.flex.flex-col')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('applies text variant', () => {
      const { container } = render(<Skeleton variant="text" />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'rounded',
        'h-4'
      );
    });

    it('applies circular variant', () => {
      const { container } = render(<Skeleton variant="circular" />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'rounded-full'
      );
    });

    it('applies rectangular variant', () => {
      const { container } = render(<Skeleton variant="rectangular" />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'rounded-none'
      );
    });

    it('applies rounded variant', () => {
      const { container } = render(<Skeleton variant="rounded" />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'rounded-lg'
      );
    });
  });

  describe('Animations', () => {
    it('applies pulse animation by default', () => {
      const { container } = render(<Skeleton />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'animate-pulse'
      );
    });

    it('applies wave animation with gradient', () => {
      const { container } = render(<Skeleton animation="wave" />);
      const skeleton = container.querySelector('[aria-hidden="true"]');
      expect(skeleton).toHaveClass('animate-shimmer');
      expect(skeleton).toHaveClass('bg-gradient-to-r');
    });

    it('applies no animation', () => {
      const { container } = render(<Skeleton animation="none" />);
      const skeleton = container.querySelector('[aria-hidden="true"]');
      expect(skeleton).not.toHaveClass('animate-pulse');
      expect(skeleton).not.toHaveClass('animate-shimmer');
    });
  });

  describe('Dimensions', () => {
    it('applies width as number', () => {
      const { container } = render(<Skeleton width={200} />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveStyle({
        width: '200px',
      });
    });

    it('applies width as string', () => {
      const { container } = render(<Skeleton width="50%" />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveStyle({
        width: '50%',
      });
    });

    it('applies height as number', () => {
      const { container } = render(<Skeleton height={100} />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveStyle({
        height: '100px',
      });
    });

    it('applies height as string', () => {
      const { container } = render(<Skeleton height="2rem" />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveStyle({
        height: '2rem',
      });
    });
  });

  describe('Styling', () => {
    it('applies custom className', () => {
      const { container } = render(<Skeleton className="custom-class" />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'custom-class'
      );
    });

    it('has base background color', () => {
      const { container } = render(<Skeleton />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'bg-muted'
      );
    });

    it('has dark mode background color', () => {
      const { container } = render(<Skeleton />);
      // bg-muted handles both light and dark modes via CSS variables
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'bg-muted'
      );
    });
  });

  describe('Advanced Features', () => {
    it('applies gap between multiple skeletons', () => {
      const { container } = render(<Skeleton count={3} gap={16} />);
      const wrapper = container.querySelector('.flex.flex-col');
      expect(wrapper).toHaveStyle({ gap: '16px' });
    });

    it('applies default gap of 8px', () => {
      const { container } = render(<Skeleton count={2} />);
      const wrapper = container.querySelector('.flex.flex-col');
      expect(wrapper).toHaveStyle({ gap: '8px' });
    });

    it('applies aspect ratio', () => {
      const { container } = render(<Skeleton aspectRatio="16/9" />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveStyle({
        aspectRatio: '16/9',
      });
    });

    it('uses size prop for circular variant', () => {
      const { container } = render(<Skeleton variant="circular" size={50} />);
      const skeleton = container.querySelector('[aria-hidden="true"]');
      expect(skeleton).toHaveStyle({ width: '50px', height: '50px' });
    });

    it('randomizes text widths when randomize is true', () => {
      const { container } = render(
        <Skeleton variant="text" count={3} randomize />
      );
      const skeletons = container.querySelectorAll('[aria-hidden="true"]');
      const widths = Array.from(skeletons).map(
        (el) => (el as HTMLElement).style.width
      );
      expect(new Set(widths).size).toBeGreaterThan(1);
    });

    it('applies border when border prop is true', () => {
      const { container } = render(<Skeleton border />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'border'
      );
    });

    it('applies shadow when shadow prop is true', () => {
      const { container } = render(<Skeleton shadow />);
      expect(container.querySelector('[aria-hidden="true"]')).toHaveClass(
        'shadow-sm'
      );
    });
  });

  describe('Presets', () => {
    it('applies avatar preset', () => {
      const { container } = render(<Skeleton preset="avatar" />);
      const skeleton = container.querySelector('[aria-hidden="true"]');
      expect(skeleton).toHaveClass('rounded-full');
      expect(skeleton).toHaveStyle({ width: '40px', height: '40px' });
    });

    it('applies card preset', () => {
      const { container } = render(<Skeleton preset="card" />);
      const skeleton = container.querySelector('[aria-hidden="true"]');
      expect(skeleton).toHaveClass('rounded-lg');
      expect(skeleton).toHaveStyle({ height: '200px' });
    });

    it('applies text preset with randomization', () => {
      const { container } = render(<Skeleton preset="text" />);
      const skeletons = container.querySelectorAll('[aria-hidden="true"]');
      expect(skeletons).toHaveLength(3);
    });
  });

  describe('Accessibility', () => {
    it('has role status', () => {
      const { container } = render(<Skeleton />);
      expect(container.querySelector('[role="status"]')).toBeInTheDocument();
    });

    it('has aria-busy attribute', () => {
      const { container } = render(<Skeleton />);
      expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument();
    });

    it('has aria-label for loading state', () => {
      const { container } = render(<Skeleton />);
      expect(
        container.querySelector('[aria-label="Loading content"]')
      ).toBeInTheDocument();
    });
  });
});
