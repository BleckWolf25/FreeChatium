/**
 * @file theme-toggle.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * ThemeToggle component constants.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import type {
  AnimationSpeed,
  IconSize,
  ButtonVariant,
  Position,
} from './theme-toggle.types';

// ---------- CONSTANTS
/**
 * Spring animation configurations for different speed presets
 * @constant {Object} ANIMATION_CONFIGS
 * @property {Object} slow - Slow animation: tension 120, friction 14
 * @property {Object} normal - Normal animation: tension 280, friction 20 (default)
 * @property {Object} fast - Fast animation: tension 400, friction 26
 *
 * @example
 * ```tsx
 * // Using in react-spring hook
 * const springProps = useSpring({
 *   transform: isActive ? 'scale(1.1)' : 'scale(1)',
 *   config: ANIMATION_CONFIGS.fast
 * });
 * ```
 */
export const ANIMATION_CONFIGS = {
  slow: { tension: 120, friction: 14 },
  normal: { tension: 280, friction: 20 },
  fast: { tension: 400, friction: 26 },
} as const satisfies Record<
  AnimationSpeed,
  { tension: number; friction: number }
>;

/**
 * Human-readable labels for theme options
 * @constant {Object} THEME_LABELS
 * @property {string} light - Light theme label
 * @property {string} dark - Dark theme label
 * @property {string} system - System preference theme label
 *
 * @example
 * ```tsx
 * // Displaying current theme label
 * <span>Current theme: {THEME_LABELS[currentTheme]}</span>
 *
 * // Using in accessibility labels
 * <button aria-label={`Switch to ${THEME_LABELS[nextTheme]} theme`}>
 *   {icon}
 * </button>
 * ```
 */
export const THEME_LABELS = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
} as const;

/**
 * Ordered array of themes for cycling through theme options
 * @constant {readonly string[]} THEME_CYCLE
 *
 * @example
 * ```tsx
 * // Cycling to next theme
 * const currentIndex = THEME_CYCLE.indexOf(currentTheme);
 * const nextIndex = (currentIndex + 1) % THEME_CYCLE.length;
 * setCurrentTheme(THEME_CYCLE[nextIndex]);
 *
 * // Getting next theme label
 * const nextTheme = THEME_CYCLE[(currentIndex + 1) % THEME_CYCLE.length];
 * const nextThemeLabel = THEME_LABELS[nextTheme];
 * ```
 */
export const THEME_CYCLE = ['light', 'dark', 'system'] as const;

/**
 * CSS class mappings for icon size variants
 * @constant {Object} ICON_SIZES
 * @property {string} sm - Small: 16px × 16px (h-4 w-4)
 * @property {string} md - Medium: 20px × 20px (h-5 w-5) - Default size
 * @property {string} lg - Large: 24px × 24px (h-6 w-6)
 *
 * @example
 * ```tsx
 * // Using in theme toggle button
 * <button className={ICON_SIZES.md}>
 *   <SunIcon />
 * </button>
 *
 * // Dynamic icon sizing
 * <div className={ICON_SIZES[size]}>
 *   {theme === 'light' ? <SunIcon /> : <MoonIcon />}
 * </div>
 * ```
 */
export const ICON_SIZES = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
} as const satisfies Record<IconSize, string>;

/**
 * CSS class mappings for button visual style variants
 * @constant {Object} VARIANT_STYLES
 * @property {string} filled - Filled button with background color
 * @property {string} outline - Outlined button with border
 * @property {string} ghost - Minimal button that appears on hover
 *
 * @example
 * ```tsx
 * // Applying variant styles
 * <button className={clsx(VARIANT_STYLES[variant], 'rounded-lg p-2')}>
 *   Toggle theme
 * </button>
 *
 * // With dark mode support
 * <button className={VARIANT_STYLES.outline}>
 *   <SunMoonIcon />
 * </button>
 * ```
 */
export const VARIANT_STYLES = {
  filled:
    'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700',
  outline:
    'border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800',
  ghost: 'hover:bg-gray-100 dark:hover:bg-gray-800',
} as const satisfies Record<ButtonVariant, string>;

/**
 * CSS class mappings for button position variants
 * @constant {Object} POSITION_STYLES
 * @property {string} left - Aligns content to the left
 * @property {string} center - Centers content horizontally
 * @property {string} right - Aligns content to the right
 *
 * @example
 * ```tsx
 * // Positioning theme toggle in different locations
 * <div className={clsx('flex', POSITION_STYLES.right)}>
 *   <ThemeToggle />
 * </div>
 *
 * // In header layout
 * <header className="flex items-center">
 *   <Logo />
 *   <div className={clsx('flex flex-1', POSITION_STYLES.right)}>
 *     <ThemeToggle />
 *   </div>
 * </header>
 * ```
 */
export const POSITION_STYLES = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
} as const satisfies Record<Position, string>;
