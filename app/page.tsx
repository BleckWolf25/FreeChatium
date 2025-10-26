/**
 * @file page.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Root page for FreeChatium app with Next.js 16.
 *
 * @since 2025-10-24
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { ThemeToggle } from './components/ui/theme-toggle';

// ---------- PAGE
/**
 * Home page component.
 */
export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">FreeChatium</h1>
          <p className="mt-4 text-lg">Multi-model AI chat platform</p>
        </div>
        <ThemeToggle showLabel />
      </div>
    </main>
  );
}
