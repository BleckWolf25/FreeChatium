/**
 * @file skeleton.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Skeleton component types.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- TYPES
/**
 * Shape variants for the Skeleton component
 * @typedef {'text' | 'circular' | 'rectangular' | 'rounded'} SkeletonVariant
 *
 * @property {string} text - Text line simulation with rounded ends
 * @property {string} circular - Circular shape for avatars and icons
 * @property {string} rectangular - Sharp rectangular shape
 * @property {string} rounded - Rectangle with rounded corners for cards
 */
export type SkeletonVariant = 'text' | 'circular' | 'rectangular' | 'rounded';

/**
 * Animation types for the Skeleton component
 * @typedef {'pulse' | 'wave' | 'none'} SkeletonAnimation
 *
 * @property {string} pulse - Pulsating opacity animation (default)
 * @property {string} wave - Shimmering gradient animation
 * @property {string} none - No animation, static appearance
 */
export type SkeletonAnimation = 'pulse' | 'wave' | 'none';

/**
 * Predefined skeleton configurations for common UI patterns
 * @typedef {'avatar' | 'card' | 'text' | 'avatar-text'} SkeletonPreset
 *
 * @property {string} avatar - Circular avatar placeholder
 * @property {string} card - Card container placeholder
 * @property {string} text - Multiple text line placeholders
 * @property {string} avatar-text - Combined avatar and text placeholders
 */
export type SkeletonPreset = 'avatar' | 'card' | 'text' | 'avatar-text';

// ---------- INTERFACES
/**
 * Properties for the Skeleton component
 * @interface SkeletonProps
 *
 * @property {SkeletonVariant} [variant='rectangular'] - Shape variant of the skeleton
 * @property {SkeletonAnimation} [animation='pulse'] - Animation type
 * @property {string | number} [width] - Width in pixels or CSS string
 * @property {string | number} [height] - Height in pixels or CSS string
 * @property {number} [size] - Unified size for circular variants (overrides width/height)
 * @property {string} [className] - Additional CSS classes
 * @property {number} [count=1] - Number of skeleton elements to render
 * @property {number} [gap=8] - Gap between multiple elements in pixels
 * @property {string} [aspectRatio] - CSS aspect ratio (e.g., '16/9', '1/1')
 * @property {boolean} [randomize=false] - Randomize widths for text variants
 * @property {boolean} [border=false] - Add border styling
 * @property {boolean} [shadow=false] - Add shadow styling
 * @property {SkeletonPreset} [preset] - Use predefined configuration
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Skeleton width={200} height={100} />
 *
 * // Multiple text lines with randomization
 * <Skeleton variant="text" count={4} randomize />
 *
 * // Circular avatar
 * <Skeleton variant="circular" size={40} />
 *
 * // Using preset
 * <Skeleton preset="card" />
 * ```
 */
export interface SkeletonProps {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  width?: string | number;
  height?: string | number;
  size?: number;
  className?: string;
  count?: number;
  gap?: number;
  aspectRatio?: string;
  randomize?: boolean;
  border?: boolean;
  shadow?: boolean;
  preset?: SkeletonPreset;
}

/**
 * Properties for the SkeletonWrapper component
 * @interface SkeletonWrapperProps
 *
 * @property {boolean} loading - Controls whether to show skeleton or content
 * @property {React.ReactNode} children - Actual content to display when not loading
 * @property {React.ReactNode} skeleton - Skeleton element to show while loading
 * @property {boolean} [fadeIn=true] - Enable fade-in animation when content loads
 *
 * @example
 * ```tsx
 * <SkeletonWrapper
 *   loading={isLoading}
 *   skeleton={<Skeleton preset="card" />}
 *   fadeIn={true}
 * >
 *   <ActualContent />
 * </SkeletonWrapper>
 * ```
 */
export interface SkeletonWrapperProps {
  loading: boolean;
  children: React.ReactNode;
  skeleton: React.ReactNode;
  fadeIn?: boolean;
}
