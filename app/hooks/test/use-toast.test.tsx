/**
 * @file use-toast.test.ts
 *
 * @version 1.0.0
 * @author FreeChatium
 * @contributors
 * @license MIT
 *
 * @description
 * Unit tests for useToast hook.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { ToastProvider } from '@/app/providers/toast-provider';
import { useToast } from '../use-toast';
import { useToastContext } from '../use-toast-context';

// ---------- TESTS
describe('useToast', () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <ToastProvider>{children}</ToastProvider>
  );

  it('returns toast helper functions', () => {
    const { result } = renderHook(() => useToast(), { wrapper });

    expect(typeof result.current.toast).toBe('function');
    expect(typeof result.current.success).toBe('function');
    expect(typeof result.current.error).toBe('function');
    expect(typeof result.current.warning).toBe('function');
    expect(typeof result.current.info).toBe('function');
    expect(typeof result.current.promise).toBe('function');
    expect(typeof result.current.remove).toBe('function');
    expect(typeof result.current.clear).toBe('function');
  });

  it('toast() adds a toast', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    act(() => {
      result.current.toast.toast('Test message');
    });

    expect(result.current.context.toasts).toHaveLength(1);
    expect(result.current.context.toasts[0]?.message).toBe('Test message');
  });

  it('success() adds a success toast', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    act(() => {
      result.current.toast.success('Success message');
    });

    expect(result.current.context.toasts).toHaveLength(1);
    expect(result.current.context.toasts[0]?.variant).toBe('success');
  });

  it('error() adds an error toast', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    act(() => {
      result.current.toast.error('Error message');
    });

    expect(result.current.context.toasts).toHaveLength(1);
    expect(result.current.context.toasts[0]?.variant).toBe('error');
  });

  it('warning() adds a warning toast', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    act(() => {
      result.current.toast.warning('Warning message');
    });

    expect(result.current.context.toasts).toHaveLength(1);
    expect(result.current.context.toasts[0]?.variant).toBe('warning');
  });

  it('info() adds an info toast', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    act(() => {
      result.current.toast.info('Info message');
    });

    expect(result.current.context.toasts).toHaveLength(1);
    expect(result.current.context.toasts[0]?.variant).toBe('info');
  });

  it('remove() removes a toast', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    let toastId: string;

    act(() => {
      toastId = result.current.toast.toast('Test message');
    });

    expect(result.current.context.toasts).toHaveLength(1);

    act(() => {
      result.current.toast.remove(toastId);
    });

    expect(result.current.context.toasts).toHaveLength(0);
  });

  it('clear() removes all toasts', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    act(() => {
      result.current.toast.toast('Message 1');
      result.current.toast.toast('Message 2');
      result.current.toast.toast('Message 3');
    });

    expect(result.current.context.toasts).toHaveLength(3);

    act(() => {
      result.current.toast.clear();
    });

    expect(result.current.context.toasts).toHaveLength(0);
  });

  it('promise() shows loading toast then success', async () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    const mockPromise = Promise.resolve('Success');

    act(() => {
      result.current.toast.promise(mockPromise, {
        loading: 'Loading...',
        success: 'Success!',
        error: 'Error!',
      });
    });

    // Check loading toast
    expect(result.current.context.toasts).toHaveLength(1);
    expect(result.current.context.toasts[0]?.message).toBe('Loading...');
    expect(result.current.context.toasts[0]?.variant).toBe('info');

    // Wait for promise to resolve
    await waitFor(() => {
      expect(
        result.current.context.toasts.some((t) => t.message === 'Success!')
      ).toBe(true);
    });
  });

  it('promise() shows loading toast then error', async () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    const mockPromise = Promise.reject(new Error('Failed'));

    act(() => {
      result.current.toast
        .promise(mockPromise, {
          loading: 'Loading...',
          success: 'Success!',
          error: 'Error!',
        })
        .catch(() => {});
    });

    // Check loading toast
    expect(result.current.context.toasts).toHaveLength(1);
    expect(result.current.context.toasts[0]?.message).toBe('Loading...');

    // Wait for promise to reject
    await waitFor(() => {
      expect(
        result.current.context.toasts.some((t) => t.message === 'Error!')
      ).toBe(true);
    });
  });

  it('promise() supports function for success message', async () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    const mockPromise = Promise.resolve('data');

    act(() => {
      result.current.toast.promise(mockPromise, {
        loading: 'Loading...',
        success: (data) => `Success: ${data}`,
        error: 'Error!',
      });
    });

    await waitFor(() => {
      expect(
        result.current.context.toasts.some((t) => t.message === 'Success: data')
      ).toBe(true);
    });
  });

  it('promise() supports function for error message', async () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    const mockPromise = Promise.reject(new Error('Network error'));

    act(() => {
      result.current.toast
        .promise(mockPromise, {
          loading: 'Loading...',
          success: 'Success!',
          error: (err: unknown) =>
            `Error: ${err instanceof Error ? err.message : 'Unknown'}`,
        })
        .catch(() => {});
    });

    await waitFor(() => {
      expect(
        result.current.context.toasts.some(
          (t) => t.message === 'Error: Network error'
        )
      ).toBe(true);
    });
  });

  it('accepts options for toast variants', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    act(() => {
      result.current.toast.success('Success', {
        duration: 10000,
        showClose: false,
      });
    });

    expect(result.current.context.toasts[0]?.duration).toBe(10000);
    expect(result.current.context.toasts[0]?.showClose).toBe(false);
  });

  it('supports ReactNode messages', () => {
    const { result } = renderHook(
      () => ({ toast: useToast(), context: useToastContext() }),
      { wrapper }
    );

    const richContent = <div>Rich content</div>;

    act(() => {
      result.current.toast.toast(richContent);
    });

    expect(result.current.context.toasts).toHaveLength(1);
  });
});
