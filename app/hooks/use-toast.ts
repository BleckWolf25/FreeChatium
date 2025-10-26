/**
 * @file use-toast.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * High-level hook for triggering toast notifications with convenient helper methods.
 * Provides a simplified API for common toast patterns including variant-specific methods
 * and promise-based async operation handling.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { useCallback } from 'react';
import { useToastContext } from '@/app/hooks/use-toast-context';
import type { ToastProps } from '@/app/components/ui/toast/toast.types';

// ---------- HOOK
/**
 * A comprehensive hook for managing toast notifications with a convenient, chainable API.
 * Provides pre-configured methods for different toast variants and advanced features
 * like promise-based async operation tracking.
 *
 * @example
 * ```tsx
 * // In a React component
 * const { toast, success, error, warning, info, promise, remove, clear } = useToast();
 *
 * // Basic toast variants
 * success("Operation completed successfully!");
 * error("Something went wrong!");
 * warning("This action cannot be undone.");
 * info("New message received.");
 *
 * // Generic toast with custom options
 * toast("Custom message", {
 *   duration: 10000,
 *   position: "top-center",
 *   showProgress: false
 * });
 *
 * // Promise-based async operation with automatic state toasts
 * const handleUpload = async (file: File) => {
 *   await promise(
 *     uploadFile(file),
 *     {
 *       loading: "Uploading file...",
 *       success: (data) => `File ${data.fileName} uploaded successfully!`,
 *       error: (err) => `Upload failed: ${err.message}`
 *     }
 *   );
 * };
 *
 * // Manual toast management
 * const toastId = success("This will be removed manually");
 * setTimeout(() => remove(toastId), 2000);
 *
 * // Clear all toasts
 * clear();
 * ```
 *
 * @returns {Object} An object containing toast management functions:
 * @returns {function} toast - Generic toast trigger function
 * @returns {function} success - Pre-configured success variant toast
 * @returns {function} error - Pre-configured error variant toast
 * @returns {function} warning - Pre-configured warning variant toast
 * @returns {function} info - Pre-configured info variant toast
 * @returns {function} promise - Promise wrapper with automatic loading/success/error states
 * @returns {function} remove - Function to remove a specific toast by ID
 * @returns {function} clear - Function to clear all active toasts
 */
export function useToast() {
  const { addToast, removeToast, clearToasts } = useToastContext();

  /**
   * Generic toast trigger function for maximum flexibility.
   * Allows complete customization of toast properties and behavior.
   *
   * @param {React.ReactNode} message - The toast message content (string, JSX, or component)
   * @param {Object} [options] - Optional toast configuration options
   * @param {ToastVariant} [options.variant] - Visual variant of the toast
   * @param {number} [options.duration] - Auto-dismiss duration in milliseconds
   * @param {boolean} [options.showClose] - Whether to show close button
   * @param {boolean} [options.showProgress] - Whether to show progress bar
   * @param {EntranceAnimation} [options.entranceAnimation] - Entrance animation type
   * @param {ToastPosition} [options.position] - Toast position override
   * @param {React.ReactNode} [options.icon] - Custom icon override
   * @param {function} [options.onShow] - Callback when toast becomes visible
   * @param {function} [options.onHide] - Callback when toast starts hiding
   * @param {function} [options.onDismiss] - Callback when toast is fully dismissed
   * @param {function} [options.onBeforeClose] - Callback to conditionally prevent dismissal
   *
   * @returns {string} The unique ID of the created toast (for manual management)
   *
   * @example
   * ```tsx
   * // Simple text toast
   * toast("Hello world!");
   *
   * // Customized toast
   * toast(
   *   <div>
   *     <strong>Custom Toast</strong>
   *     <p>With rich content</p>
   *   </div>,
   *   {
   *     variant: "info",
   *     duration: 10000,
   *     position: "top-center",
   *     onDismiss: () => console.log("Toast dismissed")
   *   }
   * );
   * ```
   */
  const toast = useCallback(
    (
      message: React.ReactNode,
      options?: Partial<Omit<ToastProps, 'id' | 'message'>>
    ) => {
      return addToast({ message, ...options });
    },
    [addToast]
  );

  /**
   * Pre-configured success variant toast for positive feedback and confirmations.
   * Typically used for successful operations, completions, or positive outcomes.
   *
   * @param {React.ReactNode} message - The success message content
   * @param {Object} [options] - Optional toast configuration (excluding variant)
   * @returns {string} The unique ID of the created toast
   *
   * @example
   * ```tsx
   * success("Settings saved successfully!");
   * success("User profile updated", { duration: 3000 });
   * ```
   */
  const success = useCallback(
    (
      message: React.ReactNode,
      options?: Partial<Omit<ToastProps, 'id' | 'message' | 'variant'>>
    ) => {
      return addToast({ message, variant: 'success', ...options });
    },
    [addToast]
  );

  /**
   * Pre-configured error variant toast for error states and failure notifications.
   * Typically used for API errors, validation failures, or unexpected issues.
   *
   * @param {React.ReactNode} message - The error message content
   * @param {Object} [options] - Optional toast configuration (excluding variant)
   * @returns {string} The unique ID of the created toast
   *
   * @example
   * ```tsx
   * error("Failed to save changes. Please try again.");
   * error("Network connection lost", { duration: 0 }); // Persistent until closed
   * ```
   */
  const error = useCallback(
    (
      message: React.ReactNode,
      options?: Partial<Omit<ToastProps, 'id' | 'message' | 'variant'>>
    ) => {
      return addToast({ message, variant: 'error', ...options });
    },
    [addToast]
  );

  /**
   * Pre-configured warning variant toast for cautionary messages and warnings.
   * Typically used for potentially destructive actions or important notices.
   *
   * @param {React.ReactNode} message - The warning message content
   * @param {Object} [options] - Optional toast configuration (excluding variant)
   * @returns {string} The unique ID of the created toast
   *
   * @example
   * ```tsx
   * warning("This action cannot be undone.");
   * warning("Your session will expire in 5 minutes", { duration: 10000 });
   * ```
   */
  const warning = useCallback(
    (
      message: React.ReactNode,
      options?: Partial<Omit<ToastProps, 'id' | 'message' | 'variant'>>
    ) => {
      return addToast({ message, variant: 'warning', ...options });
    },
    [addToast]
  );

  /**
   * Pre-configured info variant toast for informational messages and updates.
   * Typically used for general information, status updates, or neutral notifications.
   *
   * @param {React.ReactNode} message - The info message content
   * @param {Object} [options] - Optional toast configuration (excluding variant)
   * @returns {string} The unique ID of the created toast
   *
   * @example
   * ```tsx
   * info("New message received");
   * info("Your request is being processed", { showProgress: false });
   * ```
   */
  const info = useCallback(
    (
      message: React.ReactNode,
      options?: Partial<Omit<ToastProps, 'id' | 'message' | 'variant'>>
    ) => {
      return addToast({ message, variant: 'info', ...options });
    },
    [addToast]
  );

  /**
   * Promise-based toast handler for async operations with automatic state management.
   * Shows a loading toast while the promise is pending, then automatically replaces it
   * with a success or error toast based on the promise outcome.
   *
   * @template T - The type of the promise resolution value
   * @param {Promise<T>} promise - The promise to track
   * @param {Object} options - Configuration options for each promise state
   * @param {React.ReactNode} options.loading - Message to show while promise is pending
   * @param {React.ReactNode | function} options.success - Message or function for success state
   * @param {React.ReactNode | function} options.error - Message or function for error state
   * @param {Object} [options.loadingOptions] - Additional options for loading toast
   * @param {Object} [options.successOptions] - Additional options for success toast
   * @param {Object} [options.errorOptions] - Additional options for error toast
   * @returns {Promise<T>} The original promise for chaining
   *
   * @example
   * ```tsx
   * // Basic usage with static messages
   * await promise(
   *   fetch('/api/data'),
   *   {
   *     loading: "Loading data...",
   *     success: "Data loaded successfully!",
   *     error: "Failed to load data"
   *   }
   * );
   *
   * // Advanced usage with dynamic messages
   * await promise(
   *   userService.updateProfile(userData),
   *   {
   *     loading: "Updating profile...",
   *     success: (data) => `Profile "${data.username}" updated!`,
   *     error: (err) => `Update failed: ${err.message}`,
   *     loadingOptions: { duration: 0 }, // Persistent until resolved
   *     successOptions: { duration: 5000 },
   *     errorOptions: { duration: 10000 } // Longer duration for errors
   *   }
   * );
   * ```
   */
  const promise = useCallback(
    <T>(
      promise: Promise<T>,
      options: {
        loading: React.ReactNode;
        success: React.ReactNode | ((data: T) => React.ReactNode);
        error: React.ReactNode | ((error: unknown) => React.ReactNode);
        loadingOptions?: Partial<
          Omit<ToastProps, 'id' | 'message' | 'variant'>
        >;
        successOptions?: Partial<
          Omit<ToastProps, 'id' | 'message' | 'variant'>
        >;
        errorOptions?: Partial<Omit<ToastProps, 'id' | 'message' | 'variant'>>;
      }
    ): Promise<T> => {
      const loadingId = addToast({
        message: options.loading,
        variant: 'info',
        duration: 0,
        showClose: false,
        ...options.loadingOptions,
      });

      return promise
        .then((data) => {
          removeToast(loadingId);
          const successMessage =
            typeof options.success === 'function'
              ? options.success(data)
              : options.success;
          addToast({
            message: successMessage,
            variant: 'success',
            ...options.successOptions,
          });
          return data;
        })
        .catch((error) => {
          removeToast(loadingId);
          const errorMessage =
            typeof options.error === 'function'
              ? options.error(error)
              : options.error;
          addToast({
            message: errorMessage,
            variant: 'error',
            ...options.errorOptions,
          });
          throw error;
        });
    },
    [addToast, removeToast]
  );

  return {
    toast,
    success,
    error,
    warning,
    info,
    promise,
    remove: removeToast,
    clear: clearToasts,
  };
}
