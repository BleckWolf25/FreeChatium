/**
 * @file card-body.tsx
 *
 * @version 1.0.0
 * @author mmesquita23
 * @contributors
 * @license MIT
 *
 * @description
 * CardBody sub-component for structured card layouts.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import { clsx } from 'clsx';
import { forwardRef, memo } from 'react';
import type { CardBodyProps } from './card.types';

// ---------- EXPORTS
export type { CardBodyProps } from './card.types';

// ---------- COMPONENT

// ---------- COMPONENT
/**
 * CardBody component for main card content.
 * Provides consistent spacing for card body text and elements.
 *
 * @component
 * @example
 * ```tsx
 * <Card>
 *   <CardHeader>Title</CardHeader>
 *   <CardBody>
 *     <p>Main content goes here.</p>
 *   </CardBody>
 *   <CardFooter>Actions</CardFooter>
 * </Card>
 * ```
 *
 * @param {ReactNode} children - Body content
 * @param {string} [className] - Additional CSS classes
 *
 * @returns {JSX.Element} Body element with padding and memoized rendering
 */
export const CardBody = memo(
  forwardRef<HTMLDivElement, CardBodyProps>(function CardBody(
    { children, className },
    ref
  ) {
    return (
      <div ref={ref} className={clsx('flex-1', className)}>
        {children}
      </div>
    );
  })
);
