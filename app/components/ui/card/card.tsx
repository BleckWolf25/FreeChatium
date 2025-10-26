/**
 * @file card.tsx
 *
 * @version 1.0.0
 * @author mmesquita23
 * @contributors
 * @license MIT
 *
 * @description
 * Card UI element.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import { clsx } from 'clsx';
import { forwardRef, memo } from 'react';
import type { CardProps } from './card.types';
import {
  VARIANT_CLASSES,
  SIZE_CLASSES,
  ANIMATION_CLASSES,
} from './card.constants';
import { Skeleton } from '../skeleton';

// ---------- COMPONENT
/**
 * A flexible Card component with multiple visual variants and sizes.
 * Provides a container for content with consistent styling, theming, smooth animations, and optimized performance.
 *
 * @component
 * @example
 * ```tsx
 * // Card básico com sombras automáticas para light/dark mode
 * <Card>
 *   <h3>Título do Card</h3>
 *   <p>Conteúdo com sombras consistentes em ambos os temas.</p>
 * </Card>
 *
 * // Card outlined com borda
 * <Card variant="outlined">
 *   Card com borda e fundo transparente
 * </Card>
 *
 * // Card elevado com sombra mais forte
 * <Card variant="elevated">
 *   Card destacado com sombra elevada
 * </Card>
 *
 * // Card clicável com efeitos de hover
 * <Card variant="clickable" onClick={handleClick}>
 *   Card interativo com efeitos visuais
 * </Card>
 *
 * // Card with responsive design and layout constraints
 * <Card size="md" maxWidth="max-w-sm" height="h-64">
 *   Responsive card with fixed dimensions
 * </Card>
 *
 * // Loading card
 * <Card loading />
 *
 * // Card with custom border radius and animation
 * <Card borderRadius="rounded-xl" animation="fade-in">
 *   Custom styled card
 * </Card>
 * ```
 *
 * @param {ReactNode} children - Card content
 * @param {CardVariant} [variant='default'] - Visual style variant
 * @param {CardSize} [size='md'] - Size variant affecting padding (responsive)
 * @param {string} [className] - Additional CSS classes
 * @param {'div' | 'section' | 'article'} [as='div'] - HTML element to render as
 * @param {string} [id] - HTML id attribute
 * @param {string} [role] - ARIA role attribute
 * @param {string} [ariaLabelledBy] - ID of element that labels the card
 * @param {string} [ariaDescribedBy] - ID of element that describes the card
 * @param {boolean} [disabled=false] - Disables card interaction
 * @param {function} [onClick] - Click event handler for clickable cards
 * @param {string} [href] - URL for clickable cards rendered as links
 * @param {string} [maxWidth] - Maximum width class (e.g., 'max-w-sm')
 * @param {string} [height] - Fixed height class (e.g., 'h-64')
 * @param {boolean} [loading=false] - Shows skeleton loading state
 * @param {string} [borderRadius='rounded-lg'] - Custom border radius class
 * @param {CardAnimation} [animation='none'] - Entrance animation variant
 *
 * @returns {JSX.Element} Card element with applied styles, animations, and memoized rendering
 */
export const Card = memo(
  forwardRef<HTMLElement, CardProps>(function Card(
    {
      children,
      variant = 'default',
      size = 'md',
      className,
      as: asProp = 'div',
      id,
      role,
      ariaLabelledBy,
      ariaDescribedBy,
      disabled = false,
      onClick,
      href,
      maxWidth,
      height,
      loading = false,
      borderRadius = 'rounded-lg',
      animation = 'none',
    },
    ref
  ) {
    const Component = href ? 'a' : asProp;
    const isClickable = variant === 'clickable' || !!onClick || !!href;

    // ---------- RENDER
    if (loading) {
      return (
        <Skeleton
          preset="card"
          className={clsx(
            borderRadius,
            maxWidth,
            height,
            ANIMATION_CLASSES[animation],
            className
          )}
        />
      );
    }

    return (
      <Component
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={ref as any}
        id={id}
        role={role}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        href={href}
        onClick={isClickable ? onClick : undefined}
        className={clsx(
          borderRadius,
          'transition-all duration-200 ease-in-out',
          'focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
          disabled && 'card-disabled',
          maxWidth,
          height,
          ANIMATION_CLASSES[animation],
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
      >
        {children}
      </Component>
    );
  })
);
