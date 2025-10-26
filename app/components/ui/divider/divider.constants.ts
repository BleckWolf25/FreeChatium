/**
 * @file divider.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Constants for Divider component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- CONSTANTS
/**
 * CSS class mappings for divider thickness variants by orientation
 * @constant {Object} THICKNESS_CLASSES
 * @property {Object} horizontal - Horizontal divider thickness classes
 * @property {string} horizontal.thin - Thin horizontal line (1px)
 * @property {string} horizontal.medium - Medium horizontal line (2px) (default)
 * @property {string} horizontal.thick - Thick horizontal line (4px)
 * @property {Object} vertical - Vertical divider thickness classes
 * @property {string} vertical.thin - Thin vertical line (1px)
 * @property {string} vertical.medium - Medium vertical line (2px) (default)
 * @property {string} vertical.thick - Thick vertical line (4px)
 *
 * @example
 * ```tsx
 * // Dynamic thickness based on orientation
 * const thicknessClass = THICKNESS_CLASSES[orientation][thickness];
 *
 * // Horizontal thick divider
 * <div className={THICKNESS_CLASSES.horizontal.thick} />
 *
 * // Vertical thin divider
 * <div className={THICKNESS_CLASSES.vertical.thin} />
 * ```
 */
export const THICKNESS_CLASSES = {
  horizontal: {
    thin: 'border-t',
    medium: 'border-t-2',
    thick: 'border-t-4',
  },
  vertical: {
    thin: 'border-l',
    medium: 'border-l-2',
    thick: 'border-l-4',
  },
} as const;

/**
 * CSS class mappings for divider line styles
 * @constant {Object} LINE_STYLE_CLASSES
 * @property {string} solid - Solid line style (default)
 * @property {string} dashed - Dashed line style
 * @property {string} dotted - Dotted line style
 *
 * @example
 * ```tsx
 * // Applying line style
 * <div className={LINE_STYLE_CLASSES.dashed} />
 *
 * // Dynamic line style
 * const lineStyleClass = LINE_STYLE_CLASSES[lineStyle];
 * ```
 */
export const LINE_STYLE_CLASSES = {
  solid: 'border-solid',
  dashed: 'border-dashed',
  dotted: 'border-dotted',
} as const;

/**
 * CSS class mappings for divider spacing by orientation
 * @constant {Object} SPACING_CLASSES
 * @property {Object} horizontal - Horizontal divider spacing classes
 * @property {string} horizontal.none - No vertical margin
 * @property {string} horizontal.sm - Small vertical margin (8px)
 * @property {string} horizontal.md - Medium vertical margin (16px) (default)
 * @property {string} horizontal.lg - Large vertical margin (24px)
 * @property {Object} vertical - Vertical divider spacing classes
 * @property {string} vertical.none - No horizontal margin
 * @property {string} vertical.sm - Small horizontal margin (8px)
 * @property {string} vertical.md - Medium horizontal margin (16px) (default)
 * @property {string} vertical.lg - Large horizontal margin (24px)
 *
 * @example
 * ```tsx
 * // Dynamic spacing based on orientation
 * const spacingClass = SPACING_CLASSES[orientation][spacing];
 *
 * // Horizontal divider with large spacing
 * <div className={SPACING_CLASSES.horizontal.lg} />
 *
 * // Vertical divider with no spacing
 * <div className={SPACING_CLASSES.vertical.none} />
 * ```
 */
export const SPACING_CLASSES = {
  horizontal: {
    none: '',
    sm: 'my-2',
    md: 'my-4',
    lg: 'my-6',
  },
  vertical: {
    none: '',
    sm: 'mx-2',
    md: 'mx-4',
    lg: 'mx-6',
  },
} as const;

/**
 * CSS class mappings for label text sizes
 * @constant {Object} LABEL_SIZE_CLASSES
 * @property {string} xs - Extra small text (12px)
 * @property {string} sm - Small text (14px)
 * @property {string} md - Medium text (16px) (default)
 * @property {string} lg - Large text (18px)
 *
 * @example
 * ```tsx
 * // Applying label size
 * <span className={LABEL_SIZE_CLASSES.lg}>Large Label</span>
 *
 * // Dynamic label sizing
 * const labelSizeClass = LABEL_SIZE_CLASSES[labelSize];
 * ```
 */
export const LABEL_SIZE_CLASSES = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
} as const;

/**
 * CSS class mappings for label alignment within divider
 * @constant {Object} ALIGN_CLASSES
 * @property {string} left - Aligns content to the left
 * @property {string} center - Centers content (default)
 * @property {string} right - Aligns content to the right
 *
 * @example
 * ```tsx
 * // Left-aligned label container
 * <div className={ALIGN_CLASSES.left}>
 *   Label Text
 * </div>
 *
 * // Dynamic alignment
 * const alignClass = ALIGN_CLASSES[align];
 * ```
 */
export const ALIGN_CLASSES = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
} as const;

/**
 * CSS class mappings for decorative shape styles
 * @constant {Object} DECORATIVE_SHAPES
 * @property {string} dots - Small circular dots (4px diameter)
 * @property {string} circles - Larger bordered circles (8px diameter with border)
 * @property {string} squares - Square elements (8px × 8px)
 *
 * @example
 * ```tsx
 * // Applying decorative dots
 * <div className={DECORATIVE_SHAPES.dots} />
 *
 * // Dynamic decorative elements
 * const decorativeClass = DECORATIVE_SHAPES[decorative];
 *
 * // Combined with base and position classes
 * const decorativeClasses = clsx(
 *   DECORATIVE_BASE,
 *   DECORATIVE_POSITION[orientation],
 *   DECORATIVE_SHAPES[decorative]
 * );
 * ```
 */
export const DECORATIVE_SHAPES = {
  dots: "before:w-1 before:h-1 after:w-1 after:h-1 before:rounded-full after:rounded-full before:content-[''] after:content-['']",
  circles:
    "before:w-2 before:h-2 after:w-2 after:h-2 before:rounded-full after:rounded-full before:border after:border before:content-[''] after:content-['']",
  squares:
    "before:w-2 before:h-2 after:w-2 after:h-2 before:content-[''] after:content-['']",
} as const;

/**
 * Base CSS classes for decorative divider elements
 * @constant {string} DECORATIVE_BASE
 *
 * @description
 * Provides the foundational classes for decorative dividers including
 * positioning context and background color for pseudo-elements.
 *
 * @example
 * ```tsx
 * // Using decorative base with other classes
 * <div className={clsx(DECORATIVE_BASE, DECORATIVE_POSITION.horizontal, DECORATIVE_SHAPES.dots)} />
 * ```
 */
export const DECORATIVE_BASE =
  'relative before:absolute after:absolute before:bg-border after:bg-border';

/**
 * CSS class mappings for decorative element positioning by orientation
 * @constant {Object} DECORATIVE_POSITION
 * @property {string} horizontal - Positions decorative elements for horizontal dividers
 * @property {string} vertical - Positions decorative elements for vertical dividers
 *
 * @example
 * ```tsx
 * // Horizontal decorative positioning
 * <div className={DECORATIVE_POSITION.horizontal} />
 *
 * // Vertical decorative positioning
 * <div className={DECORATIVE_POSITION.vertical} />
 *
 * // Dynamic positioning
 * const positionClass = DECORATIVE_POSITION[orientation];
 * ```
 */
export const DECORATIVE_POSITION = {
  horizontal:
    'before:left-0 after:right-0 before:top-1/2 after:top-1/2 before:-translate-y-1/2 after:-translate-y-1/2',
  vertical:
    'before:top-0 after:bottom-0 before:left-1/2 after:left-1/2 before:-translate-x-1/2 after:-translate-x-1/2',
} as const;
