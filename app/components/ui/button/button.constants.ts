/**
 * @file button.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Button component constants for variants and sizes.
 *
 * @since 2025-10-25
 * @updated 2025-10-26
 */
// ---------- CONSTANTS
/**
 * CSS class mappings for button visual variants
 * @constant {Object} VARIANT_CLASSES
 * @property {string} primary - Primary button style with solid background
 * @property {string} secondary - Secondary button style with muted background
 * @property {string} ghost - Ghost button style that appears on hover
 * @property {string} destructive - Destructive action button with red theme
 * @property {string} outline - Outline button with border and transparent background
 * @property {string} link - Link-style button that looks like text link
 * @property {string} success - Success state button with green theme
 * @property {string} warning - Warning state button with yellow theme
 *
 * @example
 * ```tsx
 * // Using with Button component
 * <Button variant="primary" className={VARIANT_CLASSES.primary}>
 *   Primary Button
 * </Button>
 * ```
 */
export const VARIANT_CLASSES = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  ghost: 'hover:bg-accent hover:text-accent-foreground',
  destructive: 'bg-danger text-danger-foreground hover:bg-danger/90',
  outline:
    'border-2 border-border bg-transparent hover:bg-accent hover:text-accent-foreground',
  link: 'text-primary underline-offset-4 hover:underline',
  success: 'bg-success text-success-foreground hover:bg-success/90',
  warning: 'bg-warning text-warning-foreground hover:bg-warning/90',
} as const;

/**
 * CSS class mappings for button sizes and their icon-only equivalents
 * @constant {Object} SIZE_CLASSES
 * @property {Object} xs - Extra small size classes
 * @property {string} xs.default - Default extra small button classes
 * @property {string} xs.iconOnly - Icon-only extra small button classes
 * @property {Object} sm - Small size classes
 * @property {string} sm.default - Default small button classes
 * @property {string} sm.iconOnly - Icon-only small button classes
 * @property {Object} md - Medium size classes
 * @property {string} md.default - Default medium button classes
 * @property {string} md.iconOnly - Icon-only medium button classes
 * @property {Object} lg - Large size classes
 * @property {string} lg.default - Default large button classes
 * @property {string} lg.iconOnly - Icon-only large button classes
 * @property {Object} xl - Extra large size classes
 * @property {string} xl.default - Default extra large button classes
 * @property {string} xl.iconOnly - Icon-only extra large button classes
 *
 * @example
 * ```tsx
 * // Using size classes directly
 * const buttonClass = `${SIZE_CLASSES.md.default} ${VARIANT_CLASSES.primary}`;
 *
 * // In Button component (automatically handled)
 * <Button size="md" iconOnly={false}>Medium Button</Button>
 * <Button size="md" iconOnly={true} ariaLabel="Icon button" />
 * ```
 */
export const SIZE_CLASSES = {
  xs: { default: 'h-6 px-2 text-xs gap-1.5', iconOnly: 'h-6 w-6' },
  sm: { default: 'h-8 px-3 text-sm gap-1.5', iconOnly: 'h-8 w-8' },
  md: { default: 'h-10 px-4 gap-2', iconOnly: 'h-10 w-10' },
  lg: { default: 'h-12 px-6 text-lg gap-2', iconOnly: 'h-12 w-12' },
  xl: { default: 'h-14 px-8 text-xl gap-2.5', iconOnly: 'h-14 w-14' },
} as const;
