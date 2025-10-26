/**
 * @file toast.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * TypeScript type definitions for Toast component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- TYPES
/**
 * Visual variants for toast notifications
 * @typedef {'default' | 'success' | 'error' | 'warning' | 'info'} ToastVariant
 *
 * @property {string} default - Neutral informational toast
 * @property {string} success - Success state with positive confirmation
 * @property {string} error - Error state for failure messages
 * @property {string} warning - Warning state for cautionary messages
 * @property {string} info - Informational state for general updates
 */
export type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info';

/**
 * Progress bar visual styles
 * @typedef {'solid' | 'gradient' | 'striped'} ToastProgressVariant
 *
 * @property {string} solid - Solid color progress bar
 * @property {string} gradient - Gradient color progress bar
 * @property {string} striped - Striped pattern progress bar
 */
export type ToastProgressVariant = 'solid' | 'gradient' | 'striped';

/**
 * Entrance animation types for toast appearance
 * @typedef {'slide' | 'bounce' | 'fade' | 'scale'} ToastEntranceAnimation
 *
 * @property {string} slide - Slide in from the side animation
 * @property {string} bounce - Bounce in animation with spring effect
 * @property {string} fade - Fade in animation
 * @property {string} scale - Scale up animation
 */
export type ToastEntranceAnimation = 'slide' | 'bounce' | 'fade' | 'scale';

/**
 * Priority levels for toast ordering and display
 * @typedef {'high' | 'normal' | 'low'} ToastPriority
 *
 * @property {string} high - High priority (shown first, stays longer)
 * @property {string} normal - Normal priority (default)
 * @property {string} low - Low priority (shown last, shorter duration)
 */
export type ToastPriority = 'high' | 'normal' | 'low';

/**
 * Screen positions for toast containers
 * @typedef {'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'} ToastPosition
 *
 * @property {string} top-left - Top left corner of screen
 * @property {string} top-center - Top center of screen
 * @property {string} top-right - Top right corner of screen (default)
 * @property {string} bottom-left - Bottom left corner of screen
 * @property {string} bottom-center - Bottom center of screen
 * @property {string} bottom-right - Bottom right corner of screen
 */
export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

// ---------- INTERFACES
/**
 * Properties for individual toast notifications
 * @interface ToastProps
 *
 * @property {string} id - Unique identifier for the toast
 * @property {React.ReactNode} message - Toast message content (supports ReactNode for rich content)
 * @property {ToastVariant} [variant='default'] - Visual variant of the toast
 * @property {number} [duration=5000] - Duration in milliseconds before auto-dismiss (0 = no auto-dismiss)
 * @property {boolean} [showClose=true] - Show close button
 * @property {boolean} [showProgress=true] - Show progress bar
 * @property {ToastProgressVariant} [progressVariant='solid'] - Progress bar variant
 * @property {ToastEntranceAnimation} [entranceAnimation='slide'] - Entrance animation type
 * @property {React.ReactNode} [icon] - Custom icon to override default variant icon
 * @property {string} [groupKey] - Group key for collapsing duplicate toasts
 * @property {number} [count] - Count of grouped toasts
 * @property {ToastPosition} [position] - Position override for this specific toast
 * @property {ToastPriority} [priority='normal'] - Priority level (affects order in queue)
 * @property {boolean} [expandable=false] - Enable expandable content with truncation
 * @property {number} [maxLines=3] - Max lines before truncation (when expandable)
 * @property {HTMLElement} [anchorElement] - Anchor element to position toast relative to
 * @property {function} [onShow] - Callback when toast is shown
 * @property {function} [onHide] - Callback when toast is hidden
 * @property {function} [onUpdate] - Callback when toast is updated
 * @property {function} [onBeforeClose] - Callback before close (return false to prevent)
 * @property {function} [onDismiss] - Callback when toast is dismissed
 * @property {string} [className] - Additional CSS classes
 * @property {string} [ariaLabel] - ARIA label for accessibility
 *
 * @example
 * ```tsx
 * // Basic toast
 * const basicToast: ToastProps = {
 *   id: '1',
 *   message: 'Operation completed successfully',
 *   variant: 'success',
 *   duration: 5000
 * };
 *
 * // Toast with custom icon and grouping
 * const groupedToast: ToastProps = {
 *   id: '2',
 *   message: '3 new messages',
 *   groupKey: 'messages',
 *   count: 3,
 *   icon: <MailIcon />,
 *   expandable: true,
 *   maxLines: 2
 * };
 *
 * // Persistent high-priority toast
 * const importantToast: ToastProps = {
 *   id: '3',
 *   message: 'System maintenance in progress',
 *   variant: 'warning',
 *   duration: 0, // No auto-dismiss
 *   priority: 'high',
 *   showClose: false,
 *   onBeforeClose: () => confirm('Are you sure you want to dismiss this warning?')
 * };
 * ```
 */
export interface ToastProps {
  id: string;
  message: React.ReactNode;
  variant?: ToastVariant | undefined;
  duration?: number | undefined;
  showClose?: boolean | undefined;
  showProgress?: boolean | undefined;
  progressVariant?: ToastProgressVariant | undefined;
  entranceAnimation?: ToastEntranceAnimation | undefined;
  icon?: React.ReactNode;
  groupKey?: string | undefined;
  count?: number | undefined;
  position?: ToastPosition | undefined;
  priority?: ToastPriority | undefined;
  expandable?: boolean | undefined;
  maxLines?: number | undefined;
  anchorElement?: HTMLElement | null | undefined;
  onShow?: (() => void) | undefined;
  onHide?: (() => void) | undefined;
  onUpdate?: (() => void) | undefined;
  onBeforeClose?: (() => boolean | void) | undefined;
  onDismiss?: (() => void) | undefined;
  className?: string | undefined;
  ariaLabel?: string | undefined;
}

/**
 * Properties for toast container component
 * @interface ToastContainerProps
 *
 * @property {ToastPosition} [position='top-right'] - Position of toast container
 * @property {number} [maxToasts=5] - Maximum number of toasts to display
 * @property {number} [gap=12] - Gap between toasts in pixels
 * @property {boolean} [enableReorder=false] - Enable drag to reorder
 *
 * @example
 * ```tsx
 * // Toast container at bottom center
 * <ToastContainer
 *   position="bottom-center"
 *   maxToasts={3}
 *   gap={16}
 *   enableReorder
 * />
 *
 * // Multiple containers for different positions
 * <ToastContainer position="top-left" maxToasts={2} />
 * <ToastContainer position="top-right" maxToasts={3} />
 * ```
 */
export interface ToastContainerProps {
  position?: ToastPosition;
  maxToasts?: number;
  gap?: number;
  enableReorder?: boolean;
}

/**
 * Context value for toast management
 * @interface ToastContextValue
 *
 * @property {function} addToast - Add a new toast
 * @property {function} removeToast - Remove a toast by id
 * @property {function} clearToasts - Clear all toasts
 * @property {function} [reorderToasts] - Reorder toasts by id array
 * @property {ToastProps[]} toasts - Current toasts
 *
 * @example
 * ```tsx
 * // Using toast context in components
 * const { addToast, removeToast, clearToasts } = useToast();
 *
 * // Adding a toast
 * const handleSuccess = () => {
 *   addToast({
 *     message: 'Settings saved successfully',
 *     variant: 'success',
 *     duration: 3000
 *   });
 * };
 *
 * // Removing a specific toast
 * const handleDismiss = (toastId: string) => {
 *   removeToast(toastId);
 * };
 *
 * // Clearing all toasts
 * const handleClearAll = () => {
 *   clearToasts();
 * };
 * ```
 */
export interface ToastContextValue {
  addToast: (toast: Omit<ToastProps, 'id'>) => string;
  removeToast: (id: string) => void;
  clearToasts: () => void;
  reorderToasts?: (order: string[]) => void;
  toasts: ToastProps[];
}
