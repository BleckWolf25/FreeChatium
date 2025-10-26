/**
 * @file divider.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * TypeScript types for Divider component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- TYPES
/**
 * Orientation of the divider line
 * @typedef {'horizontal' | 'vertical'} DividerOrientation
 *
 * @property {string} horizontal - Horizontal divider (default)
 * @property {string} vertical - Vertical divider
 */
export type DividerOrientation = 'horizontal' | 'vertical';

/**
 * Alignment of label text within the divider
 * @typedef {'left' | 'center' | 'right'} DividerAlign
 *
 * @property {string} left - Aligns label to the left
 * @property {string} center - Centers label (default)
 * @property {string} right - Aligns label to the right
 */
export type DividerAlign = 'left' | 'center' | 'right';

/**
 * Line style of the divider
 * @typedef {'solid' | 'dashed' | 'dotted'} DividerLineStyle
 *
 * @property {string} solid - Solid line (default)
 * @property {string} dashed - Dashed line
 * @property {string} dotted - Dotted line
 */
export type DividerLineStyle = 'solid' | 'dashed' | 'dotted';

/**
 * Spacing around the divider
 * @typedef {'none' | 'sm' | 'md' | 'lg'} DividerSpacing
 *
 * @property {string} none - No spacing
 * @property {string} sm - Small spacing (8px)
 * @property {string} md - Medium spacing (16px) (default)
 * @property {string} lg - Large spacing (24px)
 */
export type DividerSpacing = 'none' | 'sm' | 'md' | 'lg';

/**
 * Label size variants
 * @typedef {'xs' | 'sm' | 'md' | 'lg'} DividerLabelSize
 *
 * @property {string} xs - Extra small text
 * @property {string} sm - Small text
 * @property {string} md - Medium text (default)
 * @property {string} lg - Large text
 */
export type DividerLabelSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * Decorative element types for line ends
 * @typedef {'dots' | 'circles' | 'squares'} DividerDecorative
 *
 * @property {string} dots - Small circular dots
 * @property {string} circles - Larger bordered circles
 * @property {string} squares - Square elements
 */
export type DividerDecorative = 'dots' | 'circles' | 'squares';

// ---------- INTERFACES
/**
 * Properties for the Divider component
 * @interface DividerProps
 *
 * @property {DividerOrientation} [orientation='horizontal'] - Orientation of the divider
 * @property {React.ReactNode} [label] - Label content to display within the divider
 * @property {DividerAlign} [align='center'] - Alignment of the label
 * @property {string} [className] - Additional CSS classes
 * @property {'thin' | 'medium' | 'thick'} [thickness='medium'] - Thickness of the divider line
 * @property {DividerLineStyle} [lineStyle='solid'] - Line style of the divider
 * @property {DividerSpacing} [spacing='md'] - Spacing around the divider
 * @property {string} [color] - Custom border color (overrides theme)
 * @property {boolean} [animated=false] - Enable fade-in animation
 * @property {string} [labelClassName] - Custom className for label
 * @property {DividerLabelSize} [labelSize='md'] - Label text size
 * @property {DividerDecorative} [decorative] - Decorative elements at line ends
 * @property {boolean} [responsive=true] - Auto-switch to vertical on mobile
 * @property {string} [ariaLabel] - ARIA label for screen readers
 *
 * @example
 * ```tsx
 * // Basic horizontal divider
 * <Divider />
 *
 * // Divider with label
 * <Divider label="Section Title" />
 *
 * // Vertical divider
 * <Divider orientation="vertical" />
 *
 * // Styled divider with decorative elements
 * <Divider
 *   label="Featured"
 *   lineStyle="dashed"
 *   thickness="thick"
 *   decorative="dots"
 *   color="blue-500"
 *   animated
 * />
 *
 * // Responsive divider that becomes vertical on mobile
 * <Divider responsive spacing="lg" />
 *
 * // Divider with custom alignment
 * <Divider label="Left Aligned" align="left" />
 * ```
 */
export interface DividerProps {
  orientation?: DividerOrientation;
  label?: React.ReactNode;
  align?: DividerAlign;
  className?: string;
  thickness?: 'thin' | 'medium' | 'thick';
  lineStyle?: DividerLineStyle;
  spacing?: DividerSpacing;
  color?: string;
  animated?: boolean;
  labelClassName?: string;
  labelSize?: DividerLabelSize;
  decorative?: DividerDecorative;
  responsive?: boolean;
  ariaLabel?: string;
}
