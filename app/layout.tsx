/**
 * @file layout.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Global layout for FreeChatium app with Next.js 16.
 *
 * @since 2025-10-24
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import type { Metadata } from 'next';
import { ThemeProvider } from './providers';
import { ToastProvider } from './providers/toast-provider';
import { ToastContainer } from './components/ui/toast';
import './globals.css';

// ---------- METADATA
/**
 * Metadata for the app.
 */
export const metadata: Metadata = {
  title: 'FreeChatium - AI Chat Platform',
  description: 'Multi-model AI chat platform with advanced features',
};

// ---------- LAYOUT
/**
 * Root layout for the app.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <ToastProvider>
            {children}
            <ToastContainer />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
