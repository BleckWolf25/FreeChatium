/**
 * @file toast-container.tsx
 *
 * @version 1.0.0
 * @author FreeChatium
 * @contributors
 * @license MIT
 *
 * @description
 * Container component for managing multiple toasts with positioning and animations.
 * Supports multiple positions, smooth transitions, and per-toast configuration.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { useState, useEffect, useMemo, memo } from 'react';
import { createPortal } from 'react-dom';
import { useTransition, animated } from '@react-spring/web';
import clsx from 'clsx';
import { Toast } from './toast';
import { useToastContext } from '@/app/hooks/use-toast-context';
import type { ToastContainerProps, ToastPosition } from './toast.types';
import {
  DEFAULT_POSITION,
  DEFAULT_MAX_TOASTS,
  DEFAULT_GAP,
  POSITION_CLASSES,
} from './toast.constants';

// ---------- COMPONENT
/**
 * A container component for rendering and managing multiple toast notifications with:
 * - Portal rendering to body for proper z-index stacking
 * - Multiple positioning support (top-left, top-right, bottom-left, bottom-right, etc.)
 * - Smooth enter/exit animations with react-spring
 * - Per-toast position overrides and global defaults
 * - Maximum toast limits with automatic overflow management
 * - Gap control between stacked toasts
 * - Future reordering capability with drag-and-drop support
 * - Accessibility support with proper ARIA attributes
 * - Performance optimizations with memoization and efficient re-renders
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage
 * <ToastContainer />
 *
 * // Custom positioning and limits
 * <ToastContainer
 *   position="top-right"
 *   maxToasts={5}
 *   gap={12}
 *   enableReorder={false}
 * />
 *
 * // Multiple positions supported simultaneously
 * // Some toasts can override position via toast context
 * const { addToast } = useToastContext();
 *
 * addToast({
 *   message: "Saved successfully!",
 *   type: "success",
 *   position: "top-center" // Overrides container position
 * });
 * ```
 *
 * @param {ToastPosition} [position='top-right'] - Default position for toasts
 * @param {number} [maxToasts=5] - Maximum number of toasts to display simultaneously
 * @param {number} [gap=8] - Gap in pixels between stacked toasts
 * @param {boolean} [enableReorder=false] - Enable drag-to-reorder functionality (future feature)
 *
 * @returns {JSX.Element | null} Portal-rendered toast container or null when no toasts exist
 */
export const ToastContainer = memo<ToastContainerProps>(
  function ToastContainer({
    position = DEFAULT_POSITION,
    maxToasts = DEFAULT_MAX_TOASTS,
    gap = DEFAULT_GAP,
    enableReorder = false,
  }) {
    /**
     * Toast context with management functions for adding, removing, and reordering toasts
     * @type {Object}
     * @property {ToastProps[]} toasts - Array of active toast objects
     * @property {function} removeToast - Function to remove toast by ID
     * @property {function} reorderToasts - Function to reorder toasts (future feature)
     */
    const { toasts, removeToast, reorderToasts } = useToastContext();

    /**
     * State for client-side mounting detection (required for portal rendering)
     * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
     */
    const [mounted, setMounted] = useState(false);

    /**
     * Effect for client-side mounting detection to avoid SSR hydration issues
     * Uses useLayoutEffect timing to prevent setState warning
     */
    useEffect(() => {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMounted(true);
    }, []);

    /**
     * Effect for future reorder functionality implementation
     * Will handle drag-and-drop reordering when enableReorder is true
     */
    useEffect(() => {
      if (enableReorder && reorderToasts) {
        // TODO: Drag-drop reorder here (as needed)
      }
    }, [enableReorder, reorderToasts]);

    /**
     * Groups toasts by their position for multi-position rendering support
     * Handles both global position defaults and per-toast position overrides
     *
     * @type {Map<ToastPosition, ToastProps[]>}
     *
     * @example
     * // Returns Map with:
     * // - 'top-right': [toast1, toast2]
     * // - 'bottom-left': [toast3]
     */
    const toastsByPosition = useMemo(() => {
      const grouped = new Map<ToastPosition, typeof toasts>();

      toasts.forEach((toast) => {
        const pos = toast.position ?? position;
        if (!grouped.has(pos)) {
          grouped.set(pos, []);
        }
        grouped.get(pos)?.push(toast);
      });

      return grouped;
    }, [toasts, position]);

    /**
     * React-spring transitions for smooth toast animations
     * Handles enter, update, and leave animations with physics-based spring config
     *
     * @type {import('@react-spring/web').TransitionResult}
     */
    const transitions = useTransition(
      Array.from(toastsByPosition.entries()).flatMap(([pos, toastList]) =>
        toastList
          .slice(0, maxToasts)
          .map((toast) => ({ ...toast, position: pos }))
      ),
      {
        keys: (item) => item.id,
        from: { opacity: 0, height: 0, transform: 'scale(0.8)' },
        enter: { opacity: 1, height: 'auto', transform: 'scale(1)' },
        leave: { opacity: 0, height: 0, transform: 'scale(0.8)' },
        config: { tension: 300, friction: 30 },
      }
    );

    // ---------- RENDER
    // Don't render on server-side or before mount
    if (!mounted) return null;

    // Don't render if no toasts exist
    if (toastsByPosition.size === 0) return null;

    /**
     * Renders toast container via portal to ensure proper z-index stacking context
     * Creates separate container divs for each position with appropriate CSS classes
     */
    return createPortal(
      <>
        {Array.from(toastsByPosition.entries()).map(([pos]) => (
          <div
            key={pos}
            className={clsx(
              'pointer-events-none fixed z-50 flex flex-col',
              POSITION_CLASSES[pos]
            )}
            style={{ gap: `${gap}px` }}
            aria-live="polite"
            aria-atomic="false"
          >
            {transitions((style, toast) =>
              toast.position === pos ? (
                <animated.div
                  key={toast.id}
                  style={style as unknown as React.CSSProperties}
                  className="pointer-events-auto"
                >
                  <Toast {...toast} onDismiss={() => removeToast(toast.id)} />
                </animated.div>
              ) : null
            )}
          </div>
        ))}
      </>,
      document.body
    );
  }
);

// ---------- PROP TYPES
ToastContainer.displayName = 'ToastContainer';
