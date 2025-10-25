/**
 * @file skeleton-wrapper.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Skeleton wrapper component for smooth transitions.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { clsx } from 'clsx';
import type { SkeletonWrapperProps } from './skeleton.types';

// ---------- COMPONENT
/**
 * Wrapper component that smoothly transitions between skeleton loading state and actual content.
 * Provides fade-in animation when content loads to prevent jarring transitions.
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage with loading state
 * <SkeletonWrapper
 *   loading={isLoading}
 *   skeleton={<Skeleton preset="card" />}
 * >
 *   <ActualContent />
 * </SkeletonWrapper>
 *
 * // Without fade-in animation
 * <SkeletonWrapper
 *   loading={isLoading}
 *   skeleton={<Skeleton variant="text" count={3} />}
 *   fadeIn={false}
 * >
 *   <TextContent />
 * </SkeletonWrapper>
 * ```
 *
 * @param {boolean} loading - Whether to show skeleton (true) or content (false)
 * @param {React.ReactNode} children - Actual content to display when not loading
 * @param {React.ReactNode} skeleton - Skeleton element to display while loading
 * @param {boolean} [fadeIn=true] - Enable fade-in animation when content loads
 *
 * @returns {JSX.Element} Either skeleton loading state or animated content
 */
export function SkeletonWrapper({
  loading,
  children,
  skeleton,
  fadeIn = true,
}: SkeletonWrapperProps) {
  if (loading) return <>{skeleton}</>;

  // ---------- RENDER
  return (
    <div className={clsx(fadeIn && 'animate-in fade-in duration-300')}>
      {children}
    </div>
  );
}
