/**
 * @file spinner.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Spinner component constants for sizes, colors, speeds, and stroke widths.
 *
 * @since 2025-10-25
 * @updated 2025-10-26
 */
// ---------- CONSTANTS
/**
 * CSS class mappings for spinner sizes
 * @constant {Object} SPINNER_SIZES
 * @property {string} xs - Extra small spinner size
 * @property {string} sm - Small spinner size
 * @property {string} md - Medium spinner size
 * @property {string} lg - Large spinner size
 * @property {string} xl - Extra large spinner size
 *
 * @example
 * ```tsx
 * // Using with Spinner component
 * <Spinner size="md" />
 * ```
 */
export const SPINNER_SIZES = {
  xs: 'h-3 w-3',
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
  xl: 'h-6 w-6',
} as const;

/**
 * CSS class mappings for spinner colors
 * @constant {Object} SPINNER_COLORS
 * @property {string} primary - Primary color variant
 * @property {string} secondary - Secondary color variant
 * @property {string} destructive - Destructive color variant
 * @property {string} success - Success color variant
 * @property {string} warning - Warning color variant
 * @property {string} white - White color variant
 * @property {string} current - Current color variant
 *
 * @example
 * ```tsx
 * // Using with Spinner component
 * <Spinner color="primary" />
 * ```
 */
export const SPINNER_COLORS = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  destructive: 'text-danger',
  success: 'text-success',
  warning: 'text-warning',
  white: 'text-primary-foreground',
  current: '',
} as const;

/**
 * CSS class mappings for spinner speeds
 * @constant {Object} SPINNER_SPEEDS
 * @property {string} slow - Slow spin animation speed
 * @property {string} normal - Normal spin animation speed
 * @property {string} fast - Fast spin animation speed
 *
 * @example
 * ```tsx
 * // Using with Spinner component
 * <Spinner speed="normal" />
 * ```
 */
export const SPINNER_SPEEDS = {
  slow: 'animate-[spin_1.5s_linear_infinite]',
  normal: 'animate-spin',
  fast: 'animate-[spin_0.5s_linear_infinite]',
} as const;

/**
 * CSS class mappings for spinner stroke widths
 * @constant {Object} SPINNER_STROKE_WIDTHS
 * @property {string} xs - Extra small stroke width
 * @property {string} sm - Small stroke width
 * @property {string} md - Medium stroke width
 * @property {string} lg - Large stroke width
 * @property {string} xl - Extra large stroke width
 *
 * @example
 * ```tsx
 * // Using with Spinner component
 * <Spinner size="md" />
 * ```
 */
export const SPINNER_STROKE_WIDTHS = {
  xs: '3',
  sm: '3',
  md: '4',
  lg: '4',
  xl: '5',
} as const;
