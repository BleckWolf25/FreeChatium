/**
 * @file badge.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Badge component types.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import type { ReactNode, MouseEvent } from 'react';

// ---------- TYPES
/**
 * Visual style variants for the Badge component
 * @typedef {'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'outline'} BadgeVariant
 *
 * @property {string} default - Default badge with neutral styling
 * @property {string} primary - Primary badge with brand color
 * @property {string} secondary - Secondary badge with muted styling
 * @property {string} success - Success badge with green theme
 * @property {string} warning - Warning badge with yellow theme
 * @property {string} danger - Danger badge with red theme
 * @property {string} info - Info badge with blue theme
 * @property {string} outline - Outlined badge with border
 */
export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'outline';

/**
 * Size variants for the Badge component
 * @typedef {'sm' | 'md' | 'lg'} BadgeSize
 *
 * @property {string} sm - Small: compact size for dense interfaces
 * @property {string} md - Medium: standard size
 * @property {string} lg - Large: prominent size for emphasis
 */
export type BadgeSize = 'sm' | 'md' | 'lg';

// ---------- INTERFACES
/**
 * Main properties for the Badge component
 * @interface BadgeProps
 *
 * @property {ReactNode} [children] - Badge content (text, icons, etc.)
 * @property {BadgeVariant} [variant='default'] - Visual style variant
 * @property {BadgeSize} [size='md'] - Size variant
 * @property {boolean} [dot=false] - Shows a dot indicator before content
 * @property {boolean} [pulse=false] - Animates the dot with pulsing effect
 * @property {boolean} [rounded=false] - Uses fully rounded corners (pill shape)
 * @property {boolean} [disabled=false] - Disables badge interactions
 * @property {ReactNode} [iconLeft] - Icon displayed before content
 * @property {ReactNode} [iconRight] - Icon displayed after content
 * @property {function} [onClick] - Click handler for interactive badges
 * @property {function} [onRemove] - Remove handler for dismissible badges
 * @property {string} [maxWidth] - Maximum width class for text truncation
 * @property {string} [className] - Additional CSS classes to apply
 * @property {string} [id] - HTML id attribute
 * @property {string} [ariaLabel] - Accessibility label for screen readers
 */
export interface BadgeProps {
  children?: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  pulse?: boolean;
  rounded?: boolean;
  disabled?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  onRemove?: (event: MouseEvent<HTMLButtonElement>) => void;
  maxWidth?: string;
  className?: string;
  id?: string;
  ariaLabel?: string;
}
