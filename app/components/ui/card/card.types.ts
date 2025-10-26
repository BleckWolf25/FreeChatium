/**
 * @file card.types.ts
 *
 * @version 1.0.0
 * @author mmesquita23
 * @contributors
 * @license MIT
 *
 * @description
 * Card component types.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import type { ReactNode } from 'react';

// ---------- TYPES
/**
 * Visual style variants for the Card component
 * @typedef {'default' | 'outlined' | 'elevated' | 'clickable'} CardVariant
 *
 * @property {string} default - Default card with subtle shadow
 * @property {string} outlined - Card with border and transparent background
 * @property {string} elevated - Card with prominent shadow for emphasis
 * @property {string} clickable - Interactive card with pointer cursor and enhanced hover effects
 */
export type CardVariant = 'default' | 'outlined' | 'elevated' | 'clickable';

/**
 * Size variants for the Card component
 * @typedef {'sm' | 'md' | 'lg'} CardSize
 *
 * @property {string} sm - Small: compact padding
 * @property {string} md - Medium: standard padding
 * @property {string} lg - Large: generous padding
 */
export type CardSize = 'sm' | 'md' | 'lg';

/**
 * Entrance animation variants for the Card component
 * @typedef {'none' | 'fade-in' | 'slide-up' | 'slide-down' | 'scale-in'} CardAnimation
 *
 * @property {string} none - No entrance animation
 * @property {string} fade-in - Fade in from transparent
 * @property {string} slide-up - Slide up from bottom
 * @property {string} slide-down - Slide down from top
 * @property {string} scale-in - Scale in from smaller size
 */
export type CardAnimation =
  | 'none'
  | 'fade-in'
  | 'slide-up'
  | 'slide-down'
  | 'scale-in';

// ---------- INTERFACES
/**
 * Main properties for the Card component
 * @interface CardProps
 *
 * @property {ReactNode} [children] - Card content or child elements
 * @property {CardVariant} [variant='default'] - Visual style variant
 * @property {CardSize} [size='md'] - Size variant affecting padding
 * @property {string} [className] - Additional CSS classes to apply
 * @property {'div' | 'section' | 'article'} [as='div'] - HTML element to render as
 * @property {string} [id] - HTML id attribute for accessibility
 * @property {string} [role] - ARIA role attribute for semantic meaning
 * @property {string} [ariaLabelledBy] - ID of element that labels the card
 * @property {string} [ariaDescribedBy] - ID of element that describes the card
 * @property {boolean} [disabled=false] - Disables card interaction
 * @property {function} [onClick] - Click event handler for clickable cards
 * @property {string} [href] - URL for clickable cards rendered as links
 * @property {string} [maxWidth] - Maximum width class (e.g., 'max-w-sm')
 * @property {string} [height] - Fixed height class (e.g., 'h-64')
 * @property {boolean} [loading=false] - Shows skeleton loading state
 * @property {string} [borderRadius='rounded-lg'] - Custom border radius class
 * @property {CardAnimation} [animation='none'] - Entrance animation variant
 */
export interface CardProps {
  children?: ReactNode;
  variant?: CardVariant;
  size?: CardSize;
  className?: string;
  as?: 'div' | 'section' | 'article';
  id?: string;
  role?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  maxWidth?: string;
  height?: string;
  loading?: boolean;
  borderRadius?: string;
  animation?: CardAnimation;
}

/**
 * Properties for the CardHeader sub-component
 * @interface CardHeaderProps
 * @extends React.HTMLAttributes<HTMLDivElement>
 *
 * @property {ReactNode} [children] - Header content (title, icons, etc.)
 * @property {string} [className] - Additional CSS classes to apply to the header
 */
export interface CardHeaderProps {
  children?: ReactNode;
  className?: string;
}

/**
 * Properties for the CardBody sub-component
 * @interface CardBodyProps
 * @extends React.HTMLAttributes<HTMLDivElement>
 *
 * @property {ReactNode} [children] - Body content (text, images, etc.)
 * @property {string} [className] - Additional CSS classes to apply to the body
 */
export interface CardBodyProps {
  children?: ReactNode;
  className?: string;
}

/**
 * Properties for the CardFooter sub-component
 * @interface CardFooterProps
 * @extends React.HTMLAttributes<HTMLDivElement>
 *
 * @property {ReactNode} [children] - Footer content (buttons, links, etc.)
 * @property {string} [className] - Additional CSS classes to apply to the footer
 */
export interface CardFooterProps {
  children?: ReactNode;
  className?: string;
}
