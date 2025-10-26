/**
 * @file modal.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal/Dialog UI element.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import {
  useEffect,
  useCallback,
  useRef,
  useState,
  memo,
  useMemo,
  useId,
} from 'react';
import { createPortal } from 'react-dom';
import { useTransition, useSpring } from 'react-spring';
import { X } from 'lucide-react';
import type { ModalProps } from './modal.types';
import { ANIMATION_CONFIGS, SHAKE_ANIMATION } from './modal.constants';
import { useModalStack, getTopModalId } from '@/app/hooks/use-modal-stack';
import { ModalOverlay } from './modal-overlay';
import { ModalContent } from './modal-content';
import { Spinner } from '../spinner';

// ---------- COMPONENT
/**
 * A highly customizable Modal/Dialog component with advanced features including:
 * - Controlled and uncontrolled operation modes
 * - Smooth animations with reduced motion support
 * - Full accessibility (ARIA, focus management, screen reader support)
 * - Modal stacking and z-index management
 * - Keyboard navigation and shortcuts
 * - Responsive design with mobile optimizations
 * - Loading states and custom content
 * - Backdrop blur effects and visual feedback
 * - Performance optimizations with memoization
 *
 * @component
 * @example
 * ```tsx
 * // Controlled modal
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <Modal
 *   open={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   size="md"
 *   ariaLabel="User settings"
 *   animation="slide-up"
 * >
 *   <ModalHeader>
 *     <h2>User Settings</h2>
 *   </ModalHeader>
 *   <ModalBody>
 *     <SettingsForm />
 *   </ModalBody>
 *   <ModalFooter>
 *     <Button onClick={() => setIsOpen(false)}>Cancel</Button>
 *     <Button variant="primary">Save</Button>
 *   </ModalFooter>
 * </Modal>
 *
 * // Uncontrolled modal with keyboard shortcut
 * <Modal
 *   defaultOpen={false}
 *   size="lg"
 *   variant="alert"
 *   ariaLabel="System warning"
 *   keyboardShortcut="Ctrl+K"
 *   backdropBlur="md"
 * >
 *   <ModalBody>
 *     <p>Warning: This action cannot be undone.</p>
 *   </ModalBody>
 * </Modal>
 *
 * // Loading modal
 * <Modal
 *   open={isLoading}
 *   onClose={stopLoading}
 *   loading
 *   closeOnOverlayClick={false}
 *   closeOnEscape={false}
 * >
 *   <ModalBody>
 *     <p>Processing your request...</p>
 *   </ModalBody>
 * </Modal>
 *
 * // Full screen mobile modal
 * <Modal
 *   open={isOpen}
 *   onClose={handleClose}
 *   size="full"
 *   mobileFullScreen
 *   animation="slide-up"
 * >
 *   <div className="h-full flex flex-col">
 *     <ModalHeader className="border-b">
 *       <h2>Full Screen Modal</h2>
 *     </ModalHeader>
 *     <ModalBody className="flex-1 overflow-auto">
 *       {/* Scrollable content * /}
 *     </ModalBody>
 *   </div>
 * </Modal>
 * ```
 *
 * @param {boolean} [open] - Controlled open state (required for controlled mode)
 * @param {function} [onClose] - Close handler (required for controlled mode)
 * @param {boolean} [defaultOpen=false] - Initial open state for uncontrolled mode
 * @param {ReactNode} [children] - Modal content
 * @param {ModalSize} [size='md'] - Size variant of the modal
 * @param {string} [className] - Additional CSS classes for modal container
 * @param {string} [overlayClassName] - Additional CSS classes for overlay
 * @param {boolean} [closeOnOverlayClick=true] - Close modal when overlay is clicked
 * @param {boolean} [closeOnEscape=true] - Close modal when Escape key is pressed
 * @param {boolean} [showCloseButton=true] - Show close button in header
 * @param {ModalVariant} [variant='default'] - Modal variant for accessibility
 * @param {string} [ariaLabel] - ARIA label for screen readers (required for alert/confirm)
 * @param {string} [ariaDescribedBy] - ID of element describing the modal
 * @param {ModalAnimation} [animation='fade'] - Animation variant for transitions
 * @param {boolean} [preventScroll=true] - Prevent body scroll when modal is open
 * @param {ReactNode} [closeIcon] - Custom close icon component
 * @param {RefObject<HTMLElement>} [initialFocus] - Element to receive focus when modal opens
 * @param {boolean} [returnFocus=true] - Return focus to previous element on close
 * @param {function} [onOpenChange] - Callback fired when open state changes
 * @param {function} [onAfterOpen] - Callback fired after modal finishes opening
 * @param {function} [onAfterClose] - Callback fired after modal finishes closing
 * @param {boolean} [loading=false] - Shows loading state in modal
 * @param {boolean} [mobileFullScreen=true] - Uses full screen on mobile devices
 * @param {'none' | 'sm' | 'md' | 'lg'} [backdropBlur='sm'] - Backdrop blur intensity
 * @param {string} [maxHeight] - Maximum height constraint for modal content
 * @param {HTMLElement} [portalContainer] - Custom portal container element
 * @param {string} [keyboardShortcut] - Keyboard shortcut to open modal (e.g., 'Ctrl+K')
 *
 * @returns {JSX.Element | null} Portal-rendered modal component or null when not open
 */
export const Modal = memo(function Modal({
  open: controlledOpen,
  onClose,
  defaultOpen = false,
  children,
  size = 'md',
  className,
  overlayClassName,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  variant = 'default',
  ariaLabel,
  ariaDescribedBy: providedAriaDescribedBy,
  animation = 'fade',
  preventScroll = true,
  closeIcon,
  initialFocus,
  returnFocus = true,
  onOpenChange,
  onAfterOpen,
  onAfterClose,
  loading = false,
  mobileFullScreen = true,
  backdropBlur = 'sm',
  maxHeight,
  portalContainer,
  keyboardShortcut,
}: ModalProps) {
  /**
   * State for uncontrolled mode operation
   * @type {[boolean, Function]}
   */
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);

  /**
   * Determines if component is controlled (open prop provided) or uncontrolled
   * @type {boolean}
   */
  const isControlled = controlledOpen !== undefined;

  /**
   * Current open state (controlled or uncontrolled)
   * @type {boolean}
   */
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  /**
   * Ref for modal content element for focus management
   * @type {React.RefObject<HTMLDivElement>}
   */
  const modalRef = useRef<HTMLDivElement>(null);

  /**
   * Ref to store previously focused element for return focus functionality
   * @type {React.MutableRefObject<HTMLElement | null>}
   */
  const previousActiveElement = useRef<HTMLElement | null>(null);

  /**
   * State to track if modal has been opened at least once (for lazy mounting)
   * @type {[boolean, Function]}
   */
  const [hasOpened, setHasOpened] = useState(false);

  /**
   * State for user's reduced motion preference
   * @type {[boolean, Function]}
   */
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    return mediaQuery?.matches ?? false;
  });

  /**
   * Generated unique ID for modal instance
   * @type {string}
   */
  const generatedId = useId();
  const modalId = `modal-${generatedId}`;
  const ariaDescribedBy =
    providedAriaDescribedBy ?? `modal-body-${generatedId}`;

  /**
   * Z-index from modal stack management hook
   * @type {number}
   */
  const zIndex = useModalStack(open, modalId);

  /**
   * State for shake animation feedback
   * @type {[boolean, Function]}
   */
  const [shake, setShake] = useState(false);

  /**
   * Spring animation for shake effect
   * @type {import('react-spring').SpringValue}
   */
  const shakeAnimation = useSpring(
    shake ? SHAKE_ANIMATION : { transform: 'translateX(0px)' }
  );

  // Lazy portal mounting - only create portal DOM node when needed
  if (open && !hasOpened) {
    setHasOpened(true);
  }

  /**
   * Effect to detect and respond to reduced motion preference changes
   */
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  /**
   * Effect to handle keyboard shortcuts for opening modal
   */
  useEffect(() => {
    if (!keyboardShortcut) return;

    const handler = (event: KeyboardEvent) => {
      const keys = keyboardShortcut.toLowerCase().split('+');
      const ctrl = keys.includes('ctrl') || keys.includes('cmd');
      const shift = keys.includes('shift');
      const alt = keys.includes('alt');
      const key = keys[keys.length - 1];

      if (
        event.key.toLowerCase() === key &&
        event.ctrlKey === ctrl &&
        event.shiftKey === shift &&
        event.altKey === alt
      ) {
        event.preventDefault();
        if (!open) {
          if (!isControlled) setUncontrolledOpen(true);
          onOpenChange?.(true);
        }
      }
    };

    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [keyboardShortcut, open, isControlled, onOpenChange]);

  /**
   * Handles modal close with proper state management for both controlled and uncontrolled modes
   */
  const handleClose = useCallback(() => {
    if (!isControlled) {
      setUncontrolledOpen(false);
    }
    onClose?.();
    onOpenChange?.(false);
  }, [isControlled, onClose, onOpenChange]);

  /**
   * Handles overlay click with optional shake animation feedback
   * @param {React.MouseEvent<HTMLDivElement>} event - Click event from overlay
   */
  const handleOverlayClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (closeOnOverlayClick && event.target === event.currentTarget) {
        handleClose();
      } else if (!closeOnOverlayClick && event.target === event.currentTarget) {
        setShake(true);
        setTimeout(() => setShake(false), 300);
      }
    },
    [closeOnOverlayClick, handleClose]
  );

  /**
   * Effect to handle Escape key press with modal stacking consideration
   */
  useEffect(() => {
    if (!open || !closeOnEscape) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && getTopModalId() === modalId) {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open, closeOnEscape, handleClose, modalId]);

  /**
   * Effect to prevent body scroll when modal is open
   */
  useEffect(() => {
    if (!preventScroll) return;

    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open, preventScroll]);

  /**
   * Effect for focus management with initialFocus and returnFocus support
   */
  useEffect(() => {
    if (open) {
      if (returnFocus) {
        previousActiveElement.current = document.activeElement as HTMLElement;
      }

      setTimeout(() => {
        if (initialFocus?.current) {
          initialFocus.current.focus();
        } else {
          modalRef.current?.focus();
        }
      }, 0);
    } else if (returnFocus && previousActiveElement.current) {
      previousActiveElement.current.focus();
      previousActiveElement.current = null;
    }
  }, [open, initialFocus, returnFocus]);

  /**
   * Traps focus within modal for accessibility
   * @param {React.KeyboardEvent} event - Keyboard event
   */
  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key !== 'Tab') return;

    const focusableElements = modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (!focusableElements || focusableElements.length === 0) return;

    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[
      focusableElements.length - 1
    ] as HTMLElement;

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }, []);

  /**
   * Memoized animation config with reduced motion and mobile responsiveness
   * @type {Object}
   */
  const animationConfig = useMemo(() => {
    if (prefersReducedMotion) return ANIMATION_CONFIGS.none;
    if (
      mobileFullScreen &&
      typeof window !== 'undefined' &&
      window.innerWidth < 768
    ) {
      return ANIMATION_CONFIGS['slide-up'];
    }
    return ANIMATION_CONFIGS[animation];
  }, [animation, prefersReducedMotion, mobileFullScreen]);

  /**
   * Transition for modal content with lifecycle callbacks
   * @type {import('react-spring').TransitionResult}
   */
  const transitions = useTransition(open, {
    ...animationConfig,
    onStart: () => {
      if (open) {
        onOpenChange?.(true);
      }
    },
    onRest: () => {
      if (open) {
        onAfterOpen?.();
      } else {
        onAfterClose?.();
      }
    },
  });

  /**
   * Transition for overlay with reduced motion support
   * @type {import('react-spring').TransitionResult}
   */
  const overlayTransitions = useTransition(open, {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
    config: prefersReducedMotion
      ? { duration: 0 }
      : { tension: 300, friction: 25 },
  });

  /**
   * ARIA role based on modal variant for proper accessibility
   * @type {string}
   */
  const ariaRole = useMemo(() => {
    if (variant === 'alert' || variant === 'confirm') return 'alertdialog';
    return 'dialog';
  }, [variant]);

  /**
   * ARIA live region setting for screen reader announcements
   * @type {'assertive' | 'off'}
   */
  const ariaLive = useMemo(() => (open ? 'assertive' : 'off'), [open]);

  /**
   * Memoized CSS classes for close button
   * @type {string}
   */
  const closeButtonClasses = useMemo(
    () =>
      'absolute top-4 right-4 z-10 text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none rounded-sm',
    []
  );

  // Development warning for missing ariaLabel on alert/confirm variants
  if (
    process.env.NODE_ENV !== 'production' &&
    (variant === 'alert' || variant === 'confirm') &&
    !ariaLabel
  ) {
    console.warn(`Modal: ariaLabel is required when variant is "${variant}"`);
  }

  // Don't render anything on server or if modal has never been opened
  if (typeof window === 'undefined' || !hasOpened) return null;

  /**
   * Portal container element
   * @type {HTMLElement}
   */
  const container = portalContainer ?? document.body;

  // ---------- RENDER
  return createPortal(
    <>
      {overlayTransitions(
        (styles, item) =>
          item && (
            <ModalOverlay
              style={styles}
              onClick={handleOverlayClick}
              className={overlayClassName ?? ''}
              backdropBlur={backdropBlur}
              zIndex={zIndex}
            />
          )
      )}
      {transitions(
        (styles, item) =>
          item && (
            <ModalContent
              ref={modalRef}
              style={{ ...styles, ...shakeAnimation }}
              role={ariaRole}
              ariaLabel={ariaLabel}
              ariaDescribedBy={ariaDescribedBy}
              onKeyDown={handleKeyDown}
              size={size}
              className={className ?? ''}
              zIndex={zIndex}
              mobileFullScreen={mobileFullScreen}
              maxHeight={maxHeight}
            >
              {showCloseButton && (
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close modal"
                  className={closeButtonClasses}
                >
                  {closeIcon ?? <X size={20} />}
                </button>
              )}
              <div
                role="status"
                aria-live={ariaLive}
                aria-atomic="true"
                className="sr-only"
              >
                {open && ariaLabel && `${ariaLabel} opened`}
              </div>
              <div id={ariaDescribedBy}>
                {loading ? (
                  <div className="flex items-center justify-center p-12">
                    <Spinner size="lg" />
                  </div>
                ) : (
                  children
                )}
              </div>
            </ModalContent>
          )
      )}
    </>,
    container
  );
});
