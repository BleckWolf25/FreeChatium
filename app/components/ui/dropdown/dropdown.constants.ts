/**
 * @file dropdown.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Dropdown component constants for sizes and alignment.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- CONSTANTS
/**
 * CSS class mappings for dropdown trigger and menu item sizes
 * @constant {Object} SIZE_CLASSES
 * @property {string} sm - Small: 14px text, 4px vertical padding, 8px horizontal padding
 * @property {string} md - Medium: 16px text, 8px vertical padding, 12px horizontal padding (default)
 * @property {string} lg - Large: 18px text, 12px vertical padding, 16px horizontal padding
 *
 * @example
 * ```tsx
 * // Applying size classes
 * <button className={clsx(SIZE_CLASSES.md, 'bg-blue-500 text-white')}>
 *   Dropdown Trigger
 * </button>
 *
 * // Dynamic sizing
 * <div className={SIZE_CLASSES[size]}>
 *   Dropdown content
 * </div>
 * ```
 */
export const SIZE_CLASSES = {
  sm: 'text-sm py-1 px-2',
  md: 'text-base py-2 px-3',
  lg: 'text-lg py-3 px-4',
} as const;

/**
 * CSS class mappings for dropdown menu horizontal alignment
 * @constant {Object} ALIGN_CLASSES
 * @property {string} left - Aligns menu to the left edge of the trigger
 * @property {string} right - Aligns menu to the right edge of the trigger
 * @property {string} center - Centers menu relative to the trigger
 *
 * @example
 * ```tsx
 * // Menu aligned to the right
 * <div className={clsx('absolute', ALIGN_CLASSES.right)}>
 *   Dropdown menu content
 * </div>
 *
 * // Responsive alignment
 * <div className={clsx('absolute', ALIGN_CLASSES[align])}>
 *   Menu items
 * </div>
 * ```
 */
export const ALIGN_CLASSES = {
  left: 'left-0',
  right: 'right-0',
  center: 'left-1/2 -translate-x-1/2',
} as const;

/**
 * CSS class mappings for dropdown menu vertical placement
 * @constant {Object} PLACEMENT_CLASSES
 * @property {string} top - Places menu above the trigger with 8px margin
 * @property {string} bottom - Places menu below the trigger with 8px margin (default)
 * @property {string} auto - No predefined placement, for custom positioning
 *
 * @example
 * ```tsx
 * // Menu above trigger
 * <div className={clsx('absolute', PLACEMENT_CLASSES.top)}>
 *   Dropup menu
 * </div>
 *
 * // Menu below trigger
 * <div className={clsx('absolute', PLACEMENT_CLASSES.bottom)}>
 *   Dropdown menu
 * </div>
 * ```
 */
export const PLACEMENT_CLASSES = {
  top: 'bottom-full mb-2',
  bottom: 'top-full mt-2',
  auto: '',
} as const;

/**
 * Animation configurations for dropdown menu transitions
 * @constant {Object} ANIMATION_CONFIGS
 * @property {Object} fade - Fade in/out animation
 * @property {Object} fade.from - Starting state: invisible
 * @property {Object} fade.to - Ending state: fully visible
 * @property {Object} scale - Scale and fade animation
 * @property {Object} scale.from - Starting state: invisible and scaled down
 * @property {Object} scale.to - Ending state: visible and normal scale
 * @property {Object} slide - Slide down and fade animation
 * @property {Object} slide.from - Starting state: invisible and slid up
 * @property {Object} slide.to - Ending state: visible and normal position
 *
 * @example
 * ```tsx
 * // Using with react-spring
 * const springProps = useSpring({
 *   ...ANIMATION_CONFIGS.fade,
 *   config: { tension: 300, friction: 30 }
 * });
 *
 * // Conditional animation
 * const animation = isOpen ? ANIMATION_CONFIGS.fade.to : ANIMATION_CONFIGS.fade.from;
 * ```
 */
export const ANIMATION_CONFIGS = {
  fade: {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  scale: {
    from: { opacity: 0, transform: 'scale(0.95)' },
    to: { opacity: 1, transform: 'scale(1)' },
  },
  slide: {
    from: { opacity: 0, transform: 'translateY(-8px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  },
} as const;

/**
 * Item height mappings in pixels for virtual scrolling calculations
 * @constant {Object} ITEM_HEIGHTS
 * @property {number} sm - Small items: 32px height
 * @property {number} md - Medium items: 40px height (default)
 * @property {number} lg - Large items: 48px height
 *
 * @example
 * ```tsx
 * // Virtual scroll calculations
 * const visibleCount = Math.ceil(containerHeight / ITEM_HEIGHTS[size]);
 * const startIndex = Math.floor(scrollTop / ITEM_HEIGHTS[size]);
 *
 * // Estimating total height
 * const totalHeight = items.length * ITEM_HEIGHTS[size];
 * ```
 */
export const ITEM_HEIGHTS = {
  sm: 32,
  md: 40,
  lg: 48,
} as const;

/**
 * Search debounce delay in milliseconds for dropdown filtering
 * @constant {number} SEARCH_DEBOUNCE_MS
 *
 * @description
 * Delay before processing search input to improve performance and reduce
 * unnecessary re-renders during rapid typing.
 *
 * @example
 * ```tsx
 * // Using with useEffect and setTimeout
 * useEffect(() => {
 *   const timer = setTimeout(() => {
 *     handleSearch(searchTerm);
 *   }, SEARCH_DEBOUNCE_MS);
 *
 *   return () => clearTimeout(timer);
 * }, [searchTerm]);
 *
 * // With useDebounce hook
 * const debouncedSearchTerm = useDebounce(searchTerm, SEARCH_DEBOUNCE_MS);
 * ```
 */
export const SEARCH_DEBOUNCE_MS = 300;
