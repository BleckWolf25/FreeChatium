/**
 * @file index.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Exports Modal component for easy import.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- EXPORTS
export { Modal } from './modal';
export { ModalHeader } from './modal-header';
export { ModalBody } from './modal-body';
export { ModalFooter } from './modal-footer';
export {
  SIZE_CLASSES,
  ANIMATION_CONFIGS,
  BACKDROP_BLUR_CLASSES,
} from './modal.constants';
export type {
  ModalProps,
  ModalSize,
  ModalAnimation,
  ModalVariant,
} from './modal.types';
export type { ModalHeaderProps } from './modal-header';
export type { ModalBodyProps } from './modal-body';
export type { ModalFooterProps } from './modal-footer';
