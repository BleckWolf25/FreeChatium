/**
 * @file use-modal.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Custom hook for modal state management.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { useState, useCallback } from 'react';

// ---------- INTERFACE
/**
 * Return type for the useModal hook
 * @interface UseModalReturn
 *
 * @property {boolean} isOpen - Current open state of the modal
 * @property {function} open - Function to open the modal
 * @property {function} close - Function to close the modal
 * @property {function} toggle - Function to toggle the modal state
 */
interface UseModalReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

// ---------- HOOK
/**
 * Custom hook for managing modal state with simple open/close/toggle functionality
 *
 * @hook
 * @description
 * Provides a simple and reusable way to manage modal state in React components.
 * Returns the current state and control functions to open, close, and toggle the modal.
 *
 * @example
 * ```tsx
 * // Basic usage
 * function MyComponent() {
 *   const { isOpen, open, close, toggle } = useModal();
 *
 *   return (
 *     <div>
 *       <Button onClick={open}>Open Modal</Button>
 *       <Modal open={isOpen} onClose={close}>
 *         <p>Modal Content</p>
 *       </Modal>
 *     </div>
 *   );
 * }
 *
 * // With default open state
 * function PreOpenedModal() {
 *   const { isOpen, close } = useModal(true);
 *
 *   return (
 *     <Modal open={isOpen} onClose={close}>
 *       <p>This modal starts open</p>
 *     </Modal>
 *   );
 * }
 *
 * // Using toggle for a show/hide button
 * function ToggleExample() {
 *   const { isOpen, toggle } = useModal();
 *
 *   return (
 *     <div>
 *       <Button onClick={toggle}>
 *         {isOpen ? 'Hide' : 'Show'} Details
 *       </Button>
 *       <Modal open={isOpen} onClose={toggle}>
 *         <p>Detailed information</p>
 *       </Modal>
 *     </div>
 *   );
 * }
 *
 * // Multiple modals in one component
 * function MultipleModals() {
 *   const modal1 = useModal();
 *   const modal2 = useModal();
 *
 *   return (
 *     <div>
 *       <Button onClick={modal1.open}>Open First</Button>
 *       <Button onClick={modal2.open}>Open Second</Button>
 *
 *       <Modal open={modal1.isOpen} onClose={modal1.close}>
 *         <p>First Modal</p>
 *       </Modal>
 *
 *       <Modal open={modal2.isOpen} onClose={modal2.close}>
 *         <p>Second Modal</p>
 *       </Modal>
 *     </div>
 *   );
 * }
 * ```
 *
 * @param {boolean} [defaultOpen=false] - Initial open state of the modal
 *
 * @returns {UseModalReturn} Object containing modal state and control functions
 * @returns {boolean} returns.isOpen - Current open state of the modal
 * @returns {function} returns.open - Function to open the modal
 * @returns {function} returns.close - Function to close the modal
 * @returns {function} returns.toggle - Function to toggle the modal state
 */
export function useModal(defaultOpen = false): UseModalReturn {
  /**
   * Modal open state
   * @type {[boolean, Function]}
   */
  const [isOpen, setIsOpen] = useState(defaultOpen);

  /**
   * Opens the modal
   * @type {function}
   */
  const open = useCallback(() => setIsOpen(true), []);

  /**
   * Closes the modal
   * @type {function}
   */
  const close = useCallback(() => setIsOpen(false), []);

  /**
   * Toggles the modal state between open and closed
   * @type {function}
   */
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return { isOpen, open, close, toggle };
}
