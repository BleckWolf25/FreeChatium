/**
 * @file card.test.tsx
 *
 * @version 1.0.0
 * @author mmesquita23
 * @contributors
 * @license MIT
 *
 * @description
 * Card test file.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Card } from './card';

// ---------- TESTS
describe('Card', () => {
  describe('Rendering', () => {
    it('renders children correctly', () => {
      render(<Card>Card content</Card>);
      expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('renders with custom className', () => {
      render(<Card className="custom-class">Content</Card>);
      expect(screen.getByText('Content')).toHaveClass('custom-class');
    });

    it('renders as different element', () => {
      render(<Card as="section">Section content</Card>);
      expect(screen.getByText('Section content').tagName).toBe('SECTION');
    });
  });

  describe('Variants', () => {
    it('applies default variant by default', () => {
      render(<Card>Default</Card>);
      expect(screen.getByText('Default')).toHaveClass('card');
    });

    it('applies outlined variant', () => {
      render(<Card variant="outlined">Outlined</Card>);
      expect(screen.getByText('Outlined')).toHaveClass('card');
      expect(screen.getByText('Outlined')).toHaveClass('border');
    });

    it('applies elevated variant', () => {
      render(<Card variant="elevated">Elevated</Card>);
      expect(screen.getByText('Elevated')).toHaveClass('card');
      expect(screen.getByText('Elevated')).toHaveClass('card-elevated');
    });

    it('applies clickable variant', () => {
      render(<Card variant="clickable">Clickable</Card>);
      expect(screen.getByText('Clickable')).toHaveClass('card');
      expect(screen.getByText('Clickable')).toHaveClass('card-interactive');
    });
  });

  describe('Sizes', () => {
    it('applies sm size', () => {
      render(<Card size="sm">Small</Card>);
      expect(screen.getByText('Small')).toHaveClass('p-2');
      expect(screen.getByText('Small')).toHaveClass('md:p-4');
    });

    it('applies md size by default', () => {
      render(<Card>Medium</Card>);
      expect(screen.getByText('Medium')).toHaveClass('p-4');
      expect(screen.getByText('Medium')).toHaveClass('md:p-6');
    });

    it('applies lg size', () => {
      render(<Card size="lg">Large</Card>);
      expect(screen.getByText('Large')).toHaveClass('p-6');
      expect(screen.getByText('Large')).toHaveClass('md:p-8');
    });
  });

  describe('Styling', () => {
    it('applies rounded-lg by default', () => {
      render(<Card>Rounded</Card>);
      expect(screen.getByText('Rounded')).toHaveClass('rounded-lg');
    });

    it('applies custom border radius', () => {
      render(<Card borderRadius="rounded-xl">Custom radius</Card>);
      expect(screen.getByText('Custom radius')).toHaveClass('rounded-xl');
    });

    it('applies entrance animation', () => {
      render(<Card animation="fade-in">Animated</Card>);
      expect(screen.getByText('Animated')).toHaveClass('animate-in');
    });
  });

  describe('Loading State', () => {
    it('renders skeleton when loading is true', () => {
      render(<Card loading />);
      // O skeleton tem aria-hidden="true", então usamos getByRole com hidden: true
      const skeleton = screen.getByRole('status', { hidden: true });
      expect(skeleton).toBeInTheDocument();
      expect(skeleton).toHaveAttribute('aria-label', 'Loading content');
    });

    it('renders children when loading is false', () => {
      render(<Card loading={false}>Content</Card>);
      expect(screen.getByText('Content')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('applies focus-within styles', () => {
      render(<Card>Focusable</Card>);
      expect(screen.getByText('Focusable')).toHaveClass(
        'focus-visible:ring-ring'
      );
    });

    it('applies disabled class when disabled', () => {
      render(<Card disabled>Disabled</Card>);
      expect(screen.getByText('Disabled')).toHaveClass('card-disabled');
    });
  });
});
