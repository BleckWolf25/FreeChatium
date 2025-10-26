/**
 * @file badge.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Badge UI element.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import { forwardRef, useMemo, useState, useEffect } from 'react';
import { useSpring, animated, useSpringValue } from 'react-spring';
import { clsx } from 'clsx';
import type { BadgeProps } from './badge.types';
import {
  VARIANT_CLASSES,
  SIZE_CLASSES,
  DOT_CLASSES,
  ICON_CLASSES,
  CLOSE_BUTTON_CLASSES,
} from './badge.constants';

// ---------- COMPONENT
/**
 * A flexible Badge component for displaying labels, status indicators, and tags.
 * Supports multiple variants, sizes, icons, interactive states, dismissible functionality, and animations.
 *
 * @component
 * @example
 * ```tsx
 * // Basic badge
 * <Badge>New</Badge>
 *
 * // Pulsing status badge
 * <Badge variant="success" dot pulse>Online</Badge>
 *
 * // Disabled badge
 * <Badge disabled onClick={handleClick}>Disabled</Badge>
 *
 * // Dismissible badge with animation
 * <Badge onRemove={handleRemove}>Removable Tag</Badge>
 * ```
 *
 * @param {ReactNode} children - Badge content
 * @param {BadgeVariant} [variant='default'] - Visual style variant
 * @param {BadgeSize} [size='md'] - Size variant
 * @param {boolean} [dot=false] - Shows a dot indicator before content
 * @param {boolean} [pulse=false] - Animates the dot with pulsing effect
 * @param {boolean} [rounded=false] - Uses fully rounded corners (pill shape)
 * @param {boolean} [disabled=false] - Disables badge interactions
 * @param {ReactNode} [iconLeft] - Icon displayed before content
 * @param {ReactNode} [iconRight] - Icon displayed after content
 * @param {function} [onClick] - Click handler for interactive badges
 * @param {function} [onRemove] - Remove handler for dismissible badges
 * @param {string} [maxWidth] - Maximum width class for text truncation
 * @param {string} [className] - Additional CSS classes
 * @param {string} [id] - HTML id attribute
 * @param {string} [ariaLabel] - Accessibility label
 * @param {React.Ref} ref - Forwarded ref to the badge element
 *
 * @returns {JSX.Element} Badge element with applied styles and animations
 */
export const Badge = forwardRef<HTMLElement, BadgeProps>(function Badge(
  {
    children,
    variant = 'default',
    size = 'md',
    dot = false,
    pulse = false,
    rounded = false,
    disabled = false,
    iconLeft,
    iconRight,
    onClick,
    onRemove,
    maxWidth,
    className,
    id,
    ariaLabel,
  },
  ref
) {
  const [isRemoving, setIsRemoving] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const Component = onClick ? 'button' : 'span';
  const isInteractive = !!onClick && !disabled;

  // Mount animation
  const mountSpring = useSpring({
    from: { opacity: 0, scale: 0.8 },
    to: { opacity: 1, scale: 1 },
    config: { tension: 300, friction: 20 },
  });

  // Remove animation
  const removeSpring = useSpring({
    opacity: isRemoving ? 0 : 1,
    scale: isRemoving ? 0.8 : 1,
    config: { tension: 300, friction: 20 },
  });

  // Pulse animation for dot
  const pulseScale = useSpringValue(1, {
    config: { tension: 180, friction: 12 },
  });

  const pulseOpacity = useSpringValue(1, {
    config: { tension: 180, friction: 12 },
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && pulse && dot) {
      pulseScale.start({
        from: 1,
        to: 1.5,
        loop: { reverse: true },
        config: { duration: 1000 },
      });
      pulseOpacity.start({
        from: 1,
        to: 0.3,
        loop: { reverse: true },
        config: { duration: 1000 },
      });
    }
  }, [isMounted, pulse, dot, pulseScale, pulseOpacity]);

  const baseClasses = useMemo(
    () =>
      clsx(
        'inline-flex items-center gap-1.5 font-medium transition-colors',
        rounded ? 'rounded-full' : 'rounded-md',
        isInteractive &&
          'cursor-pointer hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none',
        disabled && 'opacity-50 pointer-events-none',
        maxWidth && 'overflow-hidden',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      ),
    [variant, size, rounded, isInteractive, disabled, maxWidth, className]
  );

  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsRemoving(true);
    setTimeout(() => {
      onRemove?.(e);
    }, 200);
  };

  const content = (
    <>
      {dot && (
        <animated.span
          style={{
            scale: pulse ? pulseScale : 1,
            opacity: pulse ? pulseOpacity : 1,
          }}
          className={clsx(
            'flex-shrink-0 rounded-full bg-current',
            DOT_CLASSES[size]
          )}
          aria-hidden="true"
        />
      )}
      {iconLeft && (
        <span
          className={clsx(
            'flex flex-shrink-0 items-center',
            ICON_CLASSES[size]
          )}
          aria-hidden="true"
        >
          {iconLeft}
        </span>
      )}
      <span className={maxWidth ? clsx('truncate', maxWidth) : undefined}>
        {children}
      </span>
      {iconRight && (
        <span
          className={clsx(
            'flex flex-shrink-0 items-center',
            ICON_CLASSES[size]
          )}
          aria-hidden="true"
        >
          {iconRight}
        </span>
      )}
    </>
  );

  return (
    <animated.span
      style={{
        ...mountSpring,
        ...removeSpring,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.375rem',
      }}
    >
      <Component
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={ref as any}
        id={id}
        type={isInteractive ? 'button' : undefined}
        onClick={disabled ? undefined : onClick}
        aria-label={ariaLabel}
        aria-disabled={disabled}
        className={baseClasses}
      >
        {content}
      </Component>
      {onRemove && (
        <button
          type="button"
          onClick={handleRemove}
          disabled={disabled}
          aria-label="Remove"
          className={clsx(
            'flex-shrink-0 rounded-full transition-colors hover:bg-black/10 dark:hover:bg-white/10',
            CLOSE_BUTTON_CLASSES[size]
          )}
        >
          <svg
            viewBox="0 0 16 16"
            fill="currentColor"
            className="h-full w-full"
          >
            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
          </svg>
        </button>
      )}
    </animated.span>
  );
});
