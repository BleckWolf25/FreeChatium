/**
 * @file modal-body.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal body sub-component.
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
 * Properties for the ModalBody component
 * @interface ModalBodyProps
 *
 * @property {ReactNode} [children] - Main content of the modal
 * @property {string} [className] - Additional CSS classes for custom styling
 */
export interface ModalBodyProps {
  children?: ReactNode;
  className?: string;
}

// ---------- COMPONENT
/**
 * Body section for Modal component, designed to hold the main content
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage with text content
 * <Modal open={isOpen} onClose={handleClose}>
 *   <ModalBody>
 *     <p>This is the main content of the modal.</p>
 *   </ModalBody>
 * </Modal>
 *
 * // With form content
 * <ModalBody>
 *   <form className="space-y-4">
 *     <div>
 *       <label htmlFor="name">Name</label>
 *       <input id="name" type="text" />
 *     </div>
 *     <div>
 *       <label htmlFor="email">Email</label>
 *       <input id="email" type="email" />
 *     </div>
 *   </form>
 * </ModalBody>
 *
 * // With custom styling and scrollable content
 * <ModalBody className="max-h-96 overflow-y-auto">
 *   <div className="space-y-4">
 *     {Array.from({ length: 20 }).map((_, i) => (
 *       <p key={i}>Scrollable content item {i + 1}</p>
 *     ))}
 *   </div>
 * </ModalBody>
 *
 * // With complex layout
 * <ModalBody className="grid grid-cols-2 gap-4">
 *   <div>Left column content</div>
 *   <div>Right column content</div>
 * </ModalBody>
 * ```
 *
 * @param {ModalBodyProps} props - Component properties
 * @param {ReactNode} [props.children] - Main content of the modal
 * @param {string} [props.className] - Additional CSS classes for custom styling
 *
 * @returns {JSX.Element} Modal body container with proper padding and styling
 */
export function ModalBody({ children, className }: ModalBodyProps) {
  return <div className={clsx('px-6 py-4', className)}>{children}</div>;
}
