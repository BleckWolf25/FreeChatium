/**
 * @file input.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Input component types.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import type { InputHTMLAttributes } from 'react';

// ---------- TYPES
/**
 * Size variants for the Input component
 * @typedef {'sm' | 'md' | 'lg'} InputSize
 *
 * @property {string} sm - Small: 32px height, compact spacing
 * @property {string} md - Medium: 40px height, standard size (default)
 * @property {string} lg - Large: 48px height, prominent size
 */
export type InputSize = 'sm' | 'md' | 'lg';

/**
 * Visual style variants for the Input component
 * @typedef {'default' | 'filled' | 'flushed' | 'unstyled'} InputVariant
 *
 * @property {string} default - Standard input with border and background
 * @property {string} filled - Borderless input with filled background
 * @property {string} flushed - Bottom-border only, commonly used in forms
 * @property {string} unstyled - Minimal input with no borders or background
 */
export type InputVariant = 'default' | 'filled' | 'flushed' | 'unstyled';

/**
 * Validation status states for the Input component
 * @typedef {'default' | 'error' | 'success' | 'warning'} InputStatus
 *
 * @property {string} default - Standard state without validation feedback
 * @property {string} error - Error state for invalid input (red theme)
 * @property {string} success - Success state for valid input (green theme)
 * @property {string} warning - Warning state for cautionary input (yellow theme)
 */
export type InputStatus = 'default' | 'error' | 'success' | 'warning';

// ---------- INTERFACES
/**
 * Properties for the Input component
 * @interface InputProps
 * @extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'>
 *
 * @property {InputSize} [size='md'] - Size variant of the input
 * @property {InputVariant} [variant='default'] - Visual style variant
 * @property {InputStatus} [status='default'] - Validation status state
 * @property {string} [label] - Label text for the input field
 * @property {string} [helperText] - Helper text displayed below the input
 * @property {string} [errorText] - Error message (overrides helperText when status is 'error')
 * @property {React.ReactNode} [leftIcon] - Icon displayed on the left side
 * @property {React.ReactNode} [rightIcon] - Icon displayed on the right side
 * @property {boolean} [isLoading=false] - Shows loading spinner on the right
 * @property {boolean} [showCharCount=false] - Shows character count when maxLength is set
 * @property {number} [maxLength] - Maximum character limit
 * @property {boolean} [animate=true] - Enables focus and hover animations
 * @property {boolean} [clearable=false] - Shows clear button when input has value
 * @property {boolean} [copyable=false] - Shows copy button to copy input value
 * @property {boolean} [floatingLabel=false] - Uses floating label pattern
 * @property {string} [prefix] - Text prefix displayed before input value
 * @property {string} [suffix] - Text suffix displayed after input value
 * @property {boolean} [autoFocus=false] - Auto-focuses input on mount
 * @property {number} [debounceMs] - Debounce delay for onChange events (ms)
 * @property {function} [onDebouncedChange] - Callback for debounced value changes
 * @property {'phone' | 'card' | 'date' | 'custom'} [mask] - Input masking pattern
 * @property {string} [maskPattern] - Custom mask pattern (e.g., '###-###-####')
 * @property {'email' | 'url' | 'phone' | function} [validate] - Validation type or custom validator
 *
 * @example
 * ```tsx
 * // Basic input with label
 * <Input
 *   label="Email address"
 *   placeholder="Enter your email"
 *   validate="email"
 * />
 *
 * // Input with icons and clear button
 * <Input
 *   leftIcon={<MailIcon />}
 *   rightIcon={<InfoIcon />}
 *   clearable
 *   placeholder="Search..."
 * />
 *
 * // Input with validation and helper text
 * <Input
 *   label="Password"
 *   type="password"
 *   status="error"
 *   errorText="Password must be at least 8 characters"
 *   maxLength={20}
 *   showCharCount
 * />
 *
 * // Input with debounced change handler
 * <Input
 *   debounceMs={300}
 *   onDebouncedChange={(value) => console.log(value)}
 *   placeholder="Type to search..."
 * />
 * ```
 */
export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  size?: InputSize;
  variant?: InputVariant;
  status?: InputStatus;
  label?: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
  showCharCount?: boolean;
  maxLength?: number;
  animate?: boolean;
  clearable?: boolean;
  copyable?: boolean;
  floatingLabel?: boolean;
  prefix?: string;
  suffix?: string;
  autoFocus?: boolean;
  debounceMs?: number;
  onDebouncedChange?: (value: string) => void;
  mask?: 'phone' | 'card' | 'date' | 'custom';
  maskPattern?: string;
  validate?: 'email' | 'url' | 'phone' | ((value: string) => boolean);
}

/**
 * Properties for the InputGroup component
 * @interface InputGroupProps
 *
 * @description
 * Wrapper component for grouping multiple input-related elements
 * (inputs, buttons, icons) with consistent styling and spacing.
 *
 * @property {React.ReactNode} children - Input elements to group together
 * @property {string} [className] - Additional CSS classes
 *
 * @example
 * ```tsx
 * // Grouping input with button
 * <InputGroup>
 *   <Input placeholder="Enter discount code" />
 *   <Button variant="primary">Apply</Button>
 * </InputGroup>
 *
 * // Grouping multiple inputs
 * <InputGroup>
 *   <Input placeholder="First name" />
 *   <Input placeholder="Last name" />
 * </InputGroup>
 * ```
 */
export interface InputGroupProps {
  children: React.ReactNode;
  className?: string;
}
