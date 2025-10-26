/**
 * @file index.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Exports Toast component for easy import.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- EXPORTS
export { Toast } from './toast';
export { ToastContainer } from './toast-container';

export type {
  ToastProps,
  ToastContainerProps,
  ToastContextValue,
  ToastVariant,
  ToastPosition,
  ToastProgressVariant,
  ToastEntranceAnimation,
  ToastPriority,
} from './toast.types';

export {
  VARIANT_CLASSES,
  VARIANT_ICON_CLASSES,
  VARIANT_PROGRESS_CLASSES,
  VARIANT_ICONS,
  POSITION_CLASSES,
  PROGRESS_VARIANT_CLASSES,
  ENTRANCE_ANIMATION_CONFIGS,
  PRIORITY_VALUES,
  DEFAULT_DURATION,
  DEFAULT_POSITION,
  DEFAULT_MAX_TOASTS,
  DEFAULT_GAP,
  DEFAULT_ENTRANCE_ANIMATION,
  DEFAULT_PRIORITY,
  DEFAULT_MAX_LINES,
  SWIPE_DISMISS_THRESHOLD,
} from './toast.constants';
