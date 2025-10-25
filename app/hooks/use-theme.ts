/**
 * @file use-theme.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Theme management hook.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */

// ---------- IMPORTS
'use client';

import { useContext } from 'react';
import { ThemeContext } from '@/app/providers/theme-provider';

// ---------- HOOK
/**
 * Custom hook for accessing and managing theme state throughout the application.
 * Provides access to the current theme, theme setting function, and loading state.
 * Must be used within a ThemeProvider component.
 *
 * @hook
 * @example
 * ```tsx
 * // Basic usage in a component
 * function ThemeSwitcher() {
 *   const { theme, setTheme, isLoading } = useTheme();
 *
 *   return (
 *     <select
 *       value={theme}
 *       onChange={(e) => setTheme(e.target.value as Theme)}
 *       disabled={isLoading}
 *     >
 *       <option value="light">Light</option>
 *       <option value="dark">Dark</option>
 *       <option value="system">System</option>
 *     </select>
 *   );
 * }
 *
 * // Using with conditional rendering
 * function Header() {
 *   const { theme, setTheme } = useTheme();
 *
 *   return (
 *     <header className={theme === 'dark' ? 'bg-gray-900' : 'bg-white'}>
 *       <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
 *         Toggle Theme
 *       </button>
 *     </header>
 *   );
 * }
 *
 * // Handling loading state
 * function ThemeIndicator() {
 *   const { theme, isLoading } = useTheme();
 *
 *   if (isLoading) {
 *     return <div>Loading theme...</div>;
 *   }
 *
 *   return <div>Current theme: {theme}</div>;
 * }
 * ```
 *
 * @throws {Error} When used outside of ThemeProvider context
 *
 * @returns {Object} Theme context object
 * @returns {Theme} returns.theme - Current active theme ('light', 'dark', or 'system')
 * @returns {function} returns.setTheme - Function to update the current theme
 * @returns {boolean} returns.isLoading - Loading state while theme is being determined or applied
 *
 * @see {@link ThemeProvider} for the context provider component
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
