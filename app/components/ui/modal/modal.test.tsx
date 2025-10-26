/**
 * @file modal.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Comprehensive unit tests for Modal component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter } from '.';
import { useModal } from '@/app/hooks/use-modal';

// ---------- MOCKS
// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// ---------- TESTS
describe('Modal Component', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('should render modal when open is true', () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Test content</ModalBody>
        </Modal>
      );
      expect(screen.getByText('Test content')).toBeInTheDocument();
    });

    it('should not render modal when open is false', () => {
      render(
        <Modal open={false} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Test content</ModalBody>
        </Modal>
      );
      expect(screen.queryByText('Test content')).not.toBeInTheDocument();
    });

    it('should render with header, body, and footer', () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalHeader>Header</ModalHeader>
          <ModalBody>Body</ModalBody>
          <ModalFooter>Footer</ModalFooter>
        </Modal>
      );
      expect(screen.getByText('Header')).toBeInTheDocument();
      expect(screen.getByText('Body')).toBeInTheDocument();
      expect(screen.getByText('Footer')).toBeInTheDocument();
    });

    it('should render close button by default', () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.getByLabelText('Close modal')).toBeInTheDocument();
    });

    it('should not render close button when showCloseButton is false', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          showCloseButton={false}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.queryByLabelText('Close modal')).not.toBeInTheDocument();
    });
  });

  describe('Controlled Mode', () => {
    it('should call onClose when close button is clicked', async () => {
      const onClose = vi.fn();
      render(
        <Modal open={true} onClose={onClose} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      const closeButton = screen.getByLabelText('Close modal');
      await userEvent.click(closeButton);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should call onClose when overlay is clicked', async () => {
      const onClose = vi.fn();
      render(
        <Modal open={true} onClose={onClose} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      const overlay = document.querySelector('[aria-hidden="true"]');
      if (overlay) await userEvent.click(overlay);
      expect(onClose).toHaveBeenCalled();
    });

    it('should call onClose when Escape key is pressed', () => {
      const onClose = vi.fn();
      render(
        <Modal open={true} onClose={onClose} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onClose).toHaveBeenCalled();
    });
  });

  describe('Uncontrolled Mode', () => {
    it('should open by default when defaultOpen is true', () => {
      render(
        <Modal defaultOpen={true} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.getByText('Content')).toBeInTheDocument();
    });

    it('should close when close button is clicked in uncontrolled mode', async () => {
      render(
        <Modal defaultOpen={true} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      const closeButton = screen.getByLabelText('Close modal');
      await userEvent.click(closeButton);

      await waitFor(() => {
        expect(screen.queryByText('Content')).not.toBeInTheDocument();
      });
    });
  });

  describe('Size Variants', () => {
    it.each(['sm', 'md', 'lg', 'xl', 'full'] as const)(
      'should render with size %s',
      (size) => {
        render(
          <Modal
            open={true}
            onClose={vi.fn()}
            size={size}
            ariaLabel="Test modal"
          >
            <ModalBody>Content</ModalBody>
          </Modal>
        );
        expect(screen.getByText('Content')).toBeInTheDocument();
      }
    );
  });

  describe('Animation Variants', () => {
    it.each(['fade', 'slide-up', 'slide-down', 'scale', 'none'] as const)(
      'should render with animation %s',
      (animation) => {
        render(
          <Modal
            open={true}
            onClose={vi.fn()}
            animation={animation}
            ariaLabel="Test modal"
          >
            <ModalBody>Content</ModalBody>
          </Modal>
        );
        expect(screen.getByText('Content')).toBeInTheDocument();
      }
    );
  });

  describe('Modal Variants', () => {
    it('should use dialog role for default variant', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          variant="default"
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('should use alertdialog role for alert variant', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          variant="alert"
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    });

    it('should use alertdialog role for confirm variant', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          variant="confirm"
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    });
  });

  describe('Close Behavior', () => {
    it('should not close on overlay click when closeOnOverlayClick is false', async () => {
      const onClose = vi.fn();
      render(
        <Modal
          open={true}
          onClose={onClose}
          closeOnOverlayClick={false}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      const overlay = document.querySelector('[aria-hidden="true"]');
      if (overlay) await userEvent.click(overlay);
      expect(onClose).not.toHaveBeenCalled();
    });

    it('should not close on Escape when closeOnEscape is false', () => {
      const onClose = vi.fn();
      render(
        <Modal
          open={true}
          onClose={onClose}
          closeOnEscape={false}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe('Loading State', () => {
    it('should show spinner when loading is true', () => {
      render(
        <Modal open={true} onClose={vi.fn()} loading ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.queryByText('Content')).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have aria-label', () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.getByLabelText('Test modal')).toBeInTheDocument();
    });

    it('should have aria-modal="true"', () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
    });

    it('should have aria-describedby linking to body', () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      const dialog = screen.getByRole('dialog');
      const describedBy = dialog.getAttribute('aria-describedby');
      expect(describedBy).toBeTruthy();
      if (describedBy) {
        expect(document.getElementById(describedBy)).toBeInTheDocument();
      }
    });

    it('should trap focus within modal', async () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>
            <button>First</button>
            <button>Second</button>
          </ModalBody>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      const firstButton = screen.getByText('First');

      firstButton.focus();
      expect(document.activeElement).toBe(firstButton);

      await userEvent.tab();
      expect(modal.contains(document.activeElement)).toBe(true);
    });
  });

  describe('Scroll Prevention', () => {
    it('should prevent body scroll when modal is open', () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(document.body.style.overflow).toBe('hidden');
    });

    it('should restore body scroll when modal is closed', () => {
      const { rerender } = render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      rerender(
        <Modal open={false} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(document.body.style.overflow).toBe('');
    });

    it('should not prevent scroll when preventScroll is false', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          preventScroll={false}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(document.body.style.overflow).not.toBe('hidden');
    });
  });

  describe('Callbacks', () => {
    it('should call onOpenChange when modal opens', async () => {
      const onOpenChange = vi.fn();
      const { rerender } = render(
        <Modal
          open={false}
          onClose={vi.fn()}
          onOpenChange={onOpenChange}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      rerender(
        <Modal
          open={true}
          onClose={vi.fn()}
          onOpenChange={onOpenChange}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      await waitFor(() => {
        expect(onOpenChange).toHaveBeenCalledWith(true);
      });
    });

    it('should call onOpenChange when modal closes', async () => {
      const onOpenChange = vi.fn();
      const onClose = vi.fn();
      render(
        <Modal
          open={true}
          onClose={onClose}
          onOpenChange={onOpenChange}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      const closeButton = screen.getByLabelText('Close modal');
      await userEvent.click(closeButton);

      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('should call onAfterOpen after modal opens', async () => {
      const onAfterOpen = vi.fn();
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          onAfterOpen={onAfterOpen}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      await waitFor(
        () => {
          expect(onAfterOpen).toHaveBeenCalled();
        },
        { timeout: 1000 }
      );
    });

    it('should call onAfterClose after modal closes', async () => {
      const onAfterClose = vi.fn();
      const { rerender } = render(
        <Modal
          open={true}
          onClose={vi.fn()}
          onAfterClose={onAfterClose}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      rerender(
        <Modal
          open={false}
          onClose={vi.fn()}
          onAfterClose={onAfterClose}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      await waitFor(
        () => {
          expect(onAfterClose).toHaveBeenCalled();
        },
        { timeout: 1000 }
      );
    });
  });

  describe('Custom Props', () => {
    it('should apply custom className', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          className="custom-class"
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('custom-class');
    });

    it('should apply custom overlayClassName', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          overlayClassName="custom-overlay"
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      const overlay = document.querySelector('[aria-hidden="true"]');
      expect(overlay).toHaveClass('custom-overlay');
    });

    it('should render custom close icon', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          closeIcon={<span>X</span>}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      expect(screen.getByText('X')).toBeInTheDocument();
    });

    it('should apply maxHeight', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          maxHeight="max-h-[500px]"
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('max-h-[500px]');
    });
  });

  describe('Backdrop Blur', () => {
    it.each(['none', 'sm', 'md', 'lg'] as const)(
      'should apply backdrop blur %s',
      (blur) => {
        render(
          <Modal
            open={true}
            onClose={vi.fn()}
            backdropBlur={blur}
            ariaLabel="Test modal"
          >
            <ModalBody>Content</ModalBody>
          </Modal>
        );
        expect(screen.getByText('Content')).toBeInTheDocument();
      }
    );
  });

  describe('Mobile Optimization', () => {
    it('should apply mobile full screen by default', () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      const dialog = screen.getByRole('dialog');
      expect(dialog.className).toContain('max-md');
    });

    it('should not apply mobile full screen when mobileFullScreen is false', () => {
      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          mobileFullScreen={false}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );
      const dialog = screen.getByRole('dialog');
      expect(dialog.className).not.toContain('max-md');
    });
  });

  describe('Focus Management', () => {
    it('should focus modal on open', async () => {
      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      await waitFor(() => {
        const dialog = screen.getByRole('dialog');
        expect(document.activeElement).toBe(dialog);
      });
    });

    it('should focus initialFocus element when provided', async () => {
      const TestComponent = () => {
        const buttonRef = useRef<HTMLElement>(null);
        return (
          <Modal
            open={true}
            onClose={vi.fn()}
            initialFocus={buttonRef as React.RefObject<HTMLElement>}
            ariaLabel="Test modal"
          >
            <ModalBody>
              <button ref={buttonRef as React.RefObject<HTMLButtonElement>}>
                Focus me
              </button>
            </ModalBody>
          </Modal>
        );
      };

      render(<TestComponent />);

      await waitFor(() => {
        expect(document.activeElement).toBe(screen.getByText('Focus me'));
      });
    });

    it('should return focus to previous element when returnFocus is true', async () => {
      const button = document.createElement('button');
      button.textContent = 'Trigger';
      document.body.appendChild(button);
      button.focus();

      const { rerender } = render(
        <Modal
          open={true}
          onClose={vi.fn()}
          returnFocus={true}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      rerender(
        <Modal
          open={false}
          onClose={vi.fn()}
          returnFocus={true}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      await waitFor(() => {
        expect(document.activeElement).toBe(button);
      });

      document.body.removeChild(button);
    });
  });

  describe('useModal Hook', () => {
    it('should provide isOpen, open, close, and toggle functions', () => {
      const TestComponent = () => {
        const { isOpen, open, close, toggle } = useModal();
        return (
          <div>
            <button onClick={open}>Open Modal</button>
            <button onClick={close}>Close Modal</button>
            <button onClick={toggle}>Toggle Modal</button>
            <span>{isOpen ? 'Modal Open' : 'Modal Closed'}</span>
          </div>
        );
      };

      render(<TestComponent />);
      expect(screen.getByText('Modal Closed')).toBeInTheDocument();

      fireEvent.click(screen.getByText('Open Modal'));
      expect(screen.getByText('Modal Open')).toBeInTheDocument();

      fireEvent.click(screen.getByText('Close Modal'));
      expect(screen.getByText('Modal Closed')).toBeInTheDocument();

      fireEvent.click(screen.getByText('Toggle Modal'));
      expect(screen.getByText('Modal Open')).toBeInTheDocument();
    });
  });

  describe('Portal Container', () => {
    it('should render in custom portal container', () => {
      const customContainer = document.createElement('div');
      customContainer.id = 'custom-portal';
      document.body.appendChild(customContainer);

      render(
        <Modal
          open={true}
          onClose={vi.fn()}
          portalContainer={customContainer}
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(
        customContainer.querySelector('[role="dialog"]')
      ).toBeInTheDocument();
      document.body.removeChild(customContainer);
    });
  });

  describe('Keyboard Shortcuts', () => {
    it('should open modal with keyboard shortcut', () => {
      const onOpenChange = vi.fn();
      render(
        <Modal
          defaultOpen={false}
          onOpenChange={onOpenChange}
          keyboardShortcut="Ctrl+K"
          ariaLabel="Test modal"
        >
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'k', ctrlKey: true });
      expect(onOpenChange).toHaveBeenCalledWith(true);
    });
  });

  describe('Reduced Motion', () => {
    it('should respect prefers-reduced-motion', () => {
      const matchMediaMock = vi.fn().mockImplementation((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));

      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: matchMediaMock,
      });

      render(
        <Modal open={true} onClose={vi.fn()} ariaLabel="Test modal">
          <ModalBody>Content</ModalBody>
        </Modal>
      );

      expect(screen.getByText('Content')).toBeInTheDocument();
      expect(matchMediaMock).toHaveBeenCalledWith(
        '(prefers-reduced-motion: reduce)'
      );
    });
  });
});
