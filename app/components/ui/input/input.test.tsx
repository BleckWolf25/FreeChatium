/**
 * @file input.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Input test file.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { render, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Input } from './input';
import { Mail, Search } from 'lucide-react';

// ---------- TESTS
describe('Input', () => {
  describe('Rendering', () => {
    it('renders input correctly', () => {
      const { container } = render(<Input />);
      expect(container.querySelector('input')).toBeInTheDocument();
    });

    it('renders with label', () => {
      const { getByText } = render(<Input label="Email" />);
      expect(getByText('Email')).toBeInTheDocument();
    });

    it('shows required asterisk', () => {
      const { getByText } = render(<Input label="Email" required />);
      expect(getByText('*')).toBeInTheDocument();
    });

    it('renders with helper text', () => {
      const { getByText } = render(<Input helperText="Enter your email" />);
      expect(getByText('Enter your email')).toBeInTheDocument();
    });

    it('renders with error text', () => {
      const { getByText } = render(<Input errorText="Invalid email" />);
      expect(getByText('Invalid email')).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it('applies sm size', () => {
      const { container } = render(<Input size="sm" />);
      expect(container.querySelector('input')).toHaveClass('h-8', 'text-sm');
    });

    it('applies md size', () => {
      const { container } = render(<Input size="md" />);
      expect(container.querySelector('input')).toHaveClass('h-10', 'text-base');
    });

    it('applies lg size', () => {
      const { container } = render(<Input size="lg" />);
      expect(container.querySelector('input')).toHaveClass('h-12', 'text-lg');
    });
  });

  describe('Variants', () => {
    it('applies default variant', () => {
      const { container } = render(<Input variant="default" />);
      expect(container.querySelector('input')).toHaveClass(
        'border',
        'rounded-lg'
      );
    });

    it('applies filled variant', () => {
      const { container } = render(<Input variant="filled" />);
      expect(container.querySelector('input')).toHaveClass('bg-gray-100');
    });

    it('applies flushed variant', () => {
      const { container } = render(<Input variant="flushed" />);
      expect(container.querySelector('input')).toHaveClass(
        'border-b-2',
        'rounded-none'
      );
    });

    it('applies unstyled variant', () => {
      const { container } = render(<Input variant="unstyled" />);
      expect(container.querySelector('input')).toHaveClass('bg-transparent');
    });
  });

  describe('Status', () => {
    it('applies error status', () => {
      const { container } = render(<Input status="error" />);
      expect(container.querySelector('input')).toHaveClass('border-red-500');
    });

    it('applies success status', () => {
      const { container } = render(<Input status="success" />);
      expect(container.querySelector('input')).toHaveClass('border-green-500');
    });

    it('applies warning status', () => {
      const { container } = render(<Input status="warning" />);
      expect(container.querySelector('input')).toHaveClass('border-yellow-500');
    });
  });

  describe('Icons', () => {
    it('renders left icon', () => {
      const { container } = render(<Input leftIcon={<Mail />} />);
      expect(container.querySelector('svg')).toBeInTheDocument();
    });

    it('renders right icon', () => {
      const { container } = render(<Input rightIcon={<Search />} />);
      expect(container.querySelector('svg')).toBeInTheDocument();
    });

    it('adjusts padding with left icon', () => {
      const { container } = render(<Input leftIcon={<Mail />} />);
      expect(container.querySelector('input')).toHaveClass('pl-10');
    });
  });

  describe('Loading State', () => {
    it('shows loading spinner', () => {
      const { container } = render(<Input isLoading />);
      expect(container.querySelector('.animate-spin')).toBeInTheDocument();
    });

    it('disables input when loading', () => {
      const { container } = render(<Input isLoading />);
      expect(container.querySelector('input')).toBeDisabled();
    });
  });

  describe('Character Count', () => {
    it('shows character count', () => {
      const { getByText } = render(
        <Input showCharCount maxLength={100} value="Hello" />
      );
      expect(getByText('5/100')).toBeInTheDocument();
    });

    it('updates character count on change', () => {
      const { rerender, getByText } = render(
        <Input showCharCount maxLength={100} value="" onChange={() => {}} />
      );
      rerender(
        <Input showCharCount maxLength={100} value="Test" onChange={() => {}} />
      );
      expect(getByText('4/100')).toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('calls onChange handler', () => {
      const handleChange = vi.fn();
      const { container } = render(<Input onChange={handleChange} />);
      const input = container.querySelector('input');
      if (input) {
        fireEvent.change(input, { target: { value: 'test' } });
        expect(handleChange).toHaveBeenCalled();
      }
    });

    it('calls onFocus handler', () => {
      const handleFocus = vi.fn();
      const { container } = render(<Input onFocus={handleFocus} />);
      const input = container.querySelector('input');
      if (input) {
        fireEvent.focus(input);
        expect(handleFocus).toHaveBeenCalled();
      }
    });

    it('calls onBlur handler', () => {
      const handleBlur = vi.fn();
      const { container } = render(<Input onBlur={handleBlur} />);
      const input = container.querySelector('input');
      if (input) {
        fireEvent.blur(input);
        expect(handleBlur).toHaveBeenCalled();
      }
    });
  });

  describe('Disabled State', () => {
    it('disables input', () => {
      const { container } = render(<Input disabled />);
      expect(container.querySelector('input')).toBeDisabled();
    });

    it('applies disabled styles', () => {
      const { container } = render(<Input disabled />);
      expect(container.querySelector('input')).toHaveClass(
        'opacity-50',
        'cursor-not-allowed'
      );
    });
  });

  describe('Accessibility', () => {
    it('forwards ref', () => {
      const ref = { current: null as HTMLInputElement | null };
      render(<Input ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });

    it('respects maxLength', () => {
      const { container } = render(<Input maxLength={10} />);
      expect(container.querySelector('input')).toHaveAttribute(
        'maxLength',
        '10'
      );
    });
  });

  describe('Password Toggle', () => {
    it('shows password toggle for password type', () => {
      const { container } = render(<Input type="password" />);
      expect(container.querySelector('button')).toBeInTheDocument();
    });

    it('toggles password visibility', () => {
      const { container } = render(<Input type="password" value="secret" />);
      const input = container.querySelector('input');
      const toggle = container.querySelector('button');

      if (input && toggle) {
        expect(input.type).toBe('password');
        fireEvent.click(toggle);
        expect(input.type).toBe('text');
      }
    });
  });

  describe('Clear Button', () => {
    it('shows clear button when clearable and has value', () => {
      const { container } = render(<Input clearable value="test" />);
      expect(container.querySelector('button')).toBeInTheDocument();
    });

    it('clears input on click', () => {
      const handleChange = vi.fn();
      const { container } = render(
        <Input clearable value="test" onChange={handleChange} />
      );
      const clearBtn = container.querySelector('button');
      if (clearBtn) {
        fireEvent.click(clearBtn);
        expect(handleChange).toHaveBeenCalled();
      }
    });
  });

  describe('Floating Label', () => {
    it('applies floating label styles', () => {
      const { container } = render(<Input label="Email" floatingLabel />);
      expect(container.querySelector('label')).toHaveClass('absolute');
    });
  });

  describe('Prefix/Suffix', () => {
    it('renders prefix', () => {
      const { getByText } = render(<Input prefix="$" />);
      expect(getByText('$')).toBeInTheDocument();
    });

    it('renders suffix', () => {
      const { getByText } = render(<Input suffix=".com" />);
      expect(getByText('.com')).toBeInTheDocument();
    });
  });

  describe('Copy Button', () => {
    it('shows copy button when copyable and has value', () => {
      const { container } = render(<Input copyable value="test" />);
      const buttons = container.querySelectorAll('button');
      expect(buttons.length).toBeGreaterThan(0);
    });
  });

  describe('Validation', () => {
    it('validates email on blur', () => {
      const { container, getByText } = render(<Input validate="email" />);
      const input = container.querySelector('input');
      if (input) {
        fireEvent.change(input, { target: { value: 'invalid' } });
        fireEvent.blur(input);
        expect(getByText('Invalid email')).toBeInTheDocument();
      }
    });
  });

  describe('Masking', () => {
    it('applies phone mask', () => {
      const { container } = render(<Input mask="phone" />);
      const input = container.querySelector('input');
      if (input) {
        fireEvent.change(input, { target: { value: '1234567890' } });
        expect(input.value).toMatch(/\(\d{3}\) \d{3}-\d{4}/);
      }
    });
  });
});
