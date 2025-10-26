/**
 * @file toast-provider.test.tsx
 *
 * @version 1.0.0
 * @author FreeChatium
 * @contributors
 * @license MIT
 *
 * @description
 * Unit tests for ToastProvider.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect } from 'vitest';
import { render, screen, renderHook, act } from '@testing-library/react';
import { ToastProvider } from '../toast-provider';
import { useToastContext } from '@/app/hooks/use-toast-context';

// ---------- TESTS
describe('ToastProvider', () => {
  it('renders children', () => {
    render(
      <ToastProvider>
        <div>Test Child</div>
      </ToastProvider>
    );
    expect(screen.getByText('Test Child')).toBeInTheDocument();
  });

  it('provides toast context', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    expect(result.current).toBeDefined();
    expect(result.current.addToast).toBeDefined();
    expect(result.current.removeToast).toBeDefined();
    expect(result.current.clearToasts).toBeDefined();
    expect(result.current.toasts).toEqual([]);
  });

  it('adds toast', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    act(() => {
      result.current.addToast({ message: 'Test toast' });
    });

    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0]?.message).toBe('Test toast');
  });

  it('removes toast by id', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    let toastId: string;

    act(() => {
      toastId = result.current.addToast({ message: 'Test toast' });
    });

    expect(result.current.toasts).toHaveLength(1);

    act(() => {
      result.current.removeToast(toastId);
    });

    expect(result.current.toasts).toHaveLength(0);
  });

  it('clears all toasts', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    act(() => {
      result.current.addToast({ message: 'Toast 1' });
      result.current.addToast({ message: 'Toast 2' });
      result.current.addToast({ message: 'Toast 3' });
    });

    expect(result.current.toasts).toHaveLength(3);

    act(() => {
      result.current.clearToasts();
    });

    expect(result.current.toasts).toHaveLength(0);
  });

  it('groups toasts with same groupKey', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    act(() => {
      result.current.addToast({ message: 'Message 1', groupKey: 'group1' });
      result.current.addToast({ message: 'Message 2', groupKey: 'group1' });
      result.current.addToast({ message: 'Message 3', groupKey: 'group1' });
    });

    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0]?.count).toBe(3);
  });

  it('sorts toasts by priority', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    act(() => {
      result.current.addToast({ message: 'Low', priority: 'low' });
      result.current.addToast({ message: 'High', priority: 'high' });
      result.current.addToast({ message: 'Normal', priority: 'normal' });
    });

    expect(result.current.toasts[0]?.message).toBe('High');
    expect(result.current.toasts[1]?.message).toBe('Normal');
    expect(result.current.toasts[2]?.message).toBe('Low');
  });

  it('reorders toasts', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    let id1 = '';
    let id2 = '';
    let id3 = '';

    act(() => {
      id1 = result.current.addToast({ message: 'Toast 1' });
      id2 = result.current.addToast({ message: 'Toast 2' });
      id3 = result.current.addToast({ message: 'Toast 3' });
    });

    act(() => {
      result.current.reorderToasts?.([id3, id1, id2]);
    });

    expect(result.current.toasts[0]?.id).toBe(id3);
    expect(result.current.toasts[1]?.id).toBe(id1);
    expect(result.current.toasts[2]?.id).toBe(id2);
  });

  it('updates grouped toast message', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    act(() => {
      result.current.addToast({ message: 'First message', groupKey: 'group1' });
      result.current.addToast({
        message: 'Second message',
        groupKey: 'group1',
      });
    });

    expect(result.current.toasts[0]?.message).toBe('Second message');
    expect(result.current.toasts[0]?.count).toBe(2);
  });

  it('generates unique IDs for toasts', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ToastProvider>{children}</ToastProvider>
    );

    const { result } = renderHook(() => useToastContext(), { wrapper });

    let id1 = '';
    let id2 = '';

    act(() => {
      id1 = result.current.addToast({ message: 'Toast 1' });
      id2 = result.current.addToast({ message: 'Toast 2' });
    });

    expect(id1).not.toBe(id2);
    expect(id1).toMatch(/^toast-/);
    expect(id2).toMatch(/^toast-/);
  });
});
