/**
 * @file input-group.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Input group component for combining multiple inputs.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { clsx } from 'clsx';
import type { InputGroupProps } from './input.types';

// ---------- COMPONENT
/**
 * A container component for grouping multiple input-related elements together
 * with consistent styling and seamless visual integration.
 *
 * @component
 * @example
 * ```tsx
 * // Basic input group with button
 * <InputGroup>
 *   <Input placeholder="Enter your email" />
 *   <Button variant="primary">Subscribe</Button>
 * </InputGroup>
 *
 * // Multiple inputs in a group
 * <InputGroup>
 *   <Input placeholder="First name" />
 *   <Input placeholder="Last name" />
 * </InputGroup>
 *
 * // Input with prefix/suffix
 * <InputGroup>
 *   <span className="px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg flex items-center text-sm">
 *     https://
 *   </span>
 *   <Input className="rounded-l-none" placeholder="example.com" />
 * </InputGroup>
 *
 * // With custom styling
 * <InputGroup className="w-full max-w-md">
 *   <Input placeholder="Search products..." />
 *   <Button variant="primary" iconOnly ariaLabel="Search">
 *     <SearchIcon />
 *   </Button>
 * </InputGroup>
 * ```
 *
 * @param {React.ReactNode} children - Input elements to group together (Input, Button, icons, etc.)
 * @param {string} [className] - Additional CSS classes for custom styling
 *
 * @returns {JSX.Element} Flex container with grouped input elements
 */
export function InputGroup({ children, className }: InputGroupProps) {
  // ---------- RENDER
  return (
    <div className={clsx('flex items-stretch gap-0', className)}>
      {children}
    </div>
  );
}
