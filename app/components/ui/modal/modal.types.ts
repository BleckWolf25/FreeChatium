/**
 * @file modal.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal component types.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import type { ReactNode, RefObject } from 'react';

// ---------- TYPES
/**
 * Size variants for the Modal component
 * @typedef {'sm' | 'md' | 'lg' | 'xl' | 'full'} ModalSize
 *
 * @property {string} sm - Small: 400px width, for compact dialogs
 * @property {string} md - Medium: 500px width, standard dialog size
 * @property {string} lg - Large: 600px width, for content-rich dialogs
 * @property {string} xl - Extra large: 800px width, for complex forms
 * @property {string} full - Full screen: 100% viewport width and height
 */
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Animation variants for the Modal component
 * @typedef {'fade' | 'slide-up' | 'slide-down' | 'scale' | 'none'} ModalAnimation
 *
 * @property {string} fade - Fade in/out animation
 * @property {string} slide-up - Slide up from bottom of screen
 * @property {string} slide-down - Slide down from top of screen
 * @property {string} scale - Scale up from center animation
 * @property {string} none - No animation, immediate appearance
 */
export type ModalAnimation =
  | 'fade'
  | 'slide-up'
  | 'slide-down'
  | 'scale'
  | 'none';

/**
 * Modal variant types for different use cases and accessibility requirements
 * @typedef {'default' | 'alert' | 'confirm'} ModalVariant
 *
 * @property {string} default - Standard modal for general content
 * @property {string} alert - Alert dialog for important messages (requires ariaLabel)
 * @property {string} confirm - Confirmation dialog for user decisions (requires ariaLabel)
 */
export type ModalVariant = 'default' | 'alert' | 'confirm';

// ---------- INTERFACES
/**
 * Base properties shared across all modal variants
 * @interface BaseModalProps
 *
 * @property {ReactNode} [children] - Modal content to be displayed
 * @property {ModalSize} [size='md'] - Size variant of the modal
 * @property {string} [className] - Additional CSS classes for the modal container
 * @property {string} [overlayClassName] - Additional CSS classes for the overlay/backdrop
 * @property {boolean} [closeOnOverlayClick=true] - Close modal when overlay is clicked
 * @property {boolean} [closeOnEscape=true] - Close modal when Escape key is pressed
 * @property {boolean} [showCloseButton=true] - Show close button in header
 * @property {ModalAnimation} [animation='fade'] - Animation variant for modal transitions
 * @property {boolean} [preventScroll=true] - Prevent body scroll when modal is open
 * @property {ReactNode} [closeIcon] - Custom close icon component
 * @property {RefObject<HTMLElement>} [initialFocus] - Element to receive focus when modal opens
 * @property {boolean} [returnFocus=true] - Return focus to previously focused element on close
 * @property {function} [onOpenChange] - Callback fired when open state changes
 * @property {function} [onAfterOpen] - Callback fired after modal finishes opening
 * @property {function} [onAfterClose] - Callback fired after modal finishes closing
 * @property {boolean} [loading=false] - Shows loading state in modal
 * @property {boolean} [mobileFullScreen=true] - Uses full screen on mobile devices
 * @property {'none' | 'sm' | 'md' | 'lg'} [backdropBlur='none'] - Backdrop blur intensity
 * @property {string} [maxHeight] - Maximum height constraint for modal content
 * @property {HTMLElement} [portalContainer] - Custom portal container element
 * @property {string} [keyboardShortcut] - Keyboard shortcut to open modal (e.g., 'Ctrl+K')
 */
interface BaseModalProps {
  children?: ReactNode;
  size?: ModalSize;
  className?: string;
  overlayClassName?: string;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  animation?: ModalAnimation;
  preventScroll?: boolean;
  closeIcon?: ReactNode;
  initialFocus?: RefObject<HTMLElement>;
  returnFocus?: boolean;
  onOpenChange?: (open: boolean) => void;
  onAfterOpen?: () => void;
  onAfterClose?: () => void;
  loading?: boolean;
  mobileFullScreen?: boolean;
  backdropBlur?: 'none' | 'sm' | 'md' | 'lg';
  maxHeight?: string;
  portalContainer?: HTMLElement;
  keyboardShortcut?: string;
}

/**
 * Controlled modal props with required open state and close handler
 * @interface ControlledModalProps
 * @extends BaseModalProps
 *
 * @property {boolean} open - Controlled open state of the modal
 * @property {function} onClose - Callback function to close the modal
 * @property {never} [defaultOpen] - Not allowed in controlled mode
 *
 * @example
 * ```tsx
 * // Controlled modal usage
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <Modal
 *   open={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   size="lg"
 *   variant="default"
 * >
 *   <h2>Controlled Modal</h2>
 *   <p>This modal is controlled by parent state.</p>
 * </Modal>
 * ```
 */
interface ControlledModalProps extends BaseModalProps {
  open: boolean;
  onClose: () => void;
  defaultOpen?: never;
}

/**
 * Uncontrolled modal props with optional default state
 * @interface UncontrolledModalProps
 * @extends BaseModalProps
 *
 * @property {never} [open] - Not allowed in uncontrolled mode
 * @property {function} [onClose] - Optional callback when modal closes
 * @property {boolean} [defaultOpen=false] - Initial open state for uncontrolled mode
 *
 * @example
 * ```tsx
 * // Uncontrolled modal usage
 * const modalRef = useRef<ModalHandle>(null);
 *
 * <Modal
 *   defaultOpen={false}
 *   onClose={() => console.log('Modal closed')}
 *   variant="confirm"
 *   ariaLabel="Confirm deletion"
 * >
 *   <p>Are you sure you want to delete this item?</p>
 * </Modal>
 * ```
 */
interface UncontrolledModalProps extends BaseModalProps {
  open?: never;
  onClose?: () => void;
  defaultOpen?: boolean;
}

/**
 * Default modal variant with optional accessibility attributes
 * @interface DefaultModalProps
 *
 * @property {'default'} [variant='default'] - Standard modal variant
 * @property {string} [ariaLabel] - Optional accessibility label
 * @property {string} [ariaDescribedBy] - Optional ID of element describing the modal
 *
 * @example
 * ```tsx
 * // Default modal with optional accessibility
 * <Modal variant="default" ariaLabel="User settings">
 *   <UserSettingsForm />
 * </Modal>
 * ```
 */
interface DefaultModalProps {
  variant?: 'default';
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

/**
 * Alert/Confirm modal variants with required accessibility attributes
 * @interface AccessibleModalProps
 *
 * @property {'alert' | 'confirm'} variant - Accessible modal variant for important dialogs
 * @property {string} ariaLabel - Required accessibility label for screen readers
 * @property {string} [ariaDescribedBy] - Optional ID of element describing the modal
 *
 * @description
 * Alert and confirm modals require ariaLabel for accessibility compliance
 * as they represent critical user interactions and system messages.
 *
 * @example
 * ```tsx
 * // Alert modal with required accessibility
 * <Modal
 *   variant="alert"
 *   ariaLabel="System error occurred"
 *   ariaDescribedBy="error-description"
 * >
 *   <h2>Error</h2>
 *   <p id="error-description">A system error has occurred.</p>
 * </Modal>
 *
 * // Confirm modal with required accessibility
 * <Modal
 *   variant="confirm"
 *   ariaLabel="Confirm account deletion"
 * >
 *   <p>This action cannot be undone.</p>
 * </Modal>
 * ```
 */
interface AccessibleModalProps {
  variant: 'alert' | 'confirm';
  ariaLabel: string;
  ariaDescribedBy?: string;
}

/**
 * Combined modal props using discriminated unions for type safety
 * @typedef {Object} ModalProps
 *
 * @description
 * Modal component properties that combine:
 * - Controlled vs uncontrolled behavior
 * - Default vs accessible variants
 *
 * This ensures type safety by requiring appropriate props based on the chosen variant
 * and control pattern.
 *
 * @example
 * ```tsx
 * // Valid combinations:
 *
 * // Controlled default modal
 * <Modal open={isOpen} onClose={handleClose} variant="default">
 *   Content
 * </Modal>
 *
 * // Uncontrolled alert modal (requires ariaLabel)
 * <Modal defaultOpen variant="alert" ariaLabel="Important message">
 *   Alert content
 * </Modal>
 *
 * // Controlled confirm modal (requires ariaLabel)
 * <Modal open={isOpen} onClose={handleClose} variant="confirm" ariaLabel="Confirm action">
 *   Confirmation content
 * </Modal>
 *
 * // Invalid (will cause TypeScript error):
 * // <Modal variant="alert" /> // Missing ariaLabel
 * // <Modal open={isOpen} /> // Missing onClose for controlled
 * ```
 */
export type ModalProps = (ControlledModalProps | UncontrolledModalProps) &
  (DefaultModalProps | AccessibleModalProps);
