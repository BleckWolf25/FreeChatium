/**
 * @file input.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Input UI element.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import { forwardRef, useState, useEffect, useRef, useCallback } from 'react';
import { clsx } from 'clsx';
import { Loader2, Eye, EyeOff, X, Copy, Check } from 'lucide-react';
import type { InputProps } from './input.types';
import {
  INPUT_SIZES,
  INPUT_VARIANTS,
  INPUT_STATUS_COLORS,
  LABEL_SIZES,
  MASK_PATTERNS,
  VALIDATION_PATTERNS,
} from './input.constants';

// ---------- COMPONENT
/**
 * A highly customizable input component with enhanced UX features including:
 * - Multiple visual variants and sizes
 * - Input masking and validation
 * - Debounced change events
 * - Copy, clear, and password toggle functionality
 * - Floating labels and character counting
 * - Loading states and icons
 * - Accessibility features and dark mode support
 *
 * @component
 * @example
 * ```tsx
 * // Basic input with label
 * <Input label="Email" placeholder="Enter your email" validate="email" />
 *
 * // Input with icons and clear button
 * <Input
 *   leftIcon={<SearchIcon />}
 *   clearable
 *   placeholder="Search..."
 *   debounceMs={300}
 *   onDebouncedChange={handleSearch}
 * />
 *
 * // Password input with toggle and validation
 * <Input
 *   type="password"
 *   label="Password"
 *   placeholder="Enter password"
 *   showCharCount
 *   maxLength={20}
 *   validate={(val) => val.length >= 8}
 * />
 *
 * // Input with mask and prefix
 * <Input
 *   label="Phone number"
 *   mask="phone"
 *   prefix="+1"
 *   placeholder="(555) 123-4567"
 * />
 * ```
 *
 * @param {InputSize} [size='md'] - Size variant of the input
 * @param {InputVariant} [variant='default'] - Visual style variant
 * @param {InputStatus} [status='default'] - Validation status state
 * @param {string} [label] - Label text for the input field
 * @param {string} [helperText] - Helper text displayed below the input
 * @param {string} [errorText] - Error message (overrides helperText when status is 'error')
 * @param {React.ReactNode} [leftIcon] - Icon displayed on the left side
 * @param {React.ReactNode} [rightIcon] - Icon displayed on the right side
 * @param {boolean} [isLoading=false] - Shows loading spinner on the right
 * @param {boolean} [showCharCount=false] - Shows character count when maxLength is set
 * @param {number} [maxLength] - Maximum character limit
 * @param {boolean} [animate=true] - Enables focus and hover animations
 * @param {boolean} [clearable=false] - Shows clear button when input has value
 * @param {boolean} [copyable=false] - Shows copy button to copy input value
 * @param {boolean} [floatingLabel=false] - Uses floating label pattern
 * @param {string} [prefix] - Text prefix displayed before input value
 * @param {string} [suffix] - Text suffix displayed after input value
 * @param {boolean} [autoFocus=false] - Auto-focuses input on mount
 * @param {number} [debounceMs] - Debounce delay for onChange events (ms)
 * @param {function} [onDebouncedChange] - Callback for debounced value changes
 * @param {'phone' | 'card' | 'date' | 'custom'} [mask] - Input masking pattern
 * @param {string} [maskPattern] - Custom mask pattern (e.g., '###-###-####')
 * @param {'email' | 'url' | 'phone' | function} [validate] - Validation type or custom validator
 * @param {string} [className] - Additional CSS classes
 * @param {boolean} [disabled] - Disables the input
 * @param {string} [type='text'] - HTML input type
 * @param {string} [value] - Controlled input value
 * @param {function} [onChange] - Change event handler
 * @param {function} [onFocus] - Focus event handler
 * @param {function} [onBlur] - Blur event handler
 * @param {Object} [props] - Additional HTML input attributes
 *
 * @returns {React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>} Input component with forwarded ref
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'md',
      variant = 'default',
      status = 'default',
      label,
      helperText,
      errorText,
      leftIcon,
      rightIcon,
      isLoading = false,
      showCharCount = false,
      maxLength,
      animate = true,
      clearable = false,
      copyable = false,
      floatingLabel = false,
      prefix,
      suffix,
      autoFocus = false,
      debounceMs,
      onDebouncedChange,
      mask,
      maskPattern,
      validate,
      className,
      disabled,
      type = 'text',
      value,
      onChange,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    /**
     * State for focus management
     * @type {[boolean, Function]}
     */
    const [isFocused, setIsFocused] = useState(false);

    /**
     * State for password visibility toggle
     * @type {[boolean, Function]}
     */
    const [showPassword, setShowPassword] = useState(false);

    /**
     * State for copy feedback
     * @type {[boolean, Function]}
     */
    const [copied, setCopied] = useState(false);

    /**
     * State for validation errors
     * @type {[string | null, Function]}
     */
    const [validationError, setValidationError] = useState<string | null>(null);

    /**
     * Ref for debounce timer cleanup
     * @type {React.MutableRefObject<NodeJS.Timeout | undefined>}
     */
    const debounceTimerRef = useRef<NodeJS.Timeout | undefined>(undefined);

    /**
     * Internal ref fallback for input element
     * @type {React.MutableRefObject<HTMLInputElement | null>}
     */
    const internalRef = useRef<HTMLInputElement>(null);
    const inputRef = (ref as React.RefObject<HTMLInputElement>) ?? internalRef;

    const val = value?.toString() ?? '';
    const hasValue = val.length > 0;
    const charCount = val.length;

    /**
     * Auto-focus effect on component mount
     */
    useEffect(() => {
      if (autoFocus && inputRef.current) {
        inputRef.current.focus();
      }
    }, [autoFocus, inputRef]);

    /**
     * Cleanup effect for debounce timer
     */
    useEffect(() => {
      return () => {
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
      };
    }, []);

    /**
     * Applies input masking based on pattern
     * @param {string} val - Input value to mask
     * @returns {string} Masked input value
     */
    const applyMask = useCallback(
      (val: string): string => {
        if (!mask && !maskPattern) return val;
        const pattern =
          maskPattern ?? (mask && mask !== 'custom' ? MASK_PATTERNS[mask] : '');
        if (!pattern) return val;

        const numbers = val.replace(/\D/g, '');
        let masked = '';
        let numIndex = 0;

        for (let i = 0; i < pattern.length && numIndex < numbers.length; i++) {
          if (pattern[i] === '#') {
            masked += numbers[numIndex++];
          } else {
            masked += pattern[i];
          }
        }
        return masked;
      },
      [mask, maskPattern]
    );

    /**
     * Validates input value against validation rules
     * @param {string} val - Value to validate
     * @returns {boolean} Validation result
     */
    const validateInput = useCallback(
      (val: string): boolean => {
        if (!validate) return true;

        if (typeof validate === 'function') {
          return validate(val);
        }

        const pattern = VALIDATION_PATTERNS[validate];
        return pattern.test(val);
      },
      [validate]
    );

    /**
     * Handles focus events and updates focus state
     * @param {React.FocusEvent<HTMLInputElement>} e - Focus event
     */
    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    /**
     * Handles blur events, updates focus state, and triggers validation
     * @param {React.FocusEvent<HTMLInputElement>} e - Blur event
     */
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);

      if (validate && e.target.value) {
        const isValid = validateInput(e.target.value);
        if (!isValid) {
          setValidationError(
            `Invalid ${typeof validate === 'string' ? validate : 'input'}`
          );
        } else {
          setValidationError(null);
        }
      }

      onBlur?.(e);
    };

    /**
     * Clears input value and focuses the input
     */
    const handleClear = useCallback(() => {
      if (inputRef.current) {
        const event = new Event('input', { bubbles: true });
        inputRef.current.value = '';
        inputRef.current.dispatchEvent(event);
        onChange?.({
          target: inputRef.current,
        } as React.ChangeEvent<HTMLInputElement>);
        inputRef.current.focus();
      }
    }, [inputRef, onChange]);

    /**
     * Copies input value to clipboard with fallback for older browsers
     */
    const handleCopy = useCallback(async () => {
      const textToCopy = val || inputRef.current?.value || '';
      if (!textToCopy) return;

      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          // Fallback for older browsers
          const textarea = document.createElement('textarea');
          textarea.value = textToCopy;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }, [val, inputRef]);

    /**
     * Toggles password visibility state
     */
    const togglePasswordVisibility = useCallback(() => {
      setShowPassword((prev) => !prev);
    }, []);

    /**
     * Handles keyboard events for accessibility and shortcuts
     * @param {React.KeyboardEvent<HTMLInputElement>} e - Keyboard event
     */
    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k' && clearable) {
          e.preventDefault();
          handleClear();
        }
        if (e.key === 'Escape') {
          inputRef.current?.blur();
        }
        props.onKeyDown?.(e);
      },
      [clearable, handleClear, inputRef, props]
    );

    /**
     * Handles input changes with masking and debouncing
     * @param {React.ChangeEvent<HTMLInputElement>} e - Change event
     */
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let val = e.target.value;

      if (mask || maskPattern) {
        val = applyMask(val);
        e.target.value = val;
      }

      onChange?.(e);

      if (debounceMs && onDebouncedChange) {
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
        debounceTimerRef.current = setTimeout(() => {
          onDebouncedChange(val);
        }, debounceMs);
      }
    };

    // Derived state and conditionals
    const displayStatus = (errorText ?? validationError) ? 'error' : status;
    const displayHelperText = errorText ?? validationError ?? helperText;
    const inputType = type === 'password' && showPassword ? 'text' : type;
    const showClearButton = clearable && hasValue && !disabled && !isLoading;
    const showCopyButton = copyable && hasValue && !disabled;
    const showPasswordToggle = type === 'password' && !disabled;
    const hasRightContent =
      (suffix ?? rightIcon ?? isLoading) ||
      showClearButton ||
      showCopyButton ||
      showPasswordToggle;
    const hasLeftContent = leftIcon ?? prefix;

    /**
     * CSS classes for the input element
     * @type {string}
     */
    const inputClasses = clsx(
      'w-full outline-none transition-all duration-200',
      INPUT_SIZES[size],
      INPUT_VARIANTS[variant],
      INPUT_STATUS_COLORS[displayStatus],
      variant !== 'unstyled' && 'focus:ring-2 focus:ring-opacity-50',
      animate && 'transform',
      animate && isFocused && 'scale-[1.01]',
      animate && validationError && 'animate-[shake_0.3s_ease-in-out]',
      hasLeftContent && 'pl-10',
      hasRightContent && 'pr-10',
      disabled && 'opacity-50 cursor-not-allowed',
      floatingLabel && '!py-0',
      'placeholder:text-gray-400 dark:placeholder:text-gray-500',
      'text-gray-900 dark:text-gray-100',
      type === 'password' &&
        '[&::-ms-reveal]:hidden [&::-ms-clear]:hidden [&::-webkit-contacts-auto-fill-button]:hidden [&::-webkit-credentials-auto-fill-button]:hidden',
      className
    );

    /**
     * CSS classes for the label element
     * @type {string}
     */
    const labelClasses = clsx(
      'font-medium transition-all duration-200',
      floatingLabel
        ? [
            'absolute pointer-events-none',
            hasLeftContent ? 'left-8' : 'left-4',
            isFocused || hasValue
              ? '-top-2 text-xs bg-white dark:bg-gray-800 px-1'
              : 'top-1/2 -translate-y-1/2 text-sm',
          ]
        : ['block mb-1.5', LABEL_SIZES[size]],
      isFocused && 'text-blue-600 dark:text-blue-400',
      displayStatus === 'error' && 'text-red-600 dark:text-red-400',
      displayStatus === 'success' && 'text-green-600 dark:text-green-400',
      displayStatus === 'warning' && 'text-yellow-600 dark:text-yellow-400',
      !isFocused &&
        displayStatus === 'default' &&
        'text-gray-700 dark:text-gray-300'
    );

    /**
     * CSS classes for helper/error text
     * @type {string}
     */
    const helperTextClasses = clsx(
      'text-xs mt-1.5 transition-all duration-200',
      displayStatus === 'error' && 'text-red-600 dark:text-red-400',
      displayStatus === 'success' && 'text-green-600 dark:text-green-400',
      displayStatus === 'warning' && 'text-yellow-600 dark:text-yellow-400',
      displayStatus === 'default' && 'text-gray-500 dark:text-gray-400'
    );

    // ---------- RENDER
    return (
      <div className="w-full">
        {label && !floatingLabel && (
          <label className={labelClasses}>
            {label}
            {props.required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}

        <div className={clsx('relative', floatingLabel && 'pt-2')}>
          {(leftIcon ?? prefix) && (
            <div className="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-gray-400 dark:text-gray-500">
              {prefix ? <span className="text-sm">{prefix}</span> : leftIcon}
            </div>
          )}

          {floatingLabel && label && (
            <label htmlFor={props.id} className={labelClasses}>
              {label}
              {props.required && <span className="ml-1 text-red-500">*</span>}
            </label>
          )}

          <input
            ref={inputRef}
            type={inputType}
            value={value}
            onChange={handleChange}
            autoComplete={
              type === 'password' ? 'current-password' : props.autoComplete
            }
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            disabled={disabled ?? isLoading}
            maxLength={maxLength}
            className={inputClasses}
            placeholder={floatingLabel ? '' : props.placeholder}
            aria-invalid={displayStatus === 'error'}
            aria-describedby={displayHelperText ? 'input-helper' : undefined}
            {...props}
          />

          {hasRightContent && (
            <div className="absolute top-1/2 right-3 z-10 flex -translate-y-1/2 items-center gap-1 text-gray-400 dark:text-gray-500">
              {suffix && <span className="text-sm">{suffix}</span>}
              {showClearButton && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear input"
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              {showCopyButton && (
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? 'Copied' : 'Copy to clipboard'}
                  className="pointer-events-auto flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              )}
              {showPasswordToggle && (
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              )}
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {rightIcon && !isLoading && rightIcon}
            </div>
          )}
        </div>

        {(displayHelperText ?? showCharCount) && (
          <div className="mt-1.5 flex items-center justify-between">
            {displayHelperText && (
              <p
                id="input-helper"
                className={helperTextClasses}
                role="alert"
                aria-live="polite"
              >
                {displayHelperText}
              </p>
            )}
            {showCharCount && maxLength && (
              <p className="ml-auto text-xs text-gray-500 dark:text-gray-400">
                {charCount}/{maxLength}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

// ---------- PROP TYPES
Input.displayName = 'Input';
