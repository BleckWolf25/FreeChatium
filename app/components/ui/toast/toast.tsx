/**
 * @file toast.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Toast notification component with liquid glass effect.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { useEffect, useRef, useState, useCallback, memo } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { Info, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';
import type { ToastProps } from './toast.types';
import {
  VARIANT_CLASSES,
  VARIANT_ICON_CLASSES,
  VARIANT_PROGRESS_CLASSES,
  VARIANT_ICONS,
  DEFAULT_DURATION,
  SWIPE_DISMISS_THRESHOLD,
  ENTRANCE_ANIMATION_CONFIGS,
  DEFAULT_ENTRANCE_ANIMATION,
  PROGRESS_VARIANT_CLASSES,
} from './toast.constants';

// ---------- COMPONENT
/**
 * A highly customizable Toast notification component with advanced features including:
 * - Liquid glass effect with backdrop blur for modern aesthetics
 * - Swipe-to-dismiss gesture support with physics-based animations
 * - Pause-on-hover functionality for better user interaction
 * - Expandable content with line truncation and show more/less
 * - Custom icons and rich content support
 * - Animated progress bar with multiple visual variants
 * - Comprehensive lifecycle hooks (onShow, onHide, onUpdate)
 * - Element anchoring for contextual positioning
 * - Priority-based queueing and count display
 * - Full accessibility support with ARIA attributes
 * - Reduced motion preference support
 * - Keyboard navigation and escape key support
 *
 * @component
 * @example
 * ```tsx
 * // Basic toast
 * <Toast
 *   message="Operation completed successfully"
 *   variant="success"
 *   onDismiss={() => removeToast(id)}
 * />
 *
 * // Toast with custom duration and progress
 * <Toast
 *   message="Uploading files..."
 *   variant="info"
 *   duration={5000}
 *   showProgress={true}
 *   progressVariant="gradient"
 *   onDismiss={handleDismiss}
 * />
 *
 * // Expandable toast with rich content
 * <Toast
 *   message="This is a long message that will be truncated and can be expanded by the user when they click show more"
 *   variant="warning"
 *   expandable={true}
 *   maxLines={2}
 *   onDismiss={handleDismiss}
 * />
 *
 * // Anchored toast (positions relative to another element)
 * <Toast
 *   message="Settings saved"
 *   variant="success"
 *   anchorElement={settingsButtonRef.current}
 *   onDismiss={handleDismiss}
 * />
 *
 * // Toast with lifecycle hooks
 * <Toast
 *   message="Processing completed"
 *   variant="success"
 *   onShow={() => console.log('Toast appeared')}
 *   onHide={() => console.log('Toast hidden')}
 *   onUpdate={() => console.log('Toast updated')}
 *   onBeforeClose={() => {
 *     if (hasUnsavedChanges) {
 *       alert('Save changes first!');
 *       return false; // Prevent dismissal
 *     }
 *     return true;
 *   }}
 *   onDismiss={handleDismiss}
 * />
 * ```
 *
 * @param {string} message - The toast message content (required)
 * @param {ToastVariant} [variant='default'] - Visual variant of the toast
 * @param {number} [duration=5000] - Auto-dismiss duration in milliseconds (0 for persistent)
 * @param {boolean} [showClose=true] - Show close button in top-right corner
 * @param {boolean} [showProgress=true] - Show progress bar indicating remaining time
 * @param {ProgressVariant} [progressVariant='solid'] - Visual style of the progress bar
 * @param {EntranceAnimation} [entranceAnimation='slide'] - Entrance animation type
 * @param {React.ReactNode} [icon] - Custom icon component to override default variant icon
 * @param {number} [count=1] - Count badge for stacked/grouped toasts
 * @param {boolean} [expandable=false] - Enable expand/collapse for long messages
 * @param {number} [maxLines=3] - Maximum lines to show before truncation (when expandable)
 * @param {HTMLElement} [anchorElement] - Element to anchor toast position relative to
 * @param {function} [onShow] - Callback fired when toast becomes visible
 * @param {function} [onHide] - Callback fired when toast starts hiding
 * @param {function} [onUpdate] - Callback fired when toast content updates
 * @param {function} [onBeforeClose] - Callback to conditionally prevent dismissal (return false)
 * @param {function} [onDismiss] - Callback fired when toast is fully dismissed (required)
 * @param {string} [className] - Additional CSS classes for custom styling
 * @param {string} [ariaLabel] - ARIA label for accessibility (defaults to variant-based label)
 *
 * @returns {JSX.Element} Animated toast notification component
 */
export const Toast = memo<ToastProps>(function Toast({
  message,
  variant = 'default',
  duration = DEFAULT_DURATION,
  showClose = true,
  showProgress = true,
  progressVariant = 'solid',
  entranceAnimation = DEFAULT_ENTRANCE_ANIMATION,
  icon,
  count = 1,
  expandable = false,
  maxLines = 3,
  anchorElement,
  onShow,
  onHide,
  onUpdate,
  onBeforeClose,
  onDismiss,
  className,
  ariaLabel,
}) {
  /**
   * State for controlling toast visibility with fade-out animations
   * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
   */
  const [isVisible, setIsVisible] = useState(true);

  /**
   * State for progress bar percentage (100% to 0%)
   * @type {[number, React.Dispatch<React.SetStateAction<number>>]}
   */
  const [progress, setProgress] = useState(100);

  /**
   * State for pause functionality when user hovers over toast
   * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
   */
  const [isPaused, setIsPaused] = useState(false);

  /**
   * State for expandable content toggle
   * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
   */
  const [isExpanded, setIsExpanded] = useState(false);

  /**
   * State for anchored positioning relative to another element
   * @type {[{top: number, left: number} | null, React.Dispatch<React.SetStateAction<{top: number, left: number} | null>>]}
   */
  const [anchorPosition, setAnchorPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  /**
   * Ref for auto-dismiss setTimeout instance
   * @type {React.MutableRefObject<NodeJS.Timeout | null>}
   */
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Ref for progress bar update setInterval instance
   * @type {React.MutableRefObject<NodeJS.Timeout | null>}
   */
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Ref for tracking when the toast was initially shown
   * @type {React.MutableRefObject<number>}
   */
  const startTimeRef = useRef<number>(0);

  /**
   * Ref for tracking remaining time before auto-dismiss
   * @type {React.MutableRefObject<number>}
   */
  const remainingTimeRef = useRef<number>(duration);

  /**
   * Ref to prevent multiple onShow callbacks
   * @type {React.MutableRefObject<boolean>}
   */
  const hasShownRef = useRef(false);

  /**
   * Detects user's reduced motion preference for accessibility
   * @type {boolean}
   */
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

  /**
   * Handles toast dismissal with optional onBeforeClose validation
   * @type {function}
   */
  const handleDismiss = useCallback(() => {
    const shouldClose = onBeforeClose?.();
    if (shouldClose === false) return;

    setIsVisible(false);
    onHide?.();
  }, [onBeforeClose, onHide]);

  /**
   * Entrance animation configuration with reduced motion fallback
   * @type {Object}
   */
  const entranceConfig = prefersReducedMotion
    ? ENTRANCE_ANIMATION_CONFIGS.fade
    : ENTRANCE_ANIMATION_CONFIGS[entranceAnimation];

  /**
   * Spring animation for main toast enter/exit transitions
   * @type {import('@react-spring/web').SpringValue}
   */
  const animation = useSpring({
    from: isVisible
      ? entranceConfig.from
      : { opacity: 1, x: 0, y: 0, scale: 1 },
    to: isVisible
      ? entranceConfig.enter
      : { opacity: 0, x: 100, y: 0, scale: 0.9 },
    config: (entranceConfig as { config?: unknown }).config ?? {
      tension: 300,
      friction: 30,
    },
    onRest: () => {
      if (!isVisible) {
        onDismiss?.();
      }
    },
  });

  /**
   * Spring animation for horizontal swipe gestures
   * @type {[import('@react-spring/web').SpringValue, function]}
   */
  const [{ x }, api] = useSpring(() => ({ x: 0 }));

  /**
   * Spring animation for smooth progress bar updates
   * @type {import('@react-spring/web').SpringValue}
   */
  const progressSpring = useSpring({
    width: `${progress}%`,
    config: { tension: 280, friction: 60 },
  });

  /**
   * Drag gesture handler for swipe-to-dismiss functionality
   * @type {function}
   */
  const bind = useDrag(
    ({ down, movement: [mx], velocity: [vx], direction: [xDir] }) => {
      const trigger =
        Math.abs(mx) > SWIPE_DISMISS_THRESHOLD || (vx > 0.5 && xDir > 0);

      if (!down && trigger) {
        handleDismiss();
      } else {
        api.start({ x: down ? mx : 0, immediate: down });
      }
    },
    { axis: 'x', filterTaps: true }
  );

  /**
   * Lifecycle Effect: Calls onShow callback once when toast first mounts
   */
  useEffect(() => {
    if (!hasShownRef.current) {
      hasShownRef.current = true;
      onShow?.();
    }
  }, [onShow]);

  /**
   * Lifecycle Effect: Calls onUpdate when message or variant changes
   */
  useEffect(() => {
    if (hasShownRef.current) {
      onUpdate?.();
    }
  }, [message, variant, onUpdate]);

  /**
   * Effect: Manages anchor element positioning and updates on resize/scroll
   */
  useEffect(() => {
    if (anchorElement) {
      const updatePosition = () => {
        const rect = anchorElement.getBoundingClientRect();
        setAnchorPosition({
          top: rect.bottom + 8,
          left: rect.left,
        });
      };

      updatePosition();
      window.addEventListener('resize', updatePosition);
      window.addEventListener('scroll', updatePosition);

      return () => {
        window.removeEventListener('resize', updatePosition);
        window.removeEventListener('scroll', updatePosition);
      };
    }
    return undefined;
  }, [anchorElement]);

  /**
   * Effect: Manages auto-dismiss timer with pause/resume functionality
   * Implements precise progress bar updates and remaining time calculation
   */
  useEffect(() => {
    if (duration > 0 && !isPaused) {
      startTimeRef.current = Date.now();

      const progressInterval = 50;
      const progressDecrement =
        (100 / remainingTimeRef.current) * progressInterval;

      progressTimerRef.current = setInterval(() => {
        setProgress((prev) => {
          const next = prev - progressDecrement;
          return next <= 0 ? 0 : next;
        });
      }, progressInterval);

      timerRef.current = setTimeout(() => {
        handleDismiss();
      }, remainingTimeRef.current);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [duration, isPaused, handleDismiss]);

  /**
   * Handles keyboard events for accessibility
   * @param {React.KeyboardEvent} e - Keyboard event
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    },
    [handleDismiss]
  );

  /**
   * Handles mouse enter event to pause auto-dismiss timer
   */
  const handleMouseEnter = useCallback(() => {
    if (duration > 0) {
      setIsPaused(true);
      const elapsed = Date.now() - startTimeRef.current;
      remainingTimeRef.current = Math.max(
        0,
        remainingTimeRef.current - elapsed
      );
    }
  }, [duration]);

  /**
   * Handles mouse leave event to resume auto-dismiss timer
   */
  const handleMouseLeave = useCallback(() => {
    if (duration > 0) {
      setIsPaused(false);
    }
  }, [duration]);

  /**
   * Toggles expanded state for expandable content
   */
  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  // ---------- RENDER
  return (
    <animated.div
      {...bind()}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-relevant="additions text"
      aria-label={ariaLabel ?? `${variant} notification`}
      style={
        {
          ...animation,
          x,
          touchAction: 'pan-y',
          ...(anchorPosition && {
            position: 'fixed',
            top: anchorPosition.top,
            left: anchorPosition.left,
          }),
        } as unknown as React.CSSProperties
      }
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={clsx(
        'relative flex items-start gap-3 rounded-lg border p-4 shadow-lg',
        'max-w-[500px] min-w-[300px]',
        'cursor-grab active:cursor-grabbing',
        'bg-card/80 backdrop-blur-lg',
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {/* Icon */}
      <div
        className={clsx('mt-0.5 flex-shrink-0', VARIANT_ICON_CLASSES[variant])}
      >
        {icon ??
          (() => {
            const iconName = VARIANT_ICONS[variant];
            const IconComponent = {
              Info,
              CheckCircle2,
              XCircle,
              AlertTriangle,
            }[iconName];
            return IconComponent ? (
              <IconComponent className="h-5 w-5" />
            ) : (
              <Info className="h-5 w-5" />
            );
          })()}
      </div>

      {/* Message */}
      <div className="text-foreground flex-1 text-sm">
        <div className="flex items-start gap-2">
          <div className="flex-1 overflow-hidden">
            <div
              style={
                expandable && !isExpanded
                  ? ({
                      display: '-webkit-box',
                      WebkitLineClamp: maxLines,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    } as React.CSSProperties)
                  : undefined
              }
            >
              {message}
            </div>
          </div>
          {count > 1 && (
            <span className="bg-muted/50 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold">
              {count}
            </span>
          )}
        </div>
        {expandable && (
          <button
            type="button"
            onClick={toggleExpanded}
            className="text-foreground/60 hover:text-foreground mt-1 text-xs underline"
          >
            {isExpanded ? 'Show less' : 'Show more'}
          </button>
        )}
      </div>

      {/* Close Button */}
      {showClose && (
        <animated.button
          type="button"
          onClick={handleDismiss}
          className={clsx(
            'flex-shrink-0 rounded-md p-1',
            'text-foreground/60 hover:text-foreground',
            'hover:bg-muted',
            'focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:outline-none',
            'focus:ring-ring'
          )}
          aria-label="Close notification"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </animated.button>
      )}

      {/* Progress Bar */}
      {showProgress && duration > 0 && (
        <div className="bg-muted/30 absolute right-0 bottom-0 left-0 h-1 overflow-hidden rounded-b-lg">
          <animated.div
            className={clsx(
              'h-full',
              VARIANT_PROGRESS_CLASSES[variant],
              PROGRESS_VARIANT_CLASSES[progressVariant]
            )}
            style={progressSpring}
          />
        </div>
      )}
    </animated.div>
  );
});

// ---------- PROP TYPES
Toast.displayName = 'Toast';
