/**
 * @file toast-provider.tsx
 *
 * @version 1.0.0
 * @author FreeChatium
 * @contributors
 * @license MIT
 *
 * @description
 * Context provider for global toast notification management.
 * Provides centralized state management for toast notifications with advanced features
 * including grouping, priority sorting, and lifecycle management.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { createContext, useState, useCallback } from 'react';
import type {
  ToastProps,
  ToastContextValue,
} from '@/app/components/ui/toast/toast.types';
import {
  PRIORITY_VALUES,
  DEFAULT_PRIORITY,
} from '@/app/components/ui/toast/toast.constants';

// ---------- CONTEXT
/**
 * React Context for global toast notification management.
 * Provides access to toast state and management functions throughout the application.
 *
 * @type {React.Context<ToastContextValue | undefined>}
 *
 * @example
 * ```tsx
 * // Accessing context directly (not recommended - use useToastContext hook instead)
 * const toastContext = useContext(ToastContext);
 * if (toastContext) {
 *   toastContext.addToast({ message: "Hello!" });
 * }
 * ```
 *
 * @see ToastProvider
 * @see useToastContext
 */
export const ToastContext = createContext<ToastContextValue | undefined>(
  undefined
);

// ---------- PROVIDER
/**
 * Provider component that wraps the application to enable global toast notification management.
 * This component manages the complete lifecycle of toast notifications including:
 * - Adding new toasts with automatic ID generation
 * - Grouping duplicate toasts by groupKey with count increment
 * - Priority-based sorting (high > normal > low)
 * - Removal of individual toasts
 * - Clearing all toasts
 * - Reordering toasts (for future drag-and-drop functionality)
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage in App.tsx or layout
 * function App() {
 *   return (
 *     <ToastProvider>
 *       <YourAppContent />
 *     </ToastProvider>
 *   );
 * }
 *
 * // With multiple providers
 * function App() {
 *   return (
 *     <ThemeProvider>
 *       <ToastProvider>
 *         <UserProvider>
 *           <RouterProvider>
 *             <YourAppContent />
 *           </RouterProvider>
 *         </UserProvider>
 *       </ToastProvider>
 *     </ThemeProvider>
 *   );
 * }
 * ```
 *
 * @param {Object} props - Component properties
 * @param {React.ReactNode} props.children - Child components that will have access to toast context
 *
 * @returns {JSX.Element} Provider component wrapping children with toast context
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  /**
   * State hook managing all active toast notifications in the application.
   * Each toast is represented as a ToastProps object with unique ID, content, and configuration.
   *
   * @type {[ToastProps[], React.Dispatch<React.SetStateAction<ToastProps[]>>]}
   *
   * @example
   * // Current state value example:
   * [
   *   {
   *     id: "toast-123456789-abc123",
   *     message: "Successfully saved!",
   *     variant: "success",
   *     priority: "normal",
   *     count: 1
   *   },
   *   {
   *     id: "toast-123456790-def456",
   *     message: "Error occurred",
   *     variant: "error",
   *     priority: "high",
   *     count: 1
   *   }
   * ]
   */
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  /**
   * Adds a new toast to the notification stack with advanced features:
   * - Automatic unique ID generation
   * - Grouping of similar toasts using groupKey (increments count instead of duplicate)
   * - Priority-based sorting (high priority toasts appear first)
   * - Preserves existing toast order for same priority levels
   *
   * @param {Omit<ToastProps, 'id'>} toast - Toast configuration without the auto-generated ID
   * @param {React.ReactNode} toast.message - The toast message content (required)
   * @param {ToastVariant} [toast.variant] - Visual variant of the toast
   * @param {number} [toast.duration] - Auto-dismiss duration in milliseconds
   * @param {string} [toast.groupKey] - Key for grouping similar toasts (prevents duplicates)
   * @param {ToastPriority} [toast.priority] - Priority level for sorting (high/normal/low)
   * @param {function} [toast.onUpdate] - Callback fired when grouped toast updates
   * @param {ToastPosition} [toast.position] - Position override for this specific toast
   *
   * @returns {string} The unique auto-generated ID of the created toast
   *
   * @example
   * ```tsx
   * // Basic toast
   * const id = addToast({
   *   message: "Operation completed",
   *   variant: "success"
   * });
   *
   * // Grouped toast (prevents duplicates)
   * const id1 = addToast({
   *   message: "New message received",
   *   groupKey: "messages"
   * });
   * const id2 = addToast({
   *   message: "New message received",
   *   groupKey: "messages"
   * });
   * // Second toast increments count of first instead of creating new toast
   *
   * // High priority toast
   * const id = addToast({
   *   message: "Critical error!",
   *   variant: "error",
   *   priority: "high"
   * });
   * ```
   */
  const addToast = useCallback((toast: Omit<ToastProps, 'id'>): string => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

    setToasts((prev) => {
      // Check for grouping
      if (toast.groupKey) {
        const existingIndex = prev.findIndex(
          (t) => t.groupKey === toast.groupKey
        );
        if (existingIndex !== -1) {
          // Update existing toast count
          const updated = [...prev];
          const existing = updated[existingIndex];
          if (existing) {
            updated[existingIndex] = {
              ...existing,
              count: (existing.count ?? 1) + 1,
              message: toast.message,
            };
            updated[existingIndex]?.onUpdate?.();
          }
          return updated;
        }
      }

      // Add new toast with priority
      const newToast: ToastProps = {
        ...toast,
        id,
        count: 1,
        priority: toast.priority ?? DEFAULT_PRIORITY,
      };

      // Sort by priority
      const updated = [...prev, newToast].sort((a, b) => {
        const aPriority = PRIORITY_VALUES[a.priority ?? DEFAULT_PRIORITY];
        const bPriority = PRIORITY_VALUES[b.priority ?? DEFAULT_PRIORITY];
        return aPriority - bPriority;
      });

      return updated;
    });

    return id;
  }, []);

  /**
   * Removes a specific toast from the notification stack by its unique ID.
   * Typically called when a toast is dismissed by user action or auto-dismiss timer completes.
   *
   * @param {string} id - The unique identifier of the toast to remove
   *
   * @example
   * ```tsx
   * // Remove a specific toast
   * removeToast("toast-123456789-abc123");
   *
   * // Usage in toast component
   * const Toast = ({ id, onDismiss }) => (
   *   <div>
   *     <button onClick={() => removeToast(id)}>Close</button>
   *   </div>
   * );
   * ```
   */
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  /**
   * Clears all active toast notifications from the stack.
   * Useful for resetting the UI state or during application cleanup.
   *
   * @example
   * ```tsx
   * // Clear all toasts
   * clearToasts();
   *
   * // Usage in navigation or page changes
   * const handleNavigate = () => {
   *   clearToasts();
   *   navigateToNewPage();
   * };
   * ```
   */
  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  /**
   * Reorders the toast stack based on the provided array of toast IDs.
   * This enables future features like drag-and-drop reordering of toasts.
   *
   * @param {string[]} order - Array of toast IDs in the desired display order
   *
   * @example
   * ```tsx
   * // Reorder toasts (future drag-and-drop feature)
   * reorderToasts(["toast-3", "toast-1", "toast-2"]);
   *
   * // This would reorder the toasts so toast-3 appears first, then toast-1, then toast-2
   * ```
   */
  const reorderToasts = useCallback((order: string[]) => {
    setToasts((prev) => {
      const ordered = order
        .map((id) => prev.find((t) => t.id === id))
        .filter((t): t is ToastProps => t !== undefined);
      return ordered;
    });
  }, []);

  /**
   * The complete context value object that provides access to toast state and management functions.
   * This object is passed to the ToastContext.Provider and available to all consuming components.
   *
   * @type {ToastContextValue}
   *
   * @property {ToastProps[]} toasts - Array of currently active toast notifications
   * @property {function} addToast - Function to add a new toast notification
   * @property {function} removeToast - Function to remove a specific toast by ID
   * @property {function} clearToasts - Function to remove all active toasts
   * @property {function} reorderToasts - Function to reorder toasts (future feature)
   */
  const value: ToastContextValue = {
    addToast,
    removeToast,
    clearToasts,
    reorderToasts,
    toasts,
  };

  // ---------- RENDER
  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
}
