/**
 * @file card.constants.ts
 *
 * @version 1.0.0
 * @author mmesquita23
 * @contributors
 * @license MIT
 *
 * @description
 * Card component constants for variants and sizes.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- CONSTANTS
/**
 * CSS class mappings for card visual variants
 * @constant {Object} VARIANT_CLASSES
 * @property {string} default - Default card style using global .card class with base shadows
 * @property {string} outlined - Outlined card with border using global styles
 * @property {string} elevated - Elevated card with enhanced shadow using global .card and .card-elevated classes
 * @property {string} clickable - Interactive card using global .card and .card-interactive classes
 *
 * @example
 * ```tsx
 * // Using with Card component
 * <Card variant="clickable" onClick={handleClick}>
 *   Clickable card
 * </Card>
 * ```
 */
export const VARIANT_CLASSES = {
  default: 'card',
  outlined: 'card border border-border bg-background',
  elevated: 'card card-elevated',
  clickable: 'card card-interactive',
} as const;

/**
 * CSS class mappings for card sizes with responsive padding
 * @constant {Object} SIZE_CLASSES
 * @property {string} sm - Small size with responsive padding: p-2 on mobile, p-4 on md+
 * @property {string} md - Medium size with responsive padding: p-4 on mobile, p-6 on md+
 * @property {string} lg - Large size with responsive padding: p-6 on mobile, p-8 on md+
 *
 * @example
 * ```tsx
 * // Responsive card
 * <Card size="md">Responsive padding</Card>
 * ```
 */
export const SIZE_CLASSES = {
  sm: 'p-2 md:p-4',
  md: 'p-4 md:p-6',
  lg: 'p-6 md:p-8',
} as const;

/**
 * CSS class mappings for card entrance animations
 * @constant {Object} ANIMATION_CLASSES
 * @property {string} none - No animation
 * @property {string} fade-in - Fade in from transparent
 * @property {string} slide-up - Slide up from bottom with fade
 * @property {string} slide-down - Slide down from top with fade
 * @property {string} scale-in - Scale in from smaller size with fade
 *
 * @example
 * ```tsx
 * // Card with entrance animation
 * <Card animation="fade-in">Animated card</Card>
 * ```
 */
export const ANIMATION_CLASSES = {
  none: '',
  'fade-in': 'animate-in fade-in duration-300',
  'slide-up': 'animate-in slide-in-from-bottom-4 fade-in duration-300',
  'slide-down': 'animate-in slide-in-from-top-4 fade-in duration-300',
  'scale-in': 'animate-in zoom-in-95 fade-in duration-300',
} as const;
