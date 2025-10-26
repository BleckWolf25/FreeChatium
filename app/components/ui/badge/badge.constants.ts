/**
 * @file badge.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Badge component constants for variants and sizes.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- CONSTANTS
/**
 * CSS class mappings for badge visual variants
 * @constant {Object} VARIANT_CLASSES
 * @property {string} default - Neutral badge with gray background
 * @property {string} primary - Primary brand color badge
 * @property {string} secondary - Secondary brand color badge
 * @property {string} success - Success state with green theme
 * @property {string} warning - Warning state with yellow theme
 * @property {string} danger - Error/danger state with red theme
 * @property {string} info - Informational state with blue theme
 * @property {string} outline - Outlined badge with border and transparent background
 *
 * @example
 * ```tsx
 * // Applying variant classes
 * <span className={clsx('rounded-full', VARIANT_CLASSES.primary)}>
 *   New Feature
 * </span>
 *
 * // Dynamic variant selection
 * <span className={clsx('badge', VARIANT_CLASSES[variant])}>
 *   {status}
 * </span>
 *
 * // Success badge
 * <span className={clsx('rounded px-2 py-1', VARIANT_CLASSES.success)}>
 *   Completed
 * </span>
 * ```
 */
export const VARIANT_CLASSES = {
  default: 'bg-muted text-muted-foreground',
  primary: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  success: 'bg-success text-success-foreground',
  warning: 'bg-warning text-warning-foreground',
  danger: 'bg-danger text-danger-foreground',
  info: 'bg-info text-info-foreground',
  outline: 'border-2 border-border bg-transparent text-foreground',
} as const;

/**
 * CSS class mappings for badge text and padding sizes
 * @constant {Object} SIZE_CLASSES
 * @property {string} sm - Small: 8px horizontal, 2px vertical, 12px text
 * @property {string} md - Medium: 10px horizontal, 4px vertical, 14px text (default)
 * @property {string} lg - Large: 12px horizontal, 6px vertical, 16px text
 *
 * @example
 * ```tsx
 * // Small badge
 * <span className={clsx('rounded-full', SIZE_CLASSES.sm, VARIANT_CLASSES.primary)}>
 *   SM
 * </span>
 *
 * // Dynamic sizing
 * <span className={clsx('badge', SIZE_CLASSES[size])}>
 *   Label
 * </span>
 *
 * // Large badge with custom styling
 * <span className={clsx(SIZE_CLASSES.lg, 'font-semibold', VARIANT_CLASSES.success)}>
 *   Success
 * </span>
 * ```
 */
export const SIZE_CLASSES = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
} as const;

/**
 * CSS class mappings for dot indicator sizes
 * @constant {Object} DOT_CLASSES
 * @property {string} sm - Small dot: 6px × 6px
 * @property {string} md - Medium dot: 8px × 8px (default)
 * @property {string} lg - Large dot: 10px × 10px
 *
 * @example
 * ```tsx
 * // Status indicator dot
 * <span className={clsx('rounded-full', DOT_CLASSES.md, 'bg-green-500')} />
 *
 * // Dot with badge
 * <div className="flex items-center gap-2">
 *   <span className={clsx('rounded-full', DOT_CLASSES.sm, 'bg-red-500')} />
 *   <span>Attention Required</span>
 * </div>
 *
 * // Dynamic dot size
 * <span className={clsx('rounded-full bg-blue-500', DOT_CLASSES[size])} />
 * ```
 */
export const DOT_CLASSES = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2 h-2',
  lg: 'w-2.5 h-2.5',
} as const;

/**
 * CSS class mappings for icon sizes within badges
 * @constant {Object} ICON_CLASSES
 * @property {string} sm - Small icon: 12px × 12px
 * @property {string} md - Medium icon: 14px × 14px (default)
 * @property {string} lg - Large icon: 16px × 16px
 *
 * @example
 * ```tsx
 * // Badge with icon
 * <span className={clsx('badge', VARIANT_CLASSES.info)}>
 *   <CheckIcon className={ICON_CLASSES.md} />
 *   Verified
 * </span>
 *
 * // Icon-only badge
 * <span className={clsx('rounded-full p-1', VARIANT_CLASSES.warning)}>
 *   <AlertIcon className={ICON_CLASSES.sm} />
 * </span>
 *
 * // Dynamic icon sizing
 * <span className={clsx('badge', SIZE_CLASSES[size])}>
 *   <Icon className={ICON_CLASSES[size]} />
 *   Label
 * </span>
 * ```
 */
export const ICON_CLASSES = {
  sm: 'w-3 h-3',
  md: 'w-3.5 h-3.5',
  lg: 'w-4 h-4',
} as const;

/**
 * CSS class mappings for close/dismiss button sizes in dismissible badges
 * @constant {Object} CLOSE_BUTTON_CLASSES
 * @property {string} sm - Small close button: 12px × 12px
 * @property {string} md - Medium close button: 14px × 14px (default)
 * @property {string} lg - Large close button: 16px × 16px
 *
 * @example
 * ```tsx
 * // Dismissible badge
 * <div className={clsx('badge', VARIANT_CLASSES.default)}>
 *   <span>Dismiss me</span>
 *   <button className={CLOSE_BUTTON_CLASSES.md}>
 *     <XIcon />
 *   </button>
 * </div>
 *
 * // Close button with hover effects
 * <button className={clsx(
 *   'hover:bg-gray-200 rounded transition-colors',
 *   CLOSE_BUTTON_CLASSES[size]
 * )}>
 *   <XIcon />
 * </button>
 * ```
 */
export const CLOSE_BUTTON_CLASSES = {
  sm: 'w-3 h-3',
  md: 'w-3.5 h-3.5',
  lg: 'w-4 h-4',
} as const;
