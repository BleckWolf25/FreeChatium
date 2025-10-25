/**
 * @file button.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Button test file.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button } from './button';
import { createRef } from 'react';

// ---------- TESTS
describe('Button', () => {
  describe('Rendering', () => {
    it('renders children correctly', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByText('Click me')).toBeInTheDocument();
    });

    it('renders with iconLeft', () => {
      render(
        <Button iconLeft={<span data-testid="icon-left">←</span>}>Text</Button>
      );
      expect(screen.getByTestId('icon-left')).toBeInTheDocument();
      expect(screen.getByText('Text')).toBeInTheDocument();
    });

    it('renders with iconRight', () => {
      render(
        <Button iconRight={<span data-testid="icon-right">→</span>}>
          Text
        </Button>
      );
      expect(screen.getByTestId('icon-right')).toBeInTheDocument();
      expect(screen.getByText('Text')).toBeInTheDocument();
    });

    it('renders iconOnly button', () => {
      render(
        <Button iconOnly ariaLabel="Delete">
          <span data-testid="icon">×</span>
        </Button>
      );
      expect(screen.getByTestId('icon')).toBeInTheDocument();
      expect(screen.queryByText('Delete')).not.toBeInTheDocument();
    });

    it('renders iconOnly with iconLeft', () => {
      render(
        <Button
          iconOnly
          iconLeft={<span data-testid="icon">★</span>}
          ariaLabel="Favorite"
        />
      );
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('applies primary variant by default', () => {
      render(<Button>Primary</Button>);
      expect(screen.getByText('Primary')).toHaveClass('bg-primary');
    });

    it('applies secondary variant', () => {
      render(<Button variant="secondary">Secondary</Button>);
      expect(screen.getByText('Secondary')).toHaveClass('bg-secondary');
    });

    it('applies ghost variant', () => {
      render(<Button variant="ghost">Ghost</Button>);
      expect(screen.getByText('Ghost')).toHaveClass('hover:bg-accent');
    });

    it('applies destructive variant', () => {
      render(<Button variant="destructive">Delete</Button>);
      expect(screen.getByText('Delete')).toHaveClass('bg-red-600');
    });

    it('applies outline variant', () => {
      render(<Button variant="outline">Outline</Button>);
      expect(screen.getByText('Outline')).toHaveClass('border-2');
    });

    it('applies link variant', () => {
      render(<Button variant="link">Link</Button>);
      expect(screen.getByText('Link')).toHaveClass('underline-offset-4');
    });

    it('applies success variant', () => {
      render(<Button variant="success">Success</Button>);
      expect(screen.getByText('Success')).toHaveClass('bg-green-600');
    });

    it('applies warning variant', () => {
      render(<Button variant="warning">Warning</Button>);
      expect(screen.getByText('Warning')).toHaveClass('bg-yellow-600');
    });
  });

  describe('Sizes', () => {
    it('applies xs size', () => {
      render(<Button size="xs">XS</Button>);
      expect(screen.getByText('XS')).toHaveClass('h-6', 'px-2', 'text-xs');
    });

    it('applies sm size', () => {
      render(<Button size="sm">SM</Button>);
      expect(screen.getByText('SM')).toHaveClass('h-8', 'px-3', 'text-sm');
    });

    it('applies md size by default', () => {
      render(<Button>MD</Button>);
      expect(screen.getByText('MD')).toHaveClass('h-10', 'px-4');
    });

    it('applies lg size', () => {
      render(<Button size="lg">LG</Button>);
      expect(screen.getByText('LG')).toHaveClass('h-12', 'px-6', 'text-lg');
    });

    it('applies xl size', () => {
      render(<Button size="xl">XL</Button>);
      expect(screen.getByText('XL')).toHaveClass('h-14', 'px-8', 'text-xl');
    });

    it('applies iconOnly size classes', () => {
      render(
        <Button size="md" iconOnly ariaLabel="Icon">
          <span>★</span>
        </Button>
      );
      expect(screen.getByRole('button')).toHaveClass('h-10', 'w-10');
    });
  });

  describe('States', () => {
    it('handles click events', () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click</Button>);
      fireEvent.click(screen.getByText('Click'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when disabled', () => {
      const handleClick = vi.fn();
      render(
        <Button onClick={handleClick} disabled>
          Disabled
        </Button>
      );
      fireEvent.click(screen.getByText('Disabled'));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('does not call onClick when loading', () => {
      const handleClick = vi.fn();
      render(
        <Button onClick={handleClick} loading>
          Loading
        </Button>
      );
      fireEvent.click(screen.getByText('Loading'));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('disables button when disabled prop is true', () => {
      render(<Button disabled>Disabled</Button>);
      expect(screen.getByText('Disabled')).toBeDisabled();
    });

    it('disables button when loading', () => {
      render(<Button loading>Loading</Button>);
      expect(screen.getByText('Loading')).toBeDisabled();
    });

    it('shows loading spinner when loading', () => {
      render(<Button loading>Loading</Button>);
      expect(screen.getByText('Loading')).toHaveAttribute('aria-busy', 'true');
      expect(
        screen.getByRole('button').querySelector('svg')
      ).toBeInTheDocument();
    });

    it('shows loading spinner without text in iconOnly mode', () => {
      render(
        <Button loading iconOnly ariaLabel="Loading">
          <span>★</span>
        </Button>
      );
      expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
      expect(screen.queryByText('★')).not.toBeInTheDocument();
    });

    it('has active state styles', () => {
      render(<Button>Active</Button>);
      expect(screen.getByText('Active')).toHaveClass('active:scale-95');
    });
  });

  describe('Styling', () => {
    it('applies fullWidth class', () => {
      render(<Button fullWidth>Full Width</Button>);
      expect(screen.getByText('Full Width')).toHaveClass('w-full');
    });

    it('applies rounded class', () => {
      render(<Button rounded>Rounded</Button>);
      expect(screen.getByText('Rounded')).toHaveClass('rounded-full');
    });

    it('applies rounded-md by default', () => {
      render(<Button>Default</Button>);
      expect(screen.getByText('Default')).toHaveClass('rounded-md');
    });

    it('applies custom className', () => {
      render(<Button className="custom-class">Custom</Button>);
      expect(screen.getByText('Custom')).toHaveClass('custom-class');
    });

    it('applies gap classes', () => {
      render(<Button size="md">Gap</Button>);
      expect(screen.getByText('Gap')).toHaveClass('gap-2');
    });

    it('applies custom iconGap', () => {
      render(<Button iconGap={4}>Custom Gap</Button>);
      expect(screen.getByText('Custom Gap')).toHaveClass('gap-4');
    });
  });

  describe('Accessibility', () => {
    it('has correct aria-label', () => {
      render(<Button ariaLabel="Submit form">Submit</Button>);
      expect(screen.getByLabelText('Submit form')).toBeInTheDocument();
    });

    it('has correct aria-describedby', () => {
      render(<Button ariaDescribedBy="help-text">Help</Button>);
      expect(screen.getByText('Help')).toHaveAttribute(
        'aria-describedby',
        'help-text'
      );
    });

    it('uses loadingText for aria-label when loading', () => {
      render(
        <Button loading loadingText="Saving changes">
          Save
        </Button>
      );
      expect(screen.getByLabelText('Saving changes')).toBeInTheDocument();
    });

    it('falls back to ariaLabel when loading without loadingText', () => {
      render(
        <Button loading ariaLabel="Submit">
          Save
        </Button>
      );
      expect(screen.getByLabelText('Submit')).toBeInTheDocument();
    });

    it('requires aria-label for iconOnly buttons', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      render(
        <Button iconOnly>
          <span>★</span>
        </Button>
      );
      expect(consoleSpy).toHaveBeenCalledWith(
        'Button: ariaLabel is required when iconOnly is true'
      );
      consoleSpy.mockRestore();
    });

    it('has button type by default', () => {
      render(<Button>Button</Button>);
      expect(screen.getByText('Button')).toHaveAttribute('type', 'button');
    });

    it('can be submit type', () => {
      render(<Button type="submit">Submit</Button>);
      expect(screen.getByText('Submit')).toHaveAttribute('type', 'submit');
    });

    it('has focus-visible styles', () => {
      render(<Button>Focus</Button>);
      expect(screen.getByText('Focus')).toHaveClass(
        'focus-visible:outline-none',
        'focus-visible:ring-2'
      );
    });

    it('icons have aria-hidden', () => {
      const { container } = render(
        <Button iconLeft={<span>←</span>}>Text</Button>
      );
      const iconSpan = container.querySelector('span[aria-hidden="true"]');
      expect(iconSpan).toBeInTheDocument();
    });
  });

  describe('HTML Attributes', () => {
    it('applies id attribute', () => {
      render(<Button id="test-button">ID</Button>);
      expect(screen.getByText('ID')).toHaveAttribute('id', 'test-button');
    });

    it('applies name attribute', () => {
      render(<Button name="submit-btn">Name</Button>);
      expect(screen.getByText('Name')).toHaveAttribute('name', 'submit-btn');
    });

    it('applies value attribute', () => {
      render(<Button value="test-value">Value</Button>);
      expect(screen.getByText('Value')).toHaveAttribute('value', 'test-value');
    });

    it('applies form attribute', () => {
      render(<Button form="my-form">Form</Button>);
      expect(screen.getByText('Form')).toHaveAttribute('form', 'my-form');
    });

    it('applies autoFocus', () => {
      render(<Button autoFocus>Focus</Button>);
      expect(screen.getByText('Focus')).toHaveFocus();
    });

    it('applies tabIndex', () => {
      render(<Button tabIndex={-1}>Tab</Button>);
      expect(screen.getByText('Tab')).toHaveAttribute('tabIndex', '-1');
    });

    it('handles onKeyDown events', () => {
      const handleKeyDown = vi.fn();
      render(<Button onKeyDown={handleKeyDown}>Key</Button>);
      fireEvent.keyDown(screen.getByText('Key'), { key: 'Enter' });
      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });
  });

  describe('Data Attributes', () => {
    it('has data-variant attribute', () => {
      render(<Button variant="primary">Primary</Button>);
      expect(screen.getByText('Primary')).toHaveAttribute(
        'data-variant',
        'primary'
      );
    });

    it('has data-size attribute', () => {
      render(<Button size="lg">Large</Button>);
      expect(screen.getByText('Large')).toHaveAttribute('data-size', 'lg');
    });
  });

  describe('Ref Forwarding', () => {
    it('forwards ref to button element', () => {
      const ref = createRef<HTMLButtonElement>();
      render(<Button ref={ref}>Ref Button</Button>);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
      expect(ref.current?.textContent).toBe('Ref Button');
    });

    it('can focus button via ref', () => {
      const ref = createRef<HTMLButtonElement>();
      render(<Button ref={ref}>Focus via Ref</Button>);
      ref.current?.focus();
      expect(ref.current).toHaveFocus();
    });
  });

  describe('Double Click Prevention', () => {
    it('prevents double click when enabled', async () => {
      const handleClick = vi.fn();
      render(
        <Button onClick={handleClick} preventDoubleClick>
          Click
        </Button>
      );

      const button = screen.getByText('Click');
      fireEvent.click(button);
      fireEvent.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);

      await waitFor(
        () => {
          fireEvent.click(button);
          expect(handleClick).toHaveBeenCalledTimes(2);
        },
        { timeout: 600 }
      );
    });

    it('allows multiple clicks when preventDoubleClick is false', () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click</Button>);

      const button = screen.getByText('Click');
      fireEvent.click(button);
      fireEvent.click(button);

      expect(handleClick).toHaveBeenCalledTimes(2);
    });
  });
});
