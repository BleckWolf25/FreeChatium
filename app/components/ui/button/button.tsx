/**
 * @file button.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Button UI element.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import { useMemo, forwardRef, useState, useCallback } from 'react';
import { animated } from 'react-spring';
import { clsx } from 'clsx';
import type { ButtonProps, IconOnlyButtonProps } from './button.types';
import { Spinner } from '../spinner';
import { VARIANT_CLASSES, SIZE_CLASSES } from './button.constants';

// ---------- COMPONENT
/**
 * A highly customizable Button component with support for multiple variants, sizes,
 * loading states, icons, and animations.
 *
 * @component
 * @example
 * ```tsx
 * // Basic button
 * <Button variant="primary" onClick={handleClick}>
 *   Click me
 * </Button>
 *
 * // Icon button with loading state
 * <Button
 *   variant="outline"
 *   iconLeft={<Icon />}
 *   loading={true}
 *   ariaLabel="Save changes"
 * >
 *   Save
 * </Button>
 *
 * // Icon-only button
 * <Button
 *   iconOnly
 *   iconLeft={<CloseIcon />}
 *   ariaLabel="Close dialog"
 *   variant="ghost"
 * />
 * ```
 *
 * @param {React.ReactNode} children - Button text content
 * @param {string} variant - Visual style variant: 'primary', 'secondary', 'outline', 'ghost', 'danger'
 * @param {string} size - Size variant: 'sm', 'md', 'lg'
 * @param {boolean} disabled - Whether the button is disabled
 * @param {boolean} loading - Shows loading spinner when true
 * @param {boolean} fullWidth - Makes button full width of container
 * @param {boolean} rounded - Uses circular corners when true
 * @param {React.ReactNode} iconLeft - Icon displayed before text
 * @param {React.ReactNode} iconRight - Icon displayed after text
 * @param {boolean} iconOnly - Renders as icon-only button (requires ariaLabel)
 * @param {string} className - Additional CSS classes
 * @param {string} type - HTML button type: 'button', 'submit', 'reset'
 * @param {Function} onClick - Click event handler
 * @param {Function} onKeyDown - Keyboard event handler
 * @param {string} ariaLabel - Accessibility label (required for iconOnly)
 * @param {string} ariaDescribedBy - ID of element describing the button
 * @param {string} id - HTML id attribute
 * @param {string} name - HTML name attribute
 * @param {string} value - HTML value attribute
 * @param {string} form - HTML form attribute
 * @param {boolean} autoFocus - Auto-focuses button on mount
 * @param {number} tabIndex - Tab index for keyboard navigation
 * @param {string} loadingText - Accessibility label for loading state
 * @param {boolean} preventDoubleClick - Prevents double-click submissions with 500ms cooldown
 * @param {number} iconGap - Custom gap size between icon and text (overrides default)
 * @param {React.Ref} ref - Forwarded ref to the button element
 *
 * @returns {JSX.Element} Animated button element with proper accessibility attributes
 */
export const Button = forwardRef<
  HTMLButtonElement,
  ButtonProps | IconOnlyButtonProps
>(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    fullWidth = false,
    rounded = false,
    iconLeft,
    iconRight,
    iconOnly = false,
    className,
    type = 'button',
    onClick,
    onKeyDown,
    ariaLabel,
    ariaDescribedBy,
    id,
    name,
    value,
    form,
    autoFocus = false,
    tabIndex,
    loadingText,
    preventDoubleClick = false,
    iconGap,
  },
  ref
) {
  const isDisabled = disabled || loading;
  const [isClicking, setIsClicking] = useState(false);

  /**
   * Spring animation properties for disabled state transitions.
   * Memoized to prevent unnecessary recalculations and uses immediate flag for instant disabled state.
   * @type {import('react-spring').SpringValue}
   */
  const springProps = useMemo(
    () => ({
      transform: isDisabled ? 'scale(0.98)' : 'scale(1)',
      opacity: isDisabled ? 0.6 : 1,
      config: { tension: 300, friction: 20 },
      immediate: isDisabled,
    }),
    [isDisabled]
  );

  /**
   * Memoized size class based on button size and iconOnly state.
   * Supports custom iconGap override for spacing between icon and text.
   * @type {string}
   */
  const sizeClass = useMemo(() => {
    const baseClass = SIZE_CLASSES[size][iconOnly ? 'iconOnly' : 'default'];
    if (iconGap && !iconOnly) {
      return baseClass.replace(/gap-[\d.]+/, `gap-${iconGap}`);
    }
    return baseClass;
  }, [size, iconOnly, iconGap]);

  /**
   * Memoized icon content for icon-only buttons.
   * Prioritizes iconLeft, then iconRight, then children.
   * @type {React.ReactNode}
   */
  const icon = useMemo(() => {
    if (!iconOnly) return null;
    return iconLeft ?? iconRight ?? children;
  }, [iconOnly, iconLeft, iconRight, children]);

  /**
   * Click handler with optional double-click prevention.
   * When preventDoubleClick is enabled, disables button for 500ms after click.
   * @param {React.MouseEvent<HTMLButtonElement>} event - Click event
   */
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (preventDoubleClick && !isClicking) {
        setIsClicking(true);
        setTimeout(() => setIsClicking(false), 500);
      }
      onClick?.(event);
    },
    [onClick, preventDoubleClick, isClicking]
  );

  // Development-only warning if iconOnly button lacks accessibility label
  if (process.env.NODE_ENV !== 'production' && iconOnly && !ariaLabel) {
    console.warn('Button: ariaLabel is required when iconOnly is true');
  }

  // ---------- RENDER
  return (
    <animated.button
      ref={ref}
      id={id}
      name={name}
      value={value}
      form={form}
      type={type}
      disabled={isDisabled || (preventDoubleClick && isClicking)}
      onClick={handleClick}
      onKeyDown={onKeyDown}
      autoFocus={autoFocus}
      tabIndex={tabIndex}
      aria-label={loading && loadingText ? loadingText : ariaLabel}
      aria-describedby={ariaDescribedBy}
      aria-busy={loading}
      data-variant={variant}
      data-size={size}
      style={springProps}
      className={clsx(
        'inline-flex items-center justify-center font-medium',
        'focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
        'transition-transform active:scale-95',
        'disabled:pointer-events-none disabled:opacity-60',
        rounded ? 'rounded-full' : 'rounded-md',
        fullWidth && 'w-full',
        VARIANT_CLASSES[variant],
        sizeClass,
        className
      )}
    >
      {loading ? (
        <>
          <Spinner size={size} />
          {!iconOnly && children}
        </>
      ) : iconOnly ? (
        icon
      ) : (
        <>
          {iconLeft && <span aria-hidden="true">{iconLeft}</span>}
          {children}
          {iconRight && <span aria-hidden="true">{iconRight}</span>}
        </>
      )}
    </animated.button>
  );
});
