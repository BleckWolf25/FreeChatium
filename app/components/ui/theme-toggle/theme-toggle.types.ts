/**
 * @file theme-toggle.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * ThemeToggle component types.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ----------IMPORTS
import type { ReactNode } from 'react';
import type { Theme } from '@/app/providers';

// ---------- TYPES
/**
 * Animation speed presets for theme transition effects
 * @typedef {'slow' | 'normal' | 'fast'} AnimationSpeed
 *
 * @property {string} slow - Slow animation (300-500ms transitions)
 * @property {string} normal - Normal animation speed (150-250ms transitions)
 * @property {string} fast - Fast animation (75-150ms transitions)
 */
export type AnimationSpeed = 'slow' | 'normal' | 'fast';

/**
 * Visual effect styles for theme transition animations
 * @typedef {'morph' | 'rotate' | 'fade' | 'bounce'} EffectStyle
 *
 * @property {string} morph - Smooth morphing between icons
 * @property {string} rotate - Rotational transition effect
 * @property {string} fade - Cross-fade between icons
 * @property {string} bounce - Playful bounce animation
 */
export type EffectStyle = 'morph' | 'rotate' | 'fade' | 'bounce';

/**
 * Size variants for the theme toggle icons
 * @typedef {'sm' | 'md' | 'lg'} IconSize
 *
 * @property {string} sm - Small: 16px × 16px icons
 * @property {string} md - Medium: 20px × 20px icons (default)
 * @property {string} lg - Large: 24px × 24px icons
 */
export type IconSize = 'sm' | 'md' | 'lg';

/**
 * Visual style variants for the theme toggle button
 * @typedef {'filled' | 'outline' | 'ghost'} ButtonVariant
 *
 * @property {string} filled - Button with filled background
 * @property {string} outline - Button with border outline
 * @property {string} ghost - Minimal button that appears on hover
 */
export type ButtonVariant = 'filled' | 'outline' | 'ghost';

/**
 * Horizontal position variants for the toggle button
 * @typedef {'left' | 'center' | 'right'} Position
 *
 * @property {string} left - Aligns toggle to the left
 * @property {string} center - Centers toggle horizontally
 * @property {string} right - Aligns toggle to the right
 */
export type Position = 'left' | 'center' | 'right';

// ---------- INTERFACES
/**
 * Properties for the ThemeToggle component
 * @interface ThemeToggleProps
 *
 * @property {AnimationSpeed} [animationSpeed='normal'] - Animation speed preset
 * @property {EffectStyle} [effectStyle='morph'] - Visual transition effect
 * @property {boolean} [showLabel=false] - Shows text label next to icon
 * @property {boolean} [tooltip=true] - Shows tooltip on hover
 * @property {string} [className] - Additional CSS classes
 * @property {IconSize} [iconSize='md'] - Size of the theme icons
 * @property {boolean} [disabled=false] - Disables theme switching
 * @property {Object} [customIcons] - Custom React nodes for each theme icon
 * @property {ReactNode} [customIcons.light] - Custom light theme icon
 * @property {ReactNode} [customIcons.dark] - Custom dark theme icon
 * @property {ReactNode} [customIcons.system] - Custom system theme icon
 * @property {boolean} [keyboardShortcut=true] - Enables keyboard shortcut (Ctrl/Cmd + T)
 * @property {number} [transitionDuration] - Custom transition duration in ms (overrides animationSpeed)
 * @property {Position} [position='center'] - Horizontal position of the toggle
 * @property {ButtonVariant} [variant='filled'] - Visual style variant
 * @property {function} [onThemeChange] - Callback fired when theme changes
 * @property {boolean} [persistAnimationPreference=true] - Remembers user's animation preference
 *
 * @example
 * ```tsx
 * // Basic theme toggle
 * <ThemeToggle />
 *
 * // Customized theme toggle with labels and effects
 * <ThemeToggle
 *   animationSpeed="fast"
 *   effectStyle="rotate"
 *   showLabel
 *   iconSize="lg"
 *   variant="outline"
 *   onThemeChange={(theme) => console.log('Theme changed to:', theme)}
 * />
 *
 * // With custom icons
 * <ThemeToggle
 *   customIcons={{
 *     light: <SunCustomIcon />,
 *     dark: <MoonCustomIcon />,
 *     system: <MonitorCustomIcon />
 *   }}
 *   tooltip={false}
 * />
 *
 * // Disabled with custom positioning
 * <ThemeToggle
 *   disabled
 *   position="right"
 *   variant="ghost"
 * />
 * ```
 */
export interface ThemeToggleProps {
  animationSpeed?: AnimationSpeed;
  effectStyle?: EffectStyle;
  showLabel?: boolean;
  tooltip?: boolean;
  className?: string;
  iconSize?: IconSize;
  disabled?: boolean;
  customIcons?: {
    light?: ReactNode;
    dark?: ReactNode;
    system?: ReactNode;
  };
  keyboardShortcut?: boolean;
  transitionDuration?: number;
  position?: Position;
  variant?: ButtonVariant;
  onThemeChange?: (theme: Theme) => void;
  persistAnimationPreference?: boolean;
}
