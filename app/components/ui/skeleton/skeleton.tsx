/**
 * @file skeleton.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Skeleton loading component.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { clsx } from 'clsx';
import type { SkeletonProps } from './skeleton.types';
import { SKELETON_PRESETS, SKELETON_RANDOM_WIDTHS } from './skeleton.constants';

// ---------- COMPONENT
/**
 * A flexible skeleton loading component that displays placeholder content while data is loading.
 * Supports multiple variants, animations, and preset configurations for common use cases.
 *
 * @component
 * @example
 * ```tsx
 * // Basic rectangular skeleton
 * <Skeleton width={200} height={100} />
 *
 * // Text skeleton with multiple lines
 * <Skeleton variant="text" count={4} randomize />
 *
 * // Using preset configurations
 * <Skeleton preset="avatar" />
 * <Skeleton preset="card" />
 *
 * // Wave animation with custom styling
 * <Skeleton
 *   variant="rounded"
 *   animation="wave"
 *   width="100%"
 *   height={120}
 *   className="my-4"
 * />
 * ```
 *
 * @param {SkeletonVariant} [variant='rectangular'] - Shape variant: 'rectangular', 'circular', 'rounded', 'text'
 * @param {SkeletonAnimation} [animation='pulse'] - Animation type: 'pulse', 'wave'
 * @param {string | number} [width] - Width of the skeleton (px or string)
 * @param {string | number} [height] - Height of the skeleton (px or string)
 * @param {number} [size] - Size for circular variants (overrides width/height)
 * @param {string} [className] - Additional CSS classes
 * @param {number} [count=1] - Number of skeleton elements to render
 * @param {number} [gap=8] - Gap between multiple skeleton elements (px)
 * @param {string} [aspectRatio] - CSS aspect ratio (e.g., '16/9')
 * @param {boolean} [randomize=false] - Randomize widths for text variants
 * @param {boolean} [border=false] - Add border to skeleton
 * @param {boolean} [shadow=false] - Add shadow to skeleton
 * @param {SkeletonPreset} [preset] - Use predefined configuration: 'avatar', 'card', 'text', 'avatar-text'
 *
 * @returns {JSX.Element} Skeleton element with appropriate ARIA attributes for loading states
 */
export function Skeleton({
  variant = 'rectangular',
  animation = 'pulse',
  width,
  height,
  size,
  className,
  count = 1,
  gap = 8,
  aspectRatio,
  randomize = false,
  border = false,
  shadow = false,
  preset,
}: SkeletonProps) {
  /**
   * Merge preset props with individual props (individual props take precedence)
   * @type {SkeletonProps}
   */
  const presetProps = preset ? SKELETON_PRESETS[preset] : {};
  const props = {
    variant,
    animation,
    width,
    height,
    size,
    count,
    gap,
    aspectRatio,
    randomize,
    border,
    shadow,
    ...presetProps,
  };

  /**
   * Calculate final dimensions, ensuring circular variants maintain equal dimensions
   * @type {Object}
   */
  const finalWidth =
    props.variant === 'circular' && props.size ? props.size : props.width;
  const finalHeight =
    props.variant === 'circular' && props.size ? props.size : props.height;

  /**
   * Base CSS classes for skeleton elements
   * @type {string}
   */
  const baseClasses = clsx(
    'bg-gray-200 dark:bg-gray-700',
    props.animation === 'pulse' && 'animate-pulse',
    props.animation === 'wave' &&
      'animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 bg-[length:200%_100%]',
    props.variant === 'text' && 'rounded h-4',
    props.variant === 'circular' && 'rounded-full',
    props.variant === 'rectangular' && 'rounded-none',
    props.variant === 'rounded' && 'rounded-lg',
    props.border && 'border border-gray-300 dark:border-gray-600',
    props.shadow && 'shadow-sm',
    className
  );

  /**
   * Generate random width for text variants when randomize is enabled
   * @param {number} index - Index of the skeleton element
   * @returns {string} Random width value
   */
  const getRandomWidth = (index: number) => {
    if (!props.randomize || props.variant !== 'text') return finalWidth;
    return SKELETON_RANDOM_WIDTHS[index % SKELETON_RANDOM_WIDTHS.length];
  };

  /**
   * Generate style object for individual skeleton elements
   * @param {number} [index=0] - Index for random width calculation
   * @returns {React.CSSProperties} Style object for skeleton element
   */
  const getStyle = (index: number = 0): React.CSSProperties => ({
    width:
      props.randomize && props.variant === 'text'
        ? getRandomWidth(index)
        : typeof finalWidth === 'number'
          ? `${finalWidth}px`
          : finalWidth,
    height: typeof finalHeight === 'number' ? `${finalHeight}px` : finalHeight,
    aspectRatio: props.aspectRatio,
  });

  // ---------- RENDER
  // Render multiple skeleton elements when count > 1
  if (props.count > 1) {
    return (
      <div
        className="flex flex-col"
        style={{ gap: `${props.gap}px` }}
        role="status"
        aria-busy="true"
        aria-label="Loading content"
      >
        {Array.from({ length: props.count }).map((_, i) => (
          <div
            key={i}
            className={baseClasses}
            style={getStyle(i)}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  }

  // Render single skeleton element
  return (
    <div
      className={baseClasses}
      style={getStyle()}
      role="status"
      aria-busy="true"
      aria-label="Loading content"
      aria-hidden="true"
    />
  );
}
