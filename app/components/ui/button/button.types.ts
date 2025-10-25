/**
 * @file button.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Button component types.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import type { ReactNode, MouseEvent, KeyboardEvent } from 'react';

// ---------- TYPES
/**
 * Visual style variants for the Button component
 * @typedef {'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline' | 'link' | 'success' | 'warning'} ButtonVariant
 *
 * @property {string} primary - Primary action with solid background
 * @property {string} secondary - Secondary action with muted styling
 * @property {string} ghost - Minimal button that appears on hover
 * @property {string} destructive - Destructive actions like delete/remove
 * @property {string} outline - Outlined button with border
 * @property {string} link - Text link style for navigation actions
 * @property {string} success - Positive actions like save/confirm
 * @property {string} warning - Cautionary actions requiring attention
 */
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'destructive'
  | 'outline'
  | 'link'
  | 'success'
  | 'warning';

/**
 * Size variants for the Button component
 * @typedef {'xs' | 'sm' | 'md' | 'lg' | 'xl'} ButtonSize
 *
 * @property {string} xs - Extra small: 24px height, compact spacing
 * @property {string} sm - Small: 32px height, for dense interfaces
 * @property {string} md - Medium: 40px height, standard size
 * @property {string} lg - Large: 48px height, for prominent actions
 * @property {string} xl - Extra large: 56px height, for high emphasis
 */
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// ---------- INTERFACES
/**
 * Main properties for the Button component
 * @interface ButtonProps
 *
 * @property {ReactNode} [children] - Button text content or child elements
 * @property {ButtonVariant} [variant='primary'] - Visual style variant
 * @property {ButtonSize} [size='md'] - Size variant
 * @property {boolean} [disabled=false] - Disables button interaction
 * @property {boolean} [loading=false] - Shows loading spinner and disables button
 * @property {boolean} [fullWidth=false] - Makes button full width of container
 * @property {boolean} [rounded=false] - Uses circular corners instead of rounded
 * @property {ReactNode} [iconLeft] - Icon displayed before text content
 * @property {ReactNode} [iconRight] - Icon displayed after text content
 * @property {boolean} [iconOnly=false] - Renders as icon-only button
 * @property {string} [className] - Additional CSS classes to apply
 * @property {'button' | 'submit' | 'reset'} [type='button'] - HTML button type attribute
 * @property {function} [onClick] - Click event handler
 * @property {function} [onKeyDown] - Keyboard event handler
 * @property {string} [ariaLabel] - Accessibility label for screen readers
 * @property {string} [ariaDescribedBy] - ID of element describing the button
 * @property {string} [id] - HTML id attribute
 * @property {string} [name] - HTML name attribute for form submission
 * @property {string} [value] - HTML value attribute for form submission
 * @property {string} [form] - Associates button with a form element
 * @property {boolean} [autoFocus=false] - Auto-focuses button on component mount
 * @property {number} [tabIndex] - Tab index for keyboard navigation
 * @property {string} [loadingText] - Accessibility label for loading state
 * @property {boolean} [preventDoubleClick=false] - Prevents double-click submissions
 * @property {number} [iconGap] - Custom gap size between icon and text
 */
export interface ButtonProps {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  rounded?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  iconOnly?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  id?: string;
  name?: string;
  value?: string;
  form?: string;
  autoFocus?: boolean;
  tabIndex?: number;
  loadingText?: string;
  preventDoubleClick?: boolean;
  iconGap?: number;
}

/**
 * Specialized interface for icon-only buttons with required accessibility properties
 * @interface IconOnlyButtonProps
 * @extends Omit<ButtonProps, 'iconOnly' | 'ariaLabel'>
 *
 * @description
 * This interface enforces that icon-only buttons must have an ariaLabel for accessibility.
 * It omits the optional iconOnly and ariaLabel from ButtonProps and makes them required.
 *
 * @property {true} iconOnly - Required true value for icon-only buttons
 * @property {string} ariaLabel - Required accessibility label for icon-only buttons
 *
 * @example
 * ```tsx
 * const iconButtonProps: IconOnlyButtonProps = {
 *   iconOnly: true,
 *   ariaLabel: "Close dialog",
 *   iconLeft: <CloseIcon />,
 *   variant: "ghost"
 * };
 * ```
 */
export interface IconOnlyButtonProps
  extends Omit<ButtonProps, 'iconOnly' | 'ariaLabel'> {
  iconOnly: true;
  ariaLabel: string;
}
