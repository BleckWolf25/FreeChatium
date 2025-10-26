/**
 * @file use-toast-context.test.tsx
 *
 * @version 1.0.0
 * @author FreeChatium
 * @contributors
 * @license MIT
 *
 * @description
 * Unit tests for useToastContext hook.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { ToastProvider } from '@/app/providers/toast-provider';
import { useToastContext } from '../use-toast-context';

// ---------- TESTS
describe('useToastContext', () => {
  it('throws error when used outside ToastProvider', () => {
    expect(() => {
      renderHook(() => useToastContext());
    }).toThrow('useToastContext must be used within ToastProvider');
  });

  it('returns context when used inside ToastProvider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    expect(result.current).toBeDefined();
    expect(typeof result.current.addToast).toBe('function');
    expect(typeof result.current.removeToast).toBe('function');
    expect(typeof result.current.clearToasts).toBe('function');
    expect(Array.isArray(result.current.toasts)).toBe(true);
  });
});
