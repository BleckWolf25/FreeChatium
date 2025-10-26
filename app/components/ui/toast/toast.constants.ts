/**
 * @file toast.constants.ts
 *
 * @version 1.0.0
 * @author FreeChatium
 * @contributors
 * @license MIT
 *
 * @description
 * Constants for Toast component including variants, positions, and animations.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import type {
  ToastVariant,
  ToastPosition,
  ToastProgressVariant,
  ToastEntranceAnimation,
  ToastPriority,
} from './toast.types';

// ---------- CONSTANTS
/**
 * CSS class mappings for toast variant border colors
 * @constant {Object} VARIANT_CLASSES
 * @property {string} default - Default variant border color
 * @property {string} success - Success variant border color
 * @property {string} error - Error variant border color
 * @property {string} warning - Warning variant border color
 * @property {string} info - Info variant border color
 *
 * @example
 * ```tsx
 * // Applying variant border classes
 * <div className={clsx('border', VARIANT_CLASSES[variant])}>
 *   Toast content
 * </div>
 * ```
 */
export const VARIANT_CLASSES: Record<ToastVariant, string> = {
  default: 'border-border/50',
  success: 'border-success/50',
  error: 'border-danger/50',
  warning: 'border-warning/50',
  info: 'border-info/50',
};

/**
 * CSS class mappings for toast variant icon colors
 * @constant {Object} VARIANT_ICON_CLASSES
 * @property {string} default - Default variant icon color
 * @property {string} success - Success variant icon color
 * @property {string} error - Error variant icon color
 * @property {string} warning - Warning variant icon color
 * @property {string} info - Info variant icon color
 *
 * @example
 * ```tsx
 * // Applying variant icon colors
 * <Icon className={VARIANT_ICON_CLASSES[variant]} />
 * ```
 */
export const VARIANT_ICON_CLASSES: Record<ToastVariant, string> = {
  default: 'text-foreground',
  success: 'text-success',
  error: 'text-danger',
  warning: 'text-warning',
  info: 'text-info',
};

/**
 * CSS class mappings for toast progress bar colors
 * @constant {Object} VARIANT_PROGRESS_CLASSES
 * @property {string} default - Default variant progress color
 * @property {string} success - Success variant progress color
 * @property {string} error - Error variant progress color
 * @property {string} warning - Warning variant progress color
 * @property {string} info - Info variant progress color
 *
 * @example
 * ```tsx
 * // Progress bar with variant color
 * <div className={clsx('h-1', VARIANT_PROGRESS_CLASSES[variant])} />
 * ```
 */
export const VARIANT_PROGRESS_CLASSES: Record<ToastVariant, string> = {
  default: 'bg-foreground',
  success: 'bg-success',
  error: 'bg-danger',
  warning: 'bg-warning',
  info: 'bg-info',
};

/**
 * CSS class mappings for progress bar visual variants
 * @constant {Object} PROGRESS_VARIANT_CLASSES
 * @property {string} solid - Solid color progress bar
 * @property {string} gradient - Gradient color progress bar
 * @property {string} striped - Striped pattern progress bar
 *
 * @example
 * ```tsx
 * // Applying progress bar styles
 * <div className={clsx(
 *   'h-1',
 *   VARIANT_PROGRESS_CLASSES[variant],
 *   PROGRESS_VARIANT_CLASSES[progressVariant]
 * )} />
 * ```
 */
export const PROGRESS_VARIANT_CLASSES: Record<ToastProgressVariant, string> = {
  solid: '',
  gradient: 'bg-gradient-to-r',
  striped:
    'bg-[length:1rem_1rem] bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)]',
};

/**
 * CSS class mappings for toast container positions
 * @constant {Object} POSITION_CLASSES
 * @property {string} top-left - Top left position classes
 * @property {string} top-center - Top center position classes
 * @property {string} top-right - Top right position classes
 * @property {string} bottom-left - Bottom left position classes
 * @property {string} bottom-center - Bottom center position classes
 * @property {string} bottom-right - Bottom right position classes
 *
 * @example
 * ```tsx
 * // Applying position classes
 * <div className={clsx('fixed z-50 flex flex-col', POSITION_CLASSES[position])}>
 *   Toast container
 * </div>
 * ```
 */
export const POSITION_CLASSES: Record<ToastPosition, string> = {
  'top-left': 'top-4 left-4 items-start',
  'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center',
  'top-right': 'top-4 right-4 items-end',
  'bottom-left': 'bottom-4 left-4 items-start',
  'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center',
  'bottom-right': 'bottom-4 right-4 items-end',
};

/**
 * Icon names for each toast variant (for dynamic icon rendering)
 * @constant {Object} VARIANT_ICONS
 * @property {string} default - Default variant icon name
 * @property {string} success - Success variant icon name
 * @property {string} error - Error variant icon name
 * @property {string} warning - Warning variant icon name
 * @property {string} info - Info variant icon name
 *
 * @example
 * ```tsx
 * // Dynamic icon rendering
 * const IconComponent = ICON_COMPONENTS[VARIANT_ICONS[variant]];
 * return <IconComponent className={VARIANT_ICON_CLASSES[variant]} />;
 * ```
 */
export const VARIANT_ICONS: Record<ToastVariant, string> = {
  default: 'Info',
  success: 'CheckCircle2',
  error: 'XCircle',
  warning: 'AlertTriangle',
  info: 'Info',
};

/**
 * Default auto-dismiss duration in milliseconds
 * @constant {number} DEFAULT_DURATION
 */
export const DEFAULT_DURATION = 5000;

/**
 * Default toast position
 * @constant {ToastPosition} DEFAULT_POSITION
 */
export const DEFAULT_POSITION: ToastPosition = 'top-right';

/**
 * Default maximum number of toasts to display
 * @constant {number} DEFAULT_MAX_TOASTS
 */
export const DEFAULT_MAX_TOASTS = 5;

/**
 * Default gap between toasts in pixels
 * @constant {number} DEFAULT_GAP
 */
export const DEFAULT_GAP = 12;

/**
 * Swipe distance threshold for dismiss gesture in pixels
 * @constant {number} SWIPE_DISMISS_THRESHOLD
 */
export const SWIPE_DISMISS_THRESHOLD = 100;

/**
 * Default entrance animation type
 * @constant {ToastEntranceAnimation} DEFAULT_ENTRANCE_ANIMATION
 */
export const DEFAULT_ENTRANCE_ANIMATION: ToastEntranceAnimation = 'slide';

/**
 * Default toast priority level
 * @constant {ToastPriority} DEFAULT_PRIORITY
 */
export const DEFAULT_PRIORITY: ToastPriority = 'normal';

/**
 * Default maximum lines for expandable toasts
 * @constant {number} DEFAULT_MAX_LINES
 */
export const DEFAULT_MAX_LINES = 3;

/**
 * Priority numerical values for sorting (lower = higher priority)
 * @constant {Object} PRIORITY_VALUES
 * @property {number} high - High priority value (1)
 * @property {number} normal - Normal priority value (2)
 * @property {number} low - Low priority value (3)
 *
 * @example
 * ```tsx
 * // Sorting toasts by priority
 * const sortedToasts = toasts.sort((a, b) =>
 *   PRIORITY_VALUES[a.priority || 'normal'] - PRIORITY_VALUES[b.priority || 'normal']
 * );
 * ```
 */
export const PRIORITY_VALUES: Record<ToastPriority, number> = {
  high: 1,
  normal: 2,
  low: 3,
};

/**
 * Animation configurations for toast entrance effects
 * @constant {Object} ENTRANCE_ANIMATION_CONFIGS
 * @property {Object} slide - Slide in animation configuration
 * @property {Object} bounce - Bounce in animation configuration
 * @property {Object} fade - Fade in animation configuration
 * @property {Object} scale - Scale up animation configuration
 *
 * @example
 * ```tsx
 * // Using with react-spring
 * const springProps = useSpring(
 *   ENTRANCE_ANIMATION_CONFIGS[entranceAnimation].enter
 * );
 *
 * // With transition
 * const transitions = useTransition(toast, {
 *   ...ENTRANCE_ANIMATION_CONFIGS[entranceAnimation],
 *   config: { tension: 300, friction: 30 }
 * });
 * ```
 */
export const ENTRANCE_ANIMATION_CONFIGS = {
  slide: {
    from: { opacity: 0, x: 100 },
    enter: { opacity: 1, x: 0 },
  },
  bounce: {
    from: { opacity: 0, y: -50, scale: 0.8 },
    enter: { opacity: 1, y: 0, scale: 1 },
    config: { tension: 300, friction: 10 },
  },
  fade: {
    from: { opacity: 0 },
    enter: { opacity: 1 },
  },
  scale: {
    from: { opacity: 0, scale: 0.8 },
    enter: { opacity: 1, scale: 1 },
  },
};
