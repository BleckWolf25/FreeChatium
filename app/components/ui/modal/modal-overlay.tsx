/**
 * @file modal-overlay.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal overlay component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { memo } from 'react';
import { animated } from 'react-spring';
import { clsx } from 'clsx';
import { BACKDROP_BLUR_CLASSES } from './modal.constants';

// ---------- TYPES
/**
 * Properties for the ModalOverlay component
 * @interface ModalOverlayProps
 *
 * @property {function} onClick - Click handler for overlay interactions
 * @property {string} className - Additional CSS classes for custom styling
 * @property {'none' | 'sm' | 'md' | 'lg'} backdropBlur - Backdrop blur intensity level
 * @property {number} zIndex - Z-index for overlay stacking context
 * @property {Object} style - React Spring animation styles
 */
interface ModalOverlayProps {
  onClick: (event: React.MouseEvent<HTMLDivElement>) => void;
  className: string;
  backdropBlur: 'none' | 'sm' | 'md' | 'lg';
  zIndex: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  style: any;
}

// ---------- COMPONENT
/**
 * Modal overlay component with backdrop blur and smooth animations
 *
 * @component
 * @description
 * A memoized overlay component that provides the backdrop for modal dialogs.
 * Features semi-transparent background, configurable blur effects, and smooth
 * fade animations using React Spring.
 *
 * @example
 * ```tsx
 * // Basic usage in modal component
 * <ModalOverlay
 *   onClick={handleOverlayClick}
 *   className="custom-overlay"
 *   backdropBlur="md"
 *   zIndex={40}
 *   style={overlayAnimation}
 * />
 *
 * // With different blur intensities
 * <ModalOverlay
 *   onClick={onClose}
 *   backdropBlur="lg"
 *   zIndex={50}
 *   style={fadeAnimation}
 *   className="bg-black/60" // Custom opacity
 * />
 * ```
 *
 * @param {ModalOverlayProps} props - Component properties
 * @param {function} props.onClick - Click handler for overlay interactions
 * @param {string} props.className - Additional CSS classes for custom styling
 * @param {'none' | 'sm' | 'md' | 'lg'} props.backdropBlur - Backdrop blur intensity level
 * @param {number} props.zIndex - Z-index for overlay stacking context
 * @param {Object} props.style - React Spring animation styles
 *
 * @returns {JSX.Element} Animated modal overlay with backdrop effects
 */
export const ModalOverlay = memo(function ModalOverlay({
  onClick,
  className,
  backdropBlur,
  zIndex,
  style,
}: ModalOverlayProps) {
  return (
    <animated.div
      style={{ ...style, zIndex }}
      onClick={onClick}
      className={clsx(
        'fixed inset-0 bg-black/50',
        BACKDROP_BLUR_CLASSES[backdropBlur],
        className
      )}
      aria-hidden="true"
    />
  );
});
