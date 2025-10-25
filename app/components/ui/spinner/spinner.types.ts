/**
 * @file spinner.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Spinner component types.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- TYPES
/**
 * Size variants for the Spinner component
 * @typedef {'xs' | 'sm' | 'md' | 'lg' | 'xl'} SpinnerSize
 *
 * @property {string} xs - Extra small: 12px × 12px
 * @property {string} sm - Small: 14px × 14px
 * @property {string} md - Medium: 16px × 16px (default)
 * @property {string} lg - Large: 20px × 20px
 * @property {string} xl - Extra large: 24px × 24px
 */
export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Color variants for the Spinner component
 * @typedef {'primary' | 'secondary' | 'destructive' | 'success' | 'warning' | 'white' | 'current'} SpinnerColor
 *
 * @property {string} primary - Primary brand color
 * @property {string} secondary - Secondary brand color
 * @property {string} destructive - Error/danger state (red)
 * @property {string} success - Success state (green)
 * @property {string} warning - Warning state (yellow)
 * @property {string} white - Pure white color
 * @property {string} current - Inherits current text color
 */
export type SpinnerColor =
  | 'primary'
  | 'secondary'
  | 'destructive'
  | 'success'
  | 'warning'
  | 'white'
  | 'current';

/**
 * Animation speed variants for the Spinner component
 * @typedef {'slow' | 'normal' | 'fast'} SpinnerSpeed
 *
 * @property {string} slow - Slow animation (2-3 seconds per cycle)
 * @property {string} normal - Normal animation speed (1-1.5 seconds per cycle)
 * @property {string} fast - Fast animation (0.5-1 second per cycle)
 */
export type SpinnerSpeed = 'slow' | 'normal' | 'fast';

/**
 * Visual style variants for the Spinner component
 * @typedef {'circular' | 'dots' | 'bars' | 'pulse'} SpinnerVariant
 *
 * @property {string} circular - Classic circular spinner (default)
 * @property {string} dots - Three bouncing dots animation
 * @property {string} bars - Multiple vertical bars animation
 * @property {string} pulse - Pulsating circle animation
 */
export type SpinnerVariant = 'circular' | 'dots' | 'bars' | 'pulse';

// ---------- INTERFACES
/**
 * Properties for the Spinner component
 * @interface SpinnerProps
 *
 * @property {SpinnerSize} [size='md'] - Size variant of the spinner
 * @property {SpinnerColor} [color='current'] - Color variant of the spinner
 * @property {SpinnerSpeed} [speed='normal'] - Animation speed variant
 * @property {SpinnerVariant} [variant='circular'] - Visual style variant
 * @property {string} [className] - Additional CSS classes to apply
 * @property {string} [label] - Accessibility label for screen readers (recommended when spinner is standalone)
 * @property {number} [trackOpacity=0.2] - Opacity of the spinner track (background element)
 * @property {boolean} [reverse=false] - Reverses the animation direction
 * @property {boolean} [paused=false] - Pauses the animation while keeping spinner visible
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Spinner size="lg" color="primary" />
 *
 * // With accessibility label
 * <Spinner label="Loading user data..." />
 *
 * // Custom styling
 * <Spinner
 *   variant="dots"
 *   speed="fast"
 *   className="my-custom-class"
 *   trackOpacity={0.1}
 * />
 * ```
 */
export interface SpinnerProps {
  size?: SpinnerSize;
  color?: SpinnerColor;
  speed?: SpinnerSpeed;
  variant?: SpinnerVariant;
  className?: string;
  label?: string;
  trackOpacity?: number;
  reverse?: boolean;
  paused?: boolean;
}
