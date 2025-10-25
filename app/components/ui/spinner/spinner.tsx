/**
 * @file spinner.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Loading spinner component.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';
import type { SpinnerProps } from './spinner.types';
import {
  SPINNER_SIZES,
  SPINNER_COLORS,
  SPINNER_SPEEDS,
} from './spinner.constants';

// ---------- COMPONENT
/**
 * A flexible loading spinner component with multiple visual variants, sizes, and colors.
 * Supports circular, dots, bars, and pulse animations with full accessibility support.
 *
 * @component
 * @example
 * ```tsx
 * // Basic circular spinner
 * <Spinner />
 *
 * // Large primary colored spinner
 * <Spinner size="lg" color="primary" />
 *
 * // Dots variant with accessibility label
 * <Spinner variant="dots" label="Loading content..." />
 *
 * // Fast reverse animation
 * <Spinner speed="fast" reverse />
 *
 * // Paused spinner (static)
 * <Spinner paused label="Processing complete" />
 * ```
 *
 * @param {SpinnerSize} [size='md'] - Size variant of the spinner
 * @param {SpinnerColor} [color='current'] - Color variant of the spinner
 * @param {SpinnerSpeed} [speed='normal'] - Animation speed variant
 * @param {SpinnerVariant} [variant='circular'] - Visual style variant
 * @param {string} [className] - Additional CSS classes to apply
 * @param {string} [label] - Accessibility label for screen readers
 * @param {number} [trackOpacity=0.25] - Opacity of the spinner track (circular variant only)
 * @param {boolean} [reverse=false] - Reverses the animation direction
 * @param {boolean} [paused=false] - Pauses the animation while keeping spinner visible
 *
 * @returns {JSX.Element} Spinner element with appropriate ARIA attributes and animations
 */
export function Spinner({
  size = 'md',
  color = 'current',
  speed = 'normal',
  variant = 'circular',
  className,
  label,
  trackOpacity = 0.25,
  reverse = false,
  paused = false,
}: SpinnerProps) {
  /**
   * Animation class with reverse direction if specified
   * @type {string}
   */
  const spinAnimation = reverse
    ? SPINNER_SPEEDS[speed].replace('spin', 'spin-reverse')
    : SPINNER_SPEEDS[speed];

  /**
   * Base CSS classes for the spinner
   * @type {string}
   */
  const baseClasses = clsx(
    SPINNER_SIZES[size],
    SPINNER_COLORS[color],
    paused ? '' : spinAnimation,
    reverse && '[animation-direction:reverse]',
    className
  );

  // Dots variant: Three bouncing dots with staggered animation
  if (variant === 'dots') {
    return (
      <div
        className={clsx('flex gap-1', className)}
        role={label ? 'status' : undefined}
        aria-label={label}
        aria-hidden={!label}
        data-size={size}
        data-variant={variant}
      >
        {label && <span className="sr-only">{label}</span>}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={clsx(
              'rounded-full',
              SPINNER_SIZES[size],
              SPINNER_COLORS[color] ?? 'bg-current',
              paused ? '' : 'animate-pulse'
            )}
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    );
  }

  // Bars variant: Three vertical bars with wave animation
  if (variant === 'bars') {
    return (
      <div
        className={clsx('flex items-end gap-0.5', className)}
        role={label ? 'status' : undefined}
        aria-label={label}
        aria-hidden={!label}
        data-size={size}
        data-variant={variant}
      >
        {label && <span className="sr-only">{label}</span>}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={clsx(
              'w-1',
              size === 'xs'
                ? 'h-2'
                : size === 'sm'
                  ? 'h-3'
                  : size === 'md'
                    ? 'h-4'
                    : size === 'lg'
                      ? 'h-5'
                      : 'h-6',
              SPINNER_COLORS[color] ?? 'bg-current',
              paused ? '' : 'animate-[bounce_1s_ease-in-out_infinite]'
            )}
            style={{ animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>
    );
  }

  // Pulse variant: Pulsating circle animation
  if (variant === 'pulse') {
    return (
      <div
        className={clsx(
          'rounded-full',
          baseClasses.replace(spinAnimation, ''),
          paused ? '' : 'animate-ping',
          SPINNER_COLORS[color] ?? 'bg-current'
        )}
        role={label ? 'status' : undefined}
        aria-label={label}
        aria-hidden={!label}
        data-size={size}
        data-variant={variant}
      >
        {label && <span className="sr-only">{label}</span>}
      </div>
    );
  }

  // ---------- RENDER
  return (
    <Loader2
      className={baseClasses}
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={!label}
      data-size={size}
      data-variant={variant}
      style={{ opacity: trackOpacity }}
    />
  );
}
