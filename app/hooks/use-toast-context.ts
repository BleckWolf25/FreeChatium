/**
 * @file use-toast-context.ts
 *
 * @version 1.0.0
 * @author FreeChatium
 * @contributors
 * @license MIT
 *
 * @description
 * Custom hook to access the toast context with proper type safety and error handling.
 * Provides access to toast management functions and state from the ToastProvider.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { useContext } from 'react';
import { ToastContext } from '@/app/providers/toast-provider';
import type { ToastContextValue } from '@/app/components/ui/toast/toast.types';

// ---------- HOOK
/**
 * Custom React hook to access the toast context with proper type safety and error boundaries.
 * This hook provides access to all toast management functions including adding, removing,
 * and clearing toasts, as well as accessing the current toast state.
 *
 * @example
 * ```tsx
 * // Basic usage in a component
 * const { addToast, removeToast, clearToasts, toasts } = useToastContext();
 *
 * // Adding a toast
 * const toastId = addToast({
 *   message: "Operation completed successfully",
 *   variant: "success",
 *   duration: 5000
 * });
 *
 * // Removing a specific toast
 * removeToast(toastId);
 *
 * // Clearing all toasts
 * clearToasts();
 * ```
 *
 * @throws {Error} When used outside of a ToastProvider component
 * @returns {ToastContextValue} The toast context value containing:
 * @returns {ToastProps[]} toasts - Array of currently active toast objects
 * @returns {function} addToast - Function to add a new toast notification
 * @returns {function} removeToast - Function to remove a toast by its ID
 * @returns {function} clearToasts - Function to remove all active toasts
 * @returns {function} reorderToasts - Function to reorder toasts (future feature)
 *
 * @see ToastProvider
 * @see ToastContextValue
 */
export function useToastContext(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastContext must be used within ToastProvider');
  }
  return context;
}
