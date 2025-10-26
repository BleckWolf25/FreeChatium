/**
 * @file modal-footer.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal footer sub-component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { clsx } from 'clsx';
import type { ReactNode } from 'react';

// ---------- TYPES
/**
 * Properties for the ModalFooter component
 * @interface ModalFooterProps
 *
 * @property {ReactNode} [children] - Footer content, typically action buttons
 * @property {string} [className] - Additional CSS classes for custom styling
 */
export interface ModalFooterProps {
  children?: ReactNode;
  className?: string;
}

// ---------- COMPONENT
/**
 * Footer section for Modal component, designed to hold action buttons and controls
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage with action buttons
 * <Modal open={isOpen} onClose={handleClose}>
 *   <ModalBody>
 *     <p>Are you sure you want to delete this item?</p>
 *   </ModalBody>
 *   <ModalFooter>
 *     <Button variant="outline" onClick={handleClose}>
 *       Cancel
 *     </Button>
 *     <Button variant="destructive" onClick={handleDelete}>
 *       Delete
 *     </Button>
 *   </ModalFooter>
 * </Modal>
 *
 * // Multiple button groups
 * <ModalFooter className="justify-between">
 *   <div className="flex gap-2">
 *     <Button variant="ghost">Back</Button>
 *   </div>
 *   <div className="flex gap-2">
 *     <Button variant="outline">Save Draft</Button>
 *     <Button variant="primary">Publish</Button>
 *   </div>
 * </ModalFooter>
 *
 * // With custom styling
 * <ModalFooter className="bg-gray-50 border-t">
 *   <Button>Custom Styled Footer</Button>
 * </ModalFooter>
 * ```
 *
 * @param {ModalFooterProps} props - Component properties
 * @param {ReactNode} [props.children] - Footer content, typically action buttons
 * @param {string} [props.className] - Additional CSS classes for custom styling
 *
 * @returns {JSX.Element} Modal footer container with proper spacing and alignment
 */
export function ModalFooter({ children, className }: ModalFooterProps) {
  return (
    <div className={clsx('flex justify-end gap-2 px-6 pt-4 pb-6', className)}>
      {children}
    </div>
  );
}
