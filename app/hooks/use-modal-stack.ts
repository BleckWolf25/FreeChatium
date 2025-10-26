/**
 * @file use-modal-stack.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal stack management for handling multiple modals.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { useEffect, useMemo } from 'react';

// ---------- TYPES
/**
 * Global stack of modal IDs to manage z-index ordering
 * @type {string[]}
 */
let modalStack: string[] = [];

// ---------- CONSTANTS
/**
 * Base z-index for the first modal in the stack
 * @constant {number}
 */
const BASE_Z_INDEX = 50;

// ---------- HOOK
/**
 * Manages modal stacking order and z-index calculation for multiple overlapping modals
 *
 * @hook
 * @description
 * This hook provides z-index management for modal components to ensure proper
 * stacking order when multiple modals are open simultaneously. Each modal
 * receives a progressively higher z-index based on its position in the stack.
 *
 * @example
 * ```tsx
 * // Basic usage in modal component
 * function MyModal({ open, id }) {
 *   const zIndex = useModalStack(open, id);
 *
 *   return (
 *     <div style={{ zIndex }}>
 *       Modal content
 *     </div>
 *   );
 * }
 *
 * // With multiple modals
 * function App() {
 *   return (
 *     <>
 *       <ModalA /> {/* z-index: 50 * /}
 *       <ModalB /> {/* z-index: 60 * /}
 *       <ModalC /> {/* z-index: 70 * /}
 *     </>
 *   );
 * }
 * ```
 *
 * @param {boolean} open - Whether the modal is currently open
 * @param {string} id - Unique identifier for the modal instance
 *
 * @returns {number} Calculated z-index for the modal based on stack position
 *
 * @see {@link getTopModalId} for retrieving the top modal in the stack
 */
export function useModalStack(open: boolean, id: string): number {
  /**
   * Effect to manage modal stack when modal opens/closes
   */
  useEffect(() => {
    if (open && !modalStack.includes(id)) {
      modalStack.push(id);
    }
    return () => {
      modalStack = modalStack.filter((modalId) => modalId !== id);
    };
  }, [open, id]);

  /**
   * Memoized z-index calculation based on modal's position in stack
   * @type {number}
   */
  return useMemo(() => {
    const index = modalStack.indexOf(id);
    return index >= 0 ? BASE_Z_INDEX + index * 10 : BASE_Z_INDEX;
  }, [id]);
}

/**
 * Retrieves the ID of the topmost modal in the current stack
 *
 * @function
 * @description
 * This utility function returns the ID of the modal that is currently on top
 * of the stack (most recently opened). Useful for determining which modal
 * should handle escape key presses or other global interactions.
 *
 * @example
 * ```tsx
 * // Handling escape key for top modal only
 * useEffect(() => {
 *   const handleEscape = (event: KeyboardEvent) => {
 *     if (event.key === 'Escape' && getTopModalId() === modalId) {
 *       onClose();
 *     }
 *   };
 *
 *   document.addEventListener('keydown', handleEscape);
 *   return () => document.removeEventListener('keydown', handleEscape);
 * }, [modalId, onClose]);
 *
 * // Conditional rendering based on stack position
 * const isTopModal = getTopModalId() === modalId;
 * ```
 *
 * @returns {string | undefined} ID of the top modal in the stack, or undefined if stack is empty
 */
export function getTopModalId(): string | undefined {
  return modalStack[modalStack.length - 1];
}
