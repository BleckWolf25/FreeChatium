/**
 * @file skeleton.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Skeleton component constants.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import type { SkeletonPreset, SkeletonProps } from './skeleton.types';

// ---------- CONSTANTS
/**
 * Predefined configurations for common skeleton loading patterns
 * @constant {Object} SKELETON_PRESETS
 * @property {Object} avatar - Circular avatar placeholder: 40px circular variant
 * @property {Object} card - Card placeholder: full width, 200px height, rounded variant
 * @property {Object} text - Text placeholder: 3 text lines with randomized widths
 * @property {Object} avatar-text - Avatar with text: 2 text lines with randomized widths
 *
 * @example
 * ```tsx
 * // Using presets in Skeleton component
 * <Skeleton preset="avatar" />
 * <Skeleton preset="card" />
 * <Skeleton preset="text" />
 *
 * // Overriding preset values
 * <Skeleton preset="avatar" size={60} />
 * ```
 */
export const SKELETON_PRESETS: Record<
  SkeletonPreset,
  Partial<SkeletonProps>
> = {
  avatar: { variant: 'circular', size: 40 },
  card: { variant: 'rounded', height: 200, width: '100%' },
  text: { variant: 'text', count: 3, randomize: true },
  'avatar-text': { variant: 'text', count: 2, randomize: true },
};

/**
 * Array of width percentages used for randomizing text skeleton widths
 * @constant {string[]} SKELETON_RANDOM_WIDTHS
 *
 * @example
 * ```tsx
 * // When randomize={true}, text skeletons will cycle through these widths
 * <Skeleton variant="text" count={3} randomize />
 * // Results in skeletons with widths: 100%, 95%, 90%, 100%, 95%, etc.
 * ```
 */
export const SKELETON_RANDOM_WIDTHS = ['100%', '95%', '90%', '85%', '80%'];
