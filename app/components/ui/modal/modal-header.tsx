/**
 * @file modal-header.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal header sub-component.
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
 * Properties for the ModalHeader component
 * @interface ModalHeaderProps
 *
 * @property {ReactNode} [children] - Header content, typically title and optional close button
 * @property {string} [className] - Additional CSS classes for custom styling
 */
export interface ModalHeaderProps {
  children?: ReactNode;
  className?: string;
}

// ---------- COMPONENT
/**
 * Header section for Modal component, designed to hold the title and optional close button
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage with title
 * <Modal open={isOpen} onClose={handleClose}>
 *   <ModalHeader>
 *     <h2 className="text-lg font-semibold">Modal Title</h2>
 *   </ModalHeader>
 * </Modal>
 *
 * // With close button and title
 * <ModalHeader>
 *   <div className="flex items-center justify-between">
 *     <h2 className="text-xl font-bold">Edit Profile</h2>
 *     <button onClick={onClose} aria-label="Close modal">
 *       <XIcon className="w-5 h-5" />
 *     </button>
 *   </div>
 * </ModalHeader>
 *
 * // With description and custom styling
 * <ModalHeader className="border-b border-gray-200">
 *   <div>
 *     <h2 className="text-lg font-semibold">Settings</h2>
 *     <p className="text-sm text-gray-600 mt-1">
 *       Configure your application preferences
 *     </p>
 *   </div>
 * </ModalHeader>
 *
 * // With icon and title
 * <ModalHeader>
 *   <div className="flex items-center gap-3">
 *     <SettingsIcon className="w-6 h-6 text-blue-500" />
 *     <h2 className="text-lg font-semibold">Application Settings</h2>
 *   </div>
 * </ModalHeader>
 * ```
 *
 * @param {ModalHeaderProps} props - Component properties
 * @param {ReactNode} [props.children] - Header content, typically title and optional close button
 * @param {string} [props.className] - Additional CSS classes for custom styling
 *
 * @returns {JSX.Element} Modal header container with proper padding and styling
 */
export function ModalHeader({ children, className }: ModalHeaderProps) {
  return <div className={clsx('px-6 pt-6 pb-4', className)}>{children}</div>;
}
