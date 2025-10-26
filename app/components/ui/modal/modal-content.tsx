/**
 * @file modal-content.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal content component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { memo, forwardRef, type ReactNode } from 'react';
import { animated } from 'react-spring';
import { clsx } from 'clsx';
import { SIZE_CLASSES } from './modal.constants';
import type { ModalSize } from './modal.types';

// ---------- TYPES
/**
 * Properties for the ModalContent component
 * @interface ModalContentProps
 *
 * @property {ReactNode} children - Modal content including header, body, and footer
 * @property {ModalSize} size - Size variant of the modal
 * @property {string} className - Additional CSS classes for custom styling
 * @property {string} role - ARIA role for accessibility
 * @property {string} [ariaLabel] - ARIA label for screen readers
 * @property {string} [ariaDescribedBy] - ID of element describing the modal
 * @property {function} onKeyDown - Keyboard event handler for accessibility
 * @property {Object} style - React Spring animation styles
 * @property {number} zIndex - Z-index for modal stacking context
 * @property {boolean} mobileFullScreen - Whether to use full screen on mobile devices
 * @property {string} [maxHeight] - Maximum height constraint for modal content
 */
interface ModalContentProps {
  children: ReactNode;
  size: ModalSize;
  className: string;
  role: string;
  ariaLabel: string | undefined;
  ariaDescribedBy: string | undefined;
  onKeyDown: (event: React.KeyboardEvent) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  style: any;
  zIndex: number;
  mobileFullScreen: boolean;
  maxHeight: string | undefined;
}

// ---------- COMPONENT
/**
 * Modal content container with animations, accessibility, and responsive behavior
 *
 * @component
 * @description
 * A memoized and forwarded ref modal content component that provides the main container
 * for modal dialogs. Features include:
 * - Smooth animations using React Spring
 * - Full accessibility support (ARIA attributes, keyboard navigation)
 * - Responsive design with mobile-first approach
 * - Configurable sizing and maximum height
 * - Proper focus management and z-index stacking
 *
 * @example
 * ```tsx
 * // Basic usage in modal implementation
 * <ModalContent
 *   size="md"
 *   className="custom-modal"
 *   role="dialog"
 *   ariaLabel="Example modal"
 *   ariaDescribedBy="modal-description"
 *   onKeyDown={handleKeyDown}
 *   style={contentAnimation}
 *   zIndex={50}
 *   mobileFullScreen={true}
 *   maxHeight="90vh"
 * >
 *   <ModalHeader>Title</ModalHeader>
 *   <ModalBody>Content</ModalBody>
 *   <ModalFooter>Actions</ModalFooter>
 * </ModalContent>
 *
 * // Large modal with custom max height
 * <ModalContent
 *   size="lg"
 *   role="alertdialog"
 *   ariaLabel="Confirmation required"
 *   onKeyDown={handleKeyDown}
 *   style={slideUpAnimation}
 *   zIndex={100}
 *   mobileFullScreen={false}
 *   maxHeight="80vh"
 *   className="bg-white dark:bg-gray-800"
 * >
 *   <ModalBody>
 *     <p>Are you sure you want to proceed?</p>
 *   </ModalBody>
 * </ModalContent>
 *
 * // Full screen modal for mobile
 * <ModalContent
 *   size="full"
 *   role="dialog"
 *   ariaLabel="Full screen modal"
 *   onKeyDown={handleKeyDown}
 *   style={fadeAnimation}
 *   zIndex={75}
 *   mobileFullScreen={true}
 *   className="p-0"
 * >
 *   <div className="h-full flex flex-col">
 *     {/* Full screen content * /}
 *   </div>
 * </ModalContent>
 * ```
 *
 * @param {ModalContentProps} props - Component properties
 * @param {ReactNode} props.children - Modal content including header, body, and footer
 * @param {ModalSize} props.size - Size variant of the modal
 * @param {string} props.className - Additional CSS classes for custom styling
 * @param {string} props.role - ARIA role for accessibility
 * @param {string} [props.ariaLabel] - ARIA label for screen readers
 * @param {string} [props.ariaDescribedBy] - ID of element describing the modal
 * @param {function} props.onKeyDown - Keyboard event handler for accessibility
 * @param {Object} props.style - React Spring animation styles
 * @param {number} props.zIndex - Z-index for modal stacking context
 * @param {boolean} props.mobileFullScreen - Whether to use full screen on mobile devices
 * @param {string} [props.maxHeight] - Maximum height constraint for modal content
 * @param {React.Ref<HTMLDivElement>} ref - Forwarded ref to the modal content element
 *
 * @returns {JSX.Element} Animated modal content container with full accessibility support
 */
export const ModalContent = memo(
  forwardRef<HTMLDivElement, ModalContentProps>(function ModalContent(
    {
      children,
      size,
      className,
      role,
      ariaLabel,
      ariaDescribedBy,
      onKeyDown,
      style,
      zIndex,
      mobileFullScreen,
      maxHeight,
    },
    ref
  ) {
    /**
     * CSS classes for the modal content container
     * @type {string}
     */
    const contentClasses = clsx(
      'relative w-full bg-background rounded-lg shadow-lg',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      SIZE_CLASSES[size],
      mobileFullScreen &&
        'max-md:max-w-full max-md:h-full max-md:m-0 max-md:rounded-none',
      maxHeight && `overflow-y-auto ${maxHeight}`,
      className
    );

    return (
      <div
        className="pointer-events-none fixed inset-0 flex items-center justify-center p-4 max-md:p-0"
        style={{ zIndex: zIndex + 1 }}
      >
        <animated.div
          ref={ref}
          style={style}
          role={role}
          aria-modal="true"
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          tabIndex={-1}
          onKeyDown={onKeyDown}
          className={clsx(contentClasses, 'pointer-events-auto')}
        >
          {children}
        </animated.div>
      </div>
    );
  })
);
