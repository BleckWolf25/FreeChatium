/**
 * @file theme-provider.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Tests for ThemeProvider component.
 *
 * @since 2025-10-25
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, renderHook, act, waitFor } from '@testing-library/react';
import { ThemeProvider, ThemeContext } from '../theme-provider';
import { useContext } from 'react';

// ---------- MOCKS
// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    clear: () => {
      store = {};
    },
  };
})();

// Mock MediaMock
const matchMediaMock = vi.fn().mockImplementation((query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn(),
}));

// Define mock localStorage
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

// Define mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: matchMediaMock,
});

// Mock document.startViewTransition
const mockStartViewTransition = vi.fn((callback) => {
  callback();
  return {
    ready: Promise.resolve(),
    finished: Promise.resolve(),
    updateCallbackDone: Promise.resolve(),
  };
});

// Define mock startViewTransition
Object.defineProperty(document, 'startViewTransition', {
  writable: true,
  value: mockStartViewTransition,
});

// Mock document.documentElement.animate
HTMLElement.prototype.animate = vi.fn().mockReturnValue({
  finished: Promise.resolve(),
  cancel: vi.fn(),
  pause: vi.fn(),
  play: vi.fn(),
});

// ---------- TESTS
describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorageMock.clear();
    matchMediaMock.mockClear();
    mockStartViewTransition.mockClear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    document.documentElement.classList.remove('dark');
  });

  describe('Initialization', () => {
    it('renders children correctly', () => {
      const { getByText } = render(
        <ThemeProvider>
          <div>Test Child</div>
        </ThemeProvider>
      );
      expect(getByText('Test Child')).toBeInTheDocument();
    });

    it('provides theme context to children', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      expect(result.current).toBeDefined();
      expect(result.current?.theme).toBeDefined();
      expect(result.current?.setTheme).toBeDefined();
      expect(result.current?.resolvedTheme).toBeDefined();
      expect(result.current?.isLoading).toBeDefined();
    });

    it('initializes with system theme by default', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      expect(result.current?.theme).toBe('system');
    });

    it('loads theme from localStorage on mount', () => {
      localStorageMock.setItem('theme', 'dark');

      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      expect(result.current?.theme).toBe('dark');
    });

    it('resolves to light theme by default', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      expect(result.current?.resolvedTheme).toBe('light');
    });
  });

  describe('Theme Setting', () => {
    it('updates theme when setTheme is called', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('dark');
      });

      expect(result.current?.theme).toBe('dark');
    });

    it('persists theme to localStorage', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('light');
      });

      expect(localStorageMock.getItem('theme')).toBe('light');
    });

    it('cycles through all theme values', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('light');
      });
      expect(result.current?.theme).toBe('light');

      act(() => {
        result.current?.setTheme('dark');
      });
      expect(result.current?.theme).toBe('dark');

      act(() => {
        result.current?.setTheme('system');
      });
      expect(result.current?.theme).toBe('system');
    });
  });

  describe('Theme Resolution', () => {
    it('resolves light theme correctly', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('light');
      });

      expect(result.current?.resolvedTheme).toBe('light');
    });

    it('resolves dark theme correctly', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('dark');
      });

      expect(result.current?.resolvedTheme).toBe('dark');
    });

    it('resolves system theme based on media query', () => {
      matchMediaMock.mockImplementation((query) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('system');
      });

      expect(result.current?.resolvedTheme).toBe('dark');
    });
  });

  describe('DOM Manipulation', () => {
    it('adds dark class to document when dark theme is active', async () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('dark');
      });

      await waitFor(() => {
        expect(document.documentElement.classList.contains('dark')).toBe(true);
      });
    });

    it('removes dark class when light theme is active', async () => {
      document.documentElement.classList.add('dark');

      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('light');
      });

      await waitFor(() => {
        expect(document.documentElement.classList.contains('dark')).toBe(false);
      });
    });

    it('toggles dark class when switching themes', async () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('dark');
      });

      await waitFor(() => {
        expect(document.documentElement.classList.contains('dark')).toBe(true);
      });

      act(() => {
        result.current?.setTheme('light');
      });

      await waitFor(() => {
        expect(document.documentElement.classList.contains('dark')).toBe(false);
      });
    });
  });

  describe('View Transitions', () => {
    it('uses view transitions when event is provided', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      const mockEvent = {
        clientX: 100,
        clientY: 200,
      } as React.MouseEvent;

      act(() => {
        result.current?.setTheme('dark', mockEvent);
      });

      expect(mockStartViewTransition).toHaveBeenCalled();
    });

    it('does not use view transitions when event is not provided', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('dark');
      });

      expect(mockStartViewTransition).not.toHaveBeenCalled();
    });

    it('accepts custom transition duration', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      const mockEvent = {
        clientX: 100,
        clientY: 200,
      } as React.MouseEvent;

      act(() => {
        result.current?.setTheme('dark', mockEvent, 1000);
      });

      expect(mockStartViewTransition).toHaveBeenCalled();
    });
  });

  describe('Media Query Listener', () => {
    it('listens to system theme changes', () => {
      const addEventListenerSpy = vi.fn();
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: addEventListenerSpy,
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      expect(addEventListenerSpy).toHaveBeenCalledWith(
        'change',
        expect.any(Function)
      );
    });

    it('cleans up media query listener on unmount', () => {
      const removeEventListenerSpy = vi.fn();
      matchMediaMock.mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: removeEventListenerSpy,
        dispatchEvent: vi.fn(),
      }));

      const { unmount } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      unmount();

      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        'change',
        expect.any(Function)
      );
    });
  });

  describe('Loading State', () => {
    it('returns isLoading as false', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      expect(result.current?.isLoading).toBe(false);
    });
  });

  describe('Blocking Script', () => {
    it('renders provider with children', () => {
      const { getByText } = render(
        <ThemeProvider>
          <div>Test</div>
        </ThemeProvider>
      );

      expect(getByText('Test')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('handles invalid theme values in localStorage', () => {
      localStorageMock.setItem('theme', 'invalid-theme');

      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      expect(result.current?.theme).toBeDefined();
    });

    it('handles rapid theme changes', () => {
      const { result } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      act(() => {
        result.current?.setTheme('light');
        result.current?.setTheme('dark');
        result.current?.setTheme('system');
        result.current?.setTheme('light');
      });

      expect(result.current?.theme).toBe('light');
    });
  });

  describe('Context Value Stability', () => {
    it('setTheme function reference remains stable', () => {
      const { result, rerender } = renderHook(() => useContext(ThemeContext), {
        wrapper: ThemeProvider,
      });

      const firstSetTheme = result.current?.setTheme;

      rerender();

      expect(result.current?.setTheme).toBe(firstSetTheme);
    });
  });
});
