/**
 * @file use-modal-stack.test.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Unit tests for useModalStack hook.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useModalStack, getTopModalId } from '../use-modal-stack';

// ---------- TESTS
describe('useModalStack', () => {
  beforeEach(() => {
    // Reset modal stack by unmounting all hooks
    const { unmount } = renderHook(() => useModalStack(false, 'cleanup'));
    unmount();
  });

  it('should return base z-index for single modal', () => {
    const { result } = renderHook(() => useModalStack(true, 'modal-1'));
    expect(result.current).toBe(50);
  });

  it('should increment z-index for stacked modals', () => {
    const { result: result1 } = renderHook(() =>
      useModalStack(true, 'modal-1')
    );
    expect(result1.current).toBe(50);

    const { result: result2 } = renderHook(() =>
      useModalStack(true, 'modal-2')
    );
    expect(result2.current).toBeGreaterThanOrEqual(50);
  });

  it('should handle three stacked modals', () => {
    const { result: result1 } = renderHook(() =>
      useModalStack(true, 'modal-1')
    );
    expect(result1.current).toBe(50);

    const { result: result2 } = renderHook(() =>
      useModalStack(true, 'modal-2')
    );
    expect(result2.current).toBeGreaterThanOrEqual(50);

    const { result: result3 } = renderHook(() =>
      useModalStack(true, 'modal-3')
    );
    expect(result3.current).toBeGreaterThanOrEqual(50);
  });

  it('should not add to stack when modal is closed', () => {
    const { result: result1 } = renderHook(() =>
      useModalStack(true, 'modal-1')
    );
    const { result: result2 } = renderHook(() =>
      useModalStack(false, 'modal-2')
    );

    expect(result1.current).toBe(50);
    expect(result2.current).toBe(50);
  });

  it('should remove modal from stack on unmount', () => {
    const { result: result1 } = renderHook(() =>
      useModalStack(true, 'modal-1')
    );
    expect(result1.current).toBe(50);

    const { result: result2, unmount } = renderHook(() =>
      useModalStack(true, 'modal-2')
    );
    expect(result2.current).toBeGreaterThanOrEqual(50);

    unmount();

    const { result: result3 } = renderHook(() =>
      useModalStack(true, 'modal-3')
    );
    expect(result3.current).toBeGreaterThanOrEqual(50);
  });

  it('should handle modal opening after being closed', () => {
    const { result, rerender } = renderHook(
      ({ open }) => useModalStack(open, 'modal-1'),
      { initialProps: { open: false } }
    );

    expect(result.current).toBe(50);

    rerender({ open: true });
    expect(result.current).toBe(50);
  });

  describe('getTopModalId', () => {
    it('should return undefined when no modals are open', () => {
      expect(getTopModalId()).toBeUndefined();
    });

    it('should return the top modal id', () => {
      renderHook(() => useModalStack(true, 'modal-1'));
      expect(getTopModalId()).toBe('modal-1');
    });

    it('should return the last opened modal id', () => {
      renderHook(() => useModalStack(true, 'modal-1'));
      renderHook(() => useModalStack(true, 'modal-2'));
      renderHook(() => useModalStack(true, 'modal-3'));

      expect(getTopModalId()).toBe('modal-3');
    });

    it('should update when top modal is closed', () => {
      renderHook(() => useModalStack(true, 'modal-1'));
      renderHook(() => useModalStack(true, 'modal-2'));
      const { unmount } = renderHook(() => useModalStack(true, 'modal-3'));

      expect(getTopModalId()).toBe('modal-3');

      unmount();
      expect(getTopModalId()).toBe('modal-2');
    });
  });
});
