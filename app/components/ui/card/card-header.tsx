/**
 * @file card-header.tsx
 *
 * @version 1.0.0
 * @author mmesquita23
 * @contributors
 * @license MIT
 *
 * @description
 * CardHeader sub-component for structured card layouts.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import { clsx } from 'clsx';
import { forwardRef, memo } from 'react';
import type { CardHeaderProps } from './card.types';

// ---------- EXPORTS
export type { CardHeaderProps } from './card.types';

// ---------- COMPONENT

// ---------- COMPONENT
/**
 * CardHeader component for card title and icon sections.
 * Provides consistent spacing and layout for card headers.
 *
 * @component
 * @example
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <h3>Card Title</h3>
 *     <Icon />
 *   </CardHeader>
 *   <CardBody>Content</CardBody>
 * </Card>
 * ```
 *
 * @param {ReactNode} children - Header content (title, icons, etc.)
 * @param {string} [className] - Additional CSS classes
 *
 * @returns {JSX.Element} Header element with flex layout and memoized rendering
 */
export const CardHeader = memo(
  forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
    { children, className },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={clsx('flex items-center justify-between', className)}
      >
        {children}
      </div>
    );
  })
);
