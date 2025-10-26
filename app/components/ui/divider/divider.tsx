/**
 * @file divider.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Divider UI element.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { memo, useMemo } from 'react';
import { useSpring, animated } from 'react-spring';
import { clsx } from 'clsx';
import type { DividerProps } from './divider.types';
import {
  THICKNESS_CLASSES,
  LINE_STYLE_CLASSES,
  SPACING_CLASSES,
  LABEL_SIZE_CLASSES,
  ALIGN_CLASSES,
  DECORATIVE_SHAPES,
  DECORATIVE_BASE,
  DECORATIVE_POSITION,
} from './divider.constants';

// ---------- COMPONENT
/**
 * A flexible and accessible divider component for visual separation between content sections
 *
 * @component
 * @description
 * Provides horizontal or vertical dividers with extensive customization options including:
 * - Multiple orientations and responsive behavior
 * - Label support with various alignments and sizes
 * - Decorative elements (dots, circles, squares)
 * - Customizable line styles and thickness
 * - Smooth fade-in animations
 * - Full accessibility support
 * - Responsive design that adapts to mobile screens
 *
 * @example
 * ```tsx
 * // Basic horizontal divider
 * <Divider />
 *
 * // Divider with centered label
 * <Divider label="Section Title" />
 *
 * // Vertical divider between elements
 * <div className="flex items-center">
 *   <span>Left Content</span>
 *   <Divider orientation="vertical" spacing="md" />
 *   <span>Right Content</span>
 * </div>
 *
 * // Styled divider with decorative elements
 * <Divider
 *   label="Featured"
 *   lineStyle="dashed"
 *   thickness="thick"
 *   decorative="dots"
 *   color="#3b82f6"
 *   animated
 *   labelSize="lg"
 * />
 *
 * // Responsive divider that becomes horizontal on mobile
 * <Divider
 *   orientation="vertical"
 *   responsive
 *   spacing="lg"
 *   ariaLabel="Separator between sections"
 * />
 *
 * // Left-aligned divider with custom styling
 * <Divider
 *   label="Categories"
 *   align="left"
 *   className="my-8"
 *   labelClassName="font-bold text-blue-600"
 * />
 *
 * // Decorative divider without label
 * <Divider
 *   decorative="circles"
 *   thickness="medium"
 *   lineStyle="dotted"
 *   animated
 * />
 * ```
 *
 * @param {DividerProps} props - Component properties
 * @param {DividerOrientation} [props.orientation='horizontal'] - Orientation of the divider
 * @param {React.ReactNode} [props.label] - Label content to display within the divider
 * @param {DividerAlign} [props.align='center'] - Alignment of the label
 * @param {string} [props.className] - Additional CSS classes
 * @param {'thin' | 'medium' | 'thick'} [props.thickness='thin'] - Thickness of the divider line
 * @param {DividerLineStyle} [props.lineStyle='solid'] - Line style of the divider
 * @param {DividerSpacing} [props.spacing='md'] - Spacing around the divider
 * @param {string} [props.color] - Custom border color (overrides theme)
 * @param {boolean} [props.animated=false] - Enable fade-in animation
 * @param {string} [props.labelClassName] - Custom className for label
 * @param {DividerLabelSize} [props.labelSize='sm'] - Label text size
 * @param {DividerDecorative} [props.decorative] - Decorative elements at line ends
 * @param {boolean} [props.responsive=false] - Auto-switch to vertical on mobile
 * @param {string} [props.ariaLabel] - ARIA label for screen readers
 *
 * @returns {JSX.Element} Divider element with proper accessibility attributes
 */
export const Divider = memo(function Divider({
  orientation = 'horizontal',
  label,
  align = 'center',
  className,
  thickness = 'thin',
  lineStyle = 'solid',
  spacing = 'md',
  color,
  animated: isAnimated = false,
  labelClassName,
  labelSize = 'sm',
  decorative,
  responsive = false,
  ariaLabel,
}: DividerProps) {
  /**
   * CSS class for divider thickness based on orientation
   * @type {string}
   */
  const thicknessClass = THICKNESS_CLASSES[orientation][thickness];

  /**
   * CSS class for divider line style
   * @type {string}
   */
  const lineStyleClass = LINE_STYLE_CLASSES[lineStyle];

  /**
   * CSS class for divider spacing based on orientation
   * @type {string}
   */
  const spacingClass = SPACING_CLASSES[orientation][spacing];

  /**
   * CSS class for label text size
   * @type {string}
   */
  const labelSizeClass = LABEL_SIZE_CLASSES[labelSize];

  /**
   * CSS classes for decorative divider elements
   * @type {string}
   */
  const decorativeClass = useMemo(() => {
    if (!decorative) return '';
    return `${DECORATIVE_BASE} ${DECORATIVE_POSITION[orientation]} ${DECORATIVE_SHAPES[decorative]}`;
  }, [decorative, orientation]);

  /**
   * Spring animation for fade-in effect
   * @type {import('react-spring').SpringValue}
   */
  const fadeIn = useSpring({
    opacity: isAnimated ? 1 : 1,
    from: { opacity: isAnimated ? 0 : 1 },
    config: { duration: 300 },
  });

  /**
   * CSS class for border color (uses theme if no custom color provided)
   * @type {string}
   */
  const borderColorClass = color ? '' : 'border-border';

  /**
   * Inline style for custom border color
   * @type {React.CSSProperties}
   */
  const borderColorStyle = color ? { borderColor: color } : {};

  /**
   * Effective orientation class accounting for responsive behavior
   * @type {string}
   */
  const effectiveOrientation = responsive
    ? 'max-md:border-t md:border-l'
    : orientation === 'vertical'
      ? 'border-l'
      : 'border-t';

  /**
   * CSS class for responsive behavior
   * @type {string}
   */
  const responsiveClass = responsive
    ? 'max-md:w-full max-md:h-auto md:w-auto md:h-full'
    : '';

  // ---------- RENDER
  // Render vertical divider (with or without responsive behavior)
  if (orientation === 'vertical' || responsive) {
    const Component = isAnimated ? animated.div : 'div';
    return (
      <Component
        role="separator"
        aria-orientation={responsive ? undefined : 'vertical'}
        aria-label={ariaLabel}
        style={
          isAnimated
            ? ({
                ...fadeIn,
                ...borderColorStyle,
              } as unknown as React.CSSProperties)
            : borderColorStyle
        }
        className={clsx(
          'inline-block',
          responsive ? responsiveClass : 'h-full',
          responsive ? effectiveOrientation : thicknessClass,
          !responsive && lineStyleClass,
          !responsive && spacingClass,
          decorativeClass,
          borderColorClass,
          className
        )}
      />
    );
  }

  // Render horizontal divider with label
  if (label) {
    const Component = isAnimated ? animated.div : 'div';
    return (
      <Component
        role="separator"
        aria-orientation="horizontal"
        aria-label={ariaLabel}
        style={
          isAnimated ? (fadeIn as unknown as React.CSSProperties) : undefined
        }
        className={clsx(
          'flex w-full items-center',
          ALIGN_CLASSES[align],
          spacingClass,
          className
        )}
      >
        {align !== 'left' && (
          <div
            className={clsx(
              'flex-1',
              thicknessClass,
              lineStyleClass,
              decorativeClass,
              borderColorClass
            )}
            style={borderColorStyle}
          />
        )}
        <span
          className={clsx(
            'text-muted-foreground px-3',
            labelSizeClass,
            labelClassName
          )}
        >
          {label}
        </span>
        {align !== 'right' && (
          <div
            className={clsx(
              'flex-1',
              thicknessClass,
              lineStyleClass,
              decorativeClass,
              borderColorClass
            )}
            style={borderColorStyle}
          />
        )}
      </Component>
    );
  }

  // Render decorative horizontal divider without label
  if (decorative) {
    const Component = isAnimated ? animated.div : 'div';
    return (
      <Component
        role="separator"
        aria-orientation="horizontal"
        aria-label={ariaLabel}
        style={
          isAnimated
            ? ({
                ...fadeIn,
                ...borderColorStyle,
              } as unknown as React.CSSProperties)
            : borderColorStyle
        }
        className={clsx(
          'w-full',
          thicknessClass,
          lineStyleClass,
          spacingClass,
          decorativeClass,
          borderColorClass,
          className
        )}
      />
    );
  }

  // Render basic horizontal divider (uses native hr element for semantics)
  const Component = isAnimated ? animated.hr : 'hr';
  return (
    <Component
      role="separator"
      aria-orientation="horizontal"
      aria-label={ariaLabel}
      style={
        isAnimated
          ? ({
              ...fadeIn,
              ...borderColorStyle,
            } as unknown as React.CSSProperties)
          : borderColorStyle
      }
      className={clsx(
        'w-full',
        thicknessClass,
        lineStyleClass,
        spacingClass,
        borderColorClass,
        className
      )}
    />
  );
});
