/**
 * @file card-footer.tsx
 *
 * @version 1.0.0
 * @author mmesquita23
 * @contributors
 * @license MIT
 *
 * @description
 * CardFooter sub-component for structured card layouts.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import { clsx } from 'clsx';
import { forwardRef, memo } from 'react';
import type { CardFooterProps } from './card.types';

// ---------- EXPORTS
export type { CardFooterProps } from './card.types';

// ---------- COMPONENT

// ---------- COMPONENT
/**
 * CardFooter component for card actions and secondary content.
 * Provides consistent spacing and layout for card footers.
 *
 * @component
 * @example
 * ```tsx
 * <Card>
 *   <CardHeader>Title</CardHeader>
 *   <CardBody>Content</CardBody>
 *   <CardFooter>
 *     <Button>Action</Button>
 *   </CardFooter>
 * </Card>
 * ```
 *
 * @param {ReactNode} children - Footer content (buttons, links, etc.)
 * @param {string} [className] - Additional CSS classes
 *
 * @returns {JSX.Element} Footer element with flex layout and memoized rendering
 */
export const CardFooter = memo(
  forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
    { children, className },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={clsx('flex items-center justify-end gap-2', className)}
      >
        {children}
      </div>
    );
  })
);
