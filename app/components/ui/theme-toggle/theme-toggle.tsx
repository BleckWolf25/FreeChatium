/**
 * @file theme-toggle.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * ThemeToggle UI element.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import { useCallback, useMemo, useEffect, useState } from 'react';
import { useSpring, animated, config } from 'react-spring';
import { Sun, Moon, Monitor } from 'lucide-react';
import { clsx } from 'clsx';
import { useTheme } from '@/app/hooks/use-theme';
import type { ThemeToggleProps } from './theme-toggle.types';
import {
  ANIMATION_CONFIGS,
  THEME_LABELS,
  THEME_CYCLE,
  ICON_SIZES,
  VARIANT_STYLES,
} from './theme-toggle.constants';

// ---------- COMPONENT
/**
 * A sophisticated theme toggle component with smooth animations, accessibility features,
 * and extensive customization options. Supports light, dark, and system themes with
 * fluid transitions between states.
 *
 * @component
 * @example
 * ```tsx
 * // Basic theme toggle
 * <ThemeToggle />
 *
 * // With labels and custom styling
 * <ThemeToggle
 *   showLabel
 *   variant="outline"
 *   iconSize="lg"
 *   animationSpeed="fast"
 *   effectStyle="rotate"
 * />
 *
 * // With custom icons and keyboard shortcut disabled
 * <ThemeToggle
 *   customIcons={{
 *     light: <SunCustom />,
 *     dark: <MoonCustom />,
 *     system: <MonitorCustom />
 *   }}
 *   keyboardShortcut={false}
 *   tooltip={false}
 * />
 *
 * // Disabled state with reduced motion
 * <ThemeToggle
 *   disabled
 *   persistAnimationPreference
 *   variant="ghost"
 * />
 * ```
 *
 * @param {AnimationSpeed} [animationSpeed='normal'] - Animation speed preset
 * @param {EffectStyle} [effectStyle='rotate'] - Visual transition effect
 * @param {boolean} [showLabel=false] - Shows text label next to icon
 * @param {boolean} [tooltip=true] - Shows tooltip on hover
 * @param {string} [className] - Additional CSS classes
 * @param {IconSize} [iconSize='md'] - Size of the theme icons
 * @param {boolean} [disabled=false] - Disables theme switching
 * @param {Object} [customIcons] - Custom React nodes for each theme icon
 * @param {boolean} [keyboardShortcut=true] - Enables keyboard shortcut (Ctrl/Cmd + Shift + T)
 * @param {number} [transitionDuration=500] - Custom transition duration in ms
 * @param {ButtonVariant} [variant='filled'] - Visual style variant
 * @param {function} [onThemeChange] - Callback fired when theme changes
 * @param {boolean} [persistAnimationPreference=false] - Remembers user's reduced motion preference
 *
 * @returns {JSX.Element} Animated theme toggle button with accessibility features
 */
export function ThemeToggle({
  animationSpeed = 'normal',
  effectStyle = 'rotate',
  showLabel = false,
  tooltip = true,
  className,
  iconSize = 'md',
  disabled = false,
  customIcons,
  keyboardShortcut = true,
  transitionDuration = 500,
  variant = 'filled',
  onThemeChange,
  persistAnimationPreference = false,
}: ThemeToggleProps) {
  const { theme, setTheme, isLoading } = useTheme();

  /**
   * State for reduced motion preference with persistence
   * @type {[boolean, Function]}
   */
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (persistAnimationPreference) {
      const stored = localStorage.getItem('reducedMotion');
      if (stored !== null) return stored === 'true';
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  /**
   * Effect to persist reduced motion preference and listen for changes
   */
  useEffect(() => {
    if (persistAnimationPreference && typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const handleChange = (e: MediaQueryListEvent) => {
        setReducedMotion(e.matches);
        localStorage.setItem('reducedMotion', String(e.matches));
      };
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    return undefined;
  }, [persistAnimationPreference]);

  /**
   * Effect to handle keyboard shortcuts for theme cycling
   */
  useEffect(() => {
    if (!keyboardShortcut) return;
    const handleKeyboard = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        const currentIndex = THEME_CYCLE.indexOf(theme);
        const nextIndex = (currentIndex + 1) % THEME_CYCLE.length;
        const nextTheme = THEME_CYCLE[nextIndex];
        if (nextTheme) setTheme(nextTheme);
      }
    };
    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [keyboardShortcut, theme, setTheme]);

  /**
   * Handles theme toggle with haptic feedback and callback execution
   * @param {React.MouseEvent<HTMLButtonElement>} event - Click event
   */
  const handleToggle = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;

      const currentIndex = THEME_CYCLE.indexOf(theme);
      const nextIndex = (currentIndex + 1) % THEME_CYCLE.length;
      const nextTheme = THEME_CYCLE[nextIndex];

      if (nextTheme) {
        setTheme(nextTheme, event, transitionDuration);
        onThemeChange?.(nextTheme);

        // Haptic feedback for supported devices
        if (navigator.vibrate) {
          navigator.vibrate(10);
        }
      }
    },
    [theme, setTheme, disabled, transitionDuration, onThemeChange]
  );

  /**
   * Animation configurations for different effect styles
   * @type {Object}
   */
  const iconProps = useMemo(() => {
    const effects = {
      morph: {
        from: { scale: 0.8, opacity: 0 },
        to: { scale: 1, opacity: 1 },
      },
      rotate: {
        from: { rotate: -180, scale: 0.8 },
        to: { rotate: 0, scale: 1 },
      },
      fade: {
        from: { opacity: 0 },
        to: { opacity: 1 },
      },
      bounce: {
        from: { scale: 0.5, y: -10 },
        to: { scale: 1, y: 0 },
      },
    };
    return effects[effectStyle];
  }, [effectStyle]);

  /**
   * Spring animation for icon transitions
   * @type {import('react-spring').SpringValue}
   */
  const iconSpring = useSpring({
    ...iconProps.to,
    config: reducedMotion ? { duration: 0 } : ANIMATION_CONFIGS[animationSpeed],
    reset: !reducedMotion,
  });

  /**
   * Spring animation for button interactions
   * @type {import('react-spring').SpringValue}
   */
  const buttonSpring = useSpring({
    scale: 1,
    config: config.wobbly,
  });

  /**
   * Custom icon content based on current theme
   * @type {React.ReactNode}
   */
  const iconContent = useMemo(() => {
    if (customIcons) {
      return theme === 'light'
        ? customIcons.light
        : theme === 'dark'
          ? customIcons.dark
          : customIcons.system;
    }
    return null;
  }, [theme, customIcons]);

  /**
   * Default icon component based on current theme
   * @type {React.ComponentType}
   */
  const IconComponent = useMemo(() => {
    return theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor;
  }, [theme]);

  // Show loading state while theme is being determined
  if (isLoading) {
    return (
      <div
        className={clsx(
          'h-10 w-10 animate-pulse rounded-md bg-gray-200 dark:bg-gray-800',
          className
        )}
      />
    );
  }

  // ---------- RENDER
  return (
    <animated.button
      onClick={handleToggle}
      disabled={disabled}
      style={buttonSpring}
      title={
        tooltip
          ? `Switch to ${THEME_LABELS[THEME_CYCLE[(THEME_CYCLE.indexOf(theme) + 1) % THEME_CYCLE.length] ?? 'light']}${keyboardShortcut ? ' (Ctrl+Shift+T)' : ''}`
          : undefined
      }
      aria-label={`Current theme: ${THEME_LABELS[theme]}. Click to switch.`}
      aria-pressed={theme !== 'system'}
      aria-disabled={disabled}
      className={clsx(
        'group relative inline-flex items-center gap-2 rounded-md px-3 py-2',
        VARIANT_STYLES[variant],
        'transition-colors duration-200',
        'focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none',
        'active:scale-95',
        disabled && 'pointer-events-none cursor-not-allowed opacity-50',
        className
      )}
    >
      <animated.div style={iconSpring} className="flex items-center">
        {iconContent ? (
          <span
            className={clsx(
              'text-gray-700 dark:text-gray-300',
              ICON_SIZES[iconSize]
            )}
          >
            {iconContent}
          </span>
        ) : (
          <IconComponent
            className={clsx(
              'text-gray-700 dark:text-gray-300',
              ICON_SIZES[iconSize]
            )}
          />
        )}
      </animated.div>
      {showLabel && (
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {THEME_LABELS[theme]}
        </span>
      )}
    </animated.button>
  );
}
