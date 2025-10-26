/**
 * @file badge.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Tests for Badge component.
 *
 * @since 2025-10-25
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Badge } from './badge';

// ---------- TESTS
describe('Badge', () => {
  describe('Rendering', () => {
    it('renders children correctly', () => {
      render(<Badge>Test Badge</Badge>);
      expect(screen.getByText('Test Badge')).toBeInTheDocument();
    });

    it('renders as span by default', () => {
      const { container } = render(<Badge>Badge</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toBeInTheDocument();
    });

    it('renders with custom id', () => {
      render(<Badge id="test-badge">Badge</Badge>);
      const badge = screen.getByText('Badge').parentElement;
      expect(badge).toHaveAttribute('id', 'test-badge');
    });

    it('renders with aria-label', () => {
      render(<Badge ariaLabel="Test label">Badge</Badge>);
      expect(screen.getByLabelText('Test label')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('renders default variant', () => {
      const { container } = render(<Badge>Default</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('bg-muted');
    });

    it('renders primary variant', () => {
      const { container } = render(<Badge variant="primary">Primary</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('bg-primary');
    });

    it('renders success variant', () => {
      const { container } = render(<Badge variant="success">Success</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('bg-success');
    });

    it('renders danger variant', () => {
      const { container } = render(<Badge variant="danger">Danger</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('bg-danger');
    });

    it('renders outline variant', () => {
      const { container } = render(<Badge variant="outline">Outline</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('border-2');
    });
  });

  describe('Sizes', () => {
    it('renders small size', () => {
      const { container } = render(<Badge size="sm">Small</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('px-2', 'py-0.5', 'text-xs');
    });

    it('renders medium size by default', () => {
      const { container } = render(<Badge>Medium</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('px-2.5', 'py-1', 'text-sm');
    });

    it('renders large size', () => {
      const { container } = render(<Badge size="lg">Large</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('px-3', 'py-1.5', 'text-base');
    });
  });

  describe('Dot Indicator', () => {
    it('renders without dot by default', () => {
      const { container } = render(<Badge>No Dot</Badge>);
      const dot = container.querySelector('.rounded-full.bg-current');
      expect(dot).not.toBeInTheDocument();
    });

    it('renders with dot when dot prop is true', () => {
      const { container } = render(<Badge dot>With Dot</Badge>);
      const dot = container.querySelector('.rounded-full.bg-current');
      expect(dot).toBeInTheDocument();
    });

    it('renders dot with correct size for small badge', () => {
      const { container } = render(
        <Badge dot size="sm">
          Small Dot
        </Badge>
      );
      const dot = container.querySelector('.rounded-full.bg-current');
      expect(dot).toHaveClass('w-1.5', 'h-1.5');
    });
  });

  describe('Rounded', () => {
    it('renders with rounded-md by default', () => {
      const { container } = render(<Badge>Badge</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('rounded-md');
    });

    it('renders with rounded-full when rounded prop is true', () => {
      const { container } = render(<Badge rounded>Rounded</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('rounded-full');
    });
  });

  describe('Icons', () => {
    it('renders with left icon', () => {
      render(
        <Badge iconLeft={<span data-testid="left-icon">←</span>}>
          With Icon
        </Badge>
      );
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    });

    it('renders with right icon', () => {
      render(
        <Badge iconRight={<span data-testid="right-icon">→</span>}>
          With Icon
        </Badge>
      );
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });

    it('renders with both icons', () => {
      render(
        <Badge
          iconLeft={<span data-testid="left-icon">←</span>}
          iconRight={<span data-testid="right-icon">→</span>}
        >
          Both Icons
        </Badge>
      );
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });
  });

  describe('Interactive', () => {
    it('renders as button when onClick is provided', () => {
      const handleClick = vi.fn();
      render(<Badge onClick={handleClick}>Clickable</Badge>);
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('calls onClick when clicked', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      render(<Badge onClick={handleClick}>Clickable</Badge>);
      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('has cursor-pointer class when interactive', () => {
      const { container } = render(<Badge onClick={() => {}}>Click</Badge>);
      const badge = container.querySelector('button');
      expect(badge).toHaveClass('cursor-pointer');
    });

    it('has focus-visible styles when interactive', () => {
      const { container } = render(<Badge onClick={() => {}}>Click</Badge>);
      const badge = container.querySelector('button');
      expect(badge).toHaveClass('focus-visible:ring-2');
    });
  });

  describe('Dismissible', () => {
    it('renders remove button when onRemove is provided', () => {
      render(<Badge onRemove={() => {}}>Removable</Badge>);
      const removeButton = screen.getByLabelText('Remove');
      expect(removeButton).toBeInTheDocument();
    });

    it('calls onRemove when remove button is clicked', async () => {
      const handleRemove = vi.fn();
      render(<Badge onRemove={handleRemove}>Removable</Badge>);
      fireEvent.click(screen.getByLabelText('Remove'));
      await waitFor(() => {
        expect(handleRemove).toHaveBeenCalled();
      });
    });

    it('renders close icon in remove button', () => {
      const { container } = render(<Badge onRemove={() => {}}>Remove</Badge>);
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('stops propagation when remove button is clicked', async () => {
      const handleClick = vi.fn();
      const handleRemove = vi.fn();
      render(
        <Badge onClick={handleClick} onRemove={handleRemove}>
          Both
        </Badge>
      );
      fireEvent.click(screen.getByLabelText('Remove'));
      await waitFor(() => {
        expect(handleRemove).toHaveBeenCalled();
      });
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Disabled', () => {
    it('applies disabled styles when disabled', () => {
      const { container } = render(<Badge disabled>Disabled</Badge>);
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('opacity-50', 'pointer-events-none');
    });

    it('does not call onClick when disabled', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      render(
        <Badge onClick={handleClick} disabled>
          Disabled
        </Badge>
      );
      const badge = screen.getByText('Disabled').closest('button');
      if (badge) await user.click(badge);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('disables remove button when disabled', () => {
      render(
        <Badge onRemove={() => {}} disabled>
          Disabled
        </Badge>
      );
      const removeButton = screen.getByLabelText('Remove');
      expect(removeButton).toBeDisabled();
    });

    it('has aria-disabled attribute when disabled', () => {
      render(<Badge disabled>Disabled</Badge>);
      const badge = screen.getByText('Disabled').parentElement;
      expect(badge).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('Max Width', () => {
    it('applies maxWidth class', () => {
      const { container } = render(
        <Badge maxWidth="max-w-32">Long text</Badge>
      );
      const textSpan = container.querySelector('.truncate');
      expect(textSpan).toHaveClass('max-w-32');
    });

    it('applies overflow-hidden to badge when maxWidth is set', () => {
      const { container } = render(
        <Badge maxWidth="max-w-32">Long text</Badge>
      );
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('overflow-hidden');
    });

    it('applies truncate class to text span', () => {
      const { container } = render(
        <Badge maxWidth="max-w-32">Long text</Badge>
      );
      const textSpan = container.querySelector('.truncate');
      expect(textSpan).toBeInTheDocument();
    });
  });

  describe('Custom ClassName', () => {
    it('applies custom className', () => {
      const { container } = render(
        <Badge className="custom-class">Custom</Badge>
      );
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('custom-class');
    });

    it('merges custom className with default classes', () => {
      const { container } = render(
        <Badge className="custom-class">Custom</Badge>
      );
      const badge = container.querySelector('span > span');
      expect(badge).toHaveClass('custom-class', 'inline-flex', 'items-center');
    });
  });

  describe('Ref Forwarding', () => {
    it('forwards ref to badge element', () => {
      const ref = vi.fn();
      render(<Badge ref={ref}>Badge</Badge>);
      expect(ref).toHaveBeenCalled();
    });

    it('ref points to correct element type', () => {
      let refElement: HTMLElement | null = null;
      render(
        <Badge
          ref={(el) => {
            refElement = el;
          }}
        >
          Badge
        </Badge>
      );
      expect(refElement).not.toBeNull();
      expect((refElement as unknown as HTMLElement).tagName).toBe('SPAN');
    });

    it('ref points to button when interactive', () => {
      let refElement: HTMLElement | null = null;
      render(
        <Badge
          onClick={() => {}}
          ref={(el) => {
            refElement = el;
          }}
        >
          Badge
        </Badge>
      );
      expect(refElement).not.toBeNull();
      expect((refElement as unknown as HTMLElement).tagName).toBe('BUTTON');
    });
  });

  describe('Accessibility', () => {
    it('has proper button type when interactive', () => {
      render(<Badge onClick={() => {}}>Click</Badge>);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'button');
    });

    it('remove button has aria-label', () => {
      render(<Badge onRemove={() => {}}>Remove</Badge>);
      expect(screen.getByLabelText('Remove')).toBeInTheDocument();
    });

    it('icons have aria-hidden', () => {
      const { container } = render(
        <Badge iconLeft={<span>Icon</span>}>Badge</Badge>
      );
      const iconSpan = container.querySelector('[aria-hidden="true"]');
      expect(iconSpan).toBeInTheDocument();
    });

    it('dot has aria-hidden', () => {
      const { container } = render(<Badge dot>Badge</Badge>);
      const dot = container.querySelector('.rounded-full.bg-current');
      expect(dot).toHaveAttribute('aria-hidden', 'true');
    });
  });

  describe('Combined Features', () => {
    it('renders with all features combined', () => {
      const handleClick = vi.fn();
      const handleRemove = vi.fn();
      render(
        <Badge
          variant="primary"
          size="lg"
          dot
          rounded
          iconLeft={<span data-testid="icon">★</span>}
          onClick={handleClick}
          onRemove={handleRemove}
          maxWidth="max-w-40"
          className="custom"
        >
          Full Badge
        </Badge>
      );

      expect(screen.getByText('Full Badge')).toBeInTheDocument();
      expect(screen.getByTestId('icon')).toBeInTheDocument();
      expect(screen.getByLabelText('Remove')).toBeInTheDocument();
    });
  });
});
