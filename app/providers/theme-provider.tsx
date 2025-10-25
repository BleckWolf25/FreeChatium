/**
 * @file theme-provider.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Theme provider component.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
'use client';

import {
  createContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';

// ---------- TYPES
/**
 * Available theme options for the application
 * @typedef {'light' | 'dark' | 'system'} Theme
 *
 * @property {string} light - Light theme with bright colors
 * @property {string} dark - Dark theme with dark colors
 * @property {string} system - Uses the operating system's preference
 */
export type Theme = 'light' | 'dark' | 'system';

// ---------- INTERFACES
/**
 * Theme context interface providing theme management functionality
 * @interface ThemeContextType
 *
 * @property {Theme} theme - Current selected theme preference
 * @property {function} setTheme - Function to update the theme with optional view transitions
 * @property {'light' | 'dark'} resolvedTheme - The actual theme being applied (accounts for system preference)
 * @property {boolean} isLoading - Loading state (currently always false, reserved for future use)
 */
export interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme, event?: React.MouseEvent, duration?: number) => void;
  resolvedTheme: 'light' | 'dark';
  isLoading: boolean;
}

// ---------- CONTEXT
/**
 * React context for theme management
 * @constant {React.Context<ThemeContextType | undefined>} ThemeContext
 *
 * @description
 * Provides theme state and control functions to child components via the useTheme hook.
 * Should be used at the application root to ensure theme consistency.
 *
 * @example
 * ```tsx
 * // Accessing theme context
 * const { theme, setTheme } = useContext(ThemeContext);
 *
 * // Preferred: use the useTheme hook instead
 * const { theme, setTheme } = useTheme();
 * ```
 */
export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

// ---------- PROVIDER
/**
 * Theme provider component that manages theme state, persistence, and view transitions.
 * Wraps the application to provide theme context to all child components.
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage in app root
 * function App({ children }) {
 *   return (
 *     <ThemeProvider>
 *       {children}
 *     </ThemeProvider>
 *   );
 * }
 *
 * // With other providers
 * function RootLayout({ children }) {
 *   return (
 *     <ThemeProvider>
 *       <AuthProvider>
 *         <RouterProvider>
 *           {children}
 *         </RouterProvider>
 *       </AuthProvider>
 *     </ThemeProvider>
 *   );
 * }
 * ```
 *
 * @param {Object} props - Component properties
 * @param {ReactNode} props.children - Child components that will have access to theme context
 *
 * @returns {JSX.Element} Theme context provider wrapper
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  /**
   * Theme state - starts with 'system' to avoid hydration mismatch
   * @type {[Theme, Function]}
   */
  const [theme, setThemeState] = useState<Theme>('system');

  /**
   * The actual theme being applied after resolving system preferences
   * @type {['light' | 'dark', Function]}
   */
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  /**
   * Tracks if component has mounted to avoid hydration mismatch
   * @type {[boolean, Function]}
   */
  const [mounted, setMounted] = useState(false);

  /**
   * Effect to load theme from localStorage after mount
   */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const stored = localStorage.getItem('theme') as Theme;
    if (stored) {
      setThemeState(stored);
    }
  }, []);

  /**
   * Effect to apply theme changes to the document and listen for system preference changes
   */
  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    /**
     * Updates the resolved theme and applies CSS classes
     */
    const updateTheme = () => {
      const resolved =
        theme === 'system' ? (mediaQuery.matches ? 'dark' : 'light') : theme;
      setResolvedTheme(resolved);
      root.classList.toggle('dark', resolved === 'dark');
    };

    updateTheme();
    mediaQuery.addEventListener('change', updateTheme);
    return () => mediaQuery.removeEventListener('change', updateTheme);
  }, [theme]);

  /**
   * Sets the current theme with optional view transition animations
   * @param {Theme} newTheme - The new theme to apply
   * @param {React.MouseEvent} [event] - Mouse event for view transition origin
   * @param {number} [duration=500] - Animation duration in milliseconds
   *
   * @example
   * ```tsx
   * // Basic theme change
   * setTheme('dark');
   *
   * // With view transition from click position
   * const handleClick = (event) => {
   *   setTheme('light', event, 300);
   * };
   * ```
   */
  const setTheme = useCallback(
    (newTheme: Theme, event?: React.MouseEvent, duration = 500) => {
      // Use View Transitions API if available and event provided for smooth animations
      if (event && document.startViewTransition) {
        const x = event.clientX;
        const y = event.clientY;
        const endRadius = Math.hypot(
          Math.max(x, innerWidth - x),
          Math.max(y, innerHeight - y)
        );

        const transition = document.startViewTransition(() => {
          setThemeState(newTheme);
          if (typeof window !== 'undefined') {
            localStorage.setItem('theme', newTheme);
          }
        });

        transition.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration,
              easing: 'ease-in-out',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        });
      } else {
        // Fallback without view transitions
        setThemeState(newTheme);
        if (typeof window !== 'undefined') {
          localStorage.setItem('theme', newTheme);
        }
      }
    },
    []
  );

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, resolvedTheme, isLoading: !mounted }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
