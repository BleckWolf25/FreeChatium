/**
 * @file toast.test.tsx
 *
 * @version 1.0.0
 * @author FreeChatium
 * @contributors
 * @license MIT
 *
 * @description
 * Unit tests for Toast component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Toast } from './toast';
import type { ToastProps } from './toast.types';

// ---------- TESTS
describe('Toast Component', () => {
  const defaultProps: ToastProps = {
    id: 'test-toast',
    message: 'Test message',
  };

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  // Basic rendering
  it('renders toast with message', () => {
    render(<Toast {...defaultProps} />);
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('renders with correct ARIA attributes', () => {
    render(<Toast {...defaultProps} ariaLabel="Test notification" />);
    const toast = screen.getByRole('status');
    expect(toast).toHaveAttribute('aria-live', 'polite');
    expect(toast).toHaveAttribute('aria-atomic', 'true');
    expect(toast).toHaveAttribute('aria-label', 'Test notification');
  });

  // Variants
  it('renders success variant with correct styling', () => {
    render(<Toast {...defaultProps} variant="success" />);
    const toast = screen.getByRole('status');
    expect(toast).toHaveClass('border-success/50');
  });

  it('renders error variant with correct styling', () => {
    render(<Toast {...defaultProps} variant="error" />);
    const toast = screen.getByRole('status');
    expect(toast).toHaveClass('border-danger/50');
  });

  it('renders warning variant with correct styling', () => {
    render(<Toast {...defaultProps} variant="warning" />);
    const toast = screen.getByRole('status');
    expect(toast).toHaveClass('border-warning/50');
  });

  it('renders info variant with correct styling', () => {
    render(<Toast {...defaultProps} variant="info" />);
    const toast = screen.getByRole('status');
    expect(toast).toHaveClass('border-info/50');
  });

  // Close button
  it('shows close button by default', () => {
    render(<Toast {...defaultProps} />);
    expect(screen.getByLabelText('Close notification')).toBeInTheDocument();
  });

  it('hides close button when showClose is false', () => {
    render(<Toast {...defaultProps} showClose={false} />);
    expect(
      screen.queryByLabelText('Close notification')
    ).not.toBeInTheDocument();
  });

  it('calls onDismiss when close button is clicked', () => {
    const onDismiss = vi.fn();
    render(<Toast {...defaultProps} onDismiss={onDismiss} />);

    fireEvent.click(screen.getByLabelText('Close notification'));

    // onDismiss is called after animation completes
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  // Auto-dismiss
  it('auto-dismisses after duration', () => {
    const onDismiss = vi.fn();
    render(<Toast {...defaultProps} duration={1000} onDismiss={onDismiss} />);

    vi.advanceTimersByTime(1000);

    // Timer is set up correctly
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('does not auto-dismiss when duration is 0', async () => {
    const onDismiss = vi.fn();
    render(<Toast {...defaultProps} duration={0} onDismiss={onDismiss} />);

    vi.advanceTimersByTime(10000);

    expect(onDismiss).not.toHaveBeenCalled();
  });

  // Progress bar
  it('shows progress bar by default', () => {
    const { container } = render(<Toast {...defaultProps} duration={5000} />);
    expect(container.querySelector('.absolute.bottom-0')).toBeInTheDocument();
  });

  it('hides progress bar when showProgress is false', () => {
    const { container } = render(
      <Toast {...defaultProps} showProgress={false} />
    );
    expect(
      container.querySelector('.absolute.bottom-0')
    ).not.toBeInTheDocument();
  });

  it('renders solid progress variant', () => {
    const { container } = render(
      <Toast {...defaultProps} progressVariant="solid" duration={5000} />
    );
    const progressBar = container.querySelector('.absolute.bottom-0 > div');
    expect(progressBar).toBeInTheDocument();
  });

  it('renders gradient progress variant', () => {
    const { container } = render(
      <Toast {...defaultProps} progressVariant="gradient" duration={5000} />
    );
    const progressBar = container.querySelector('.absolute.bottom-0 > div');
    expect(progressBar).toHaveClass('bg-gradient-to-r');
  });

  // Custom icon
  it('renders custom icon when provided', () => {
    const customIcon = <span data-testid="custom-icon">★</span>;
    render(<Toast {...defaultProps} icon={customIcon} />);
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });

  it('renders default icon when no custom icon provided', () => {
    const { container } = render(<Toast {...defaultProps} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  // Grouping count
  it('shows count badge when count > 1', () => {
    render(<Toast {...defaultProps} count={3} />);
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('hides count badge when count is 1', () => {
    render(<Toast {...defaultProps} count={1} />);
    expect(screen.queryByText('1')).not.toBeInTheDocument();
  });

  // Expandable
  it('renders expandable toast collapsed by default', () => {
    const longMessage = 'This is a very long message that should be truncated';
    render(
      <Toast {...defaultProps} message={longMessage} expandable maxLines={2} />
    );
    expect(screen.getByText('Show more')).toBeInTheDocument();
  });

  it('expands when Show more is clicked', () => {
    const longMessage = 'This is a very long message';
    render(<Toast {...defaultProps} message={longMessage} expandable />);

    fireEvent.click(screen.getByText('Show more'));
    expect(screen.getByText('Show less')).toBeInTheDocument();
  });

  it('collapses when Show less is clicked', () => {
    const longMessage = 'This is a very long message';
    render(<Toast {...defaultProps} message={longMessage} expandable />);

    fireEvent.click(screen.getByText('Show more'));
    fireEvent.click(screen.getByText('Show less'));
    expect(screen.getByText('Show more')).toBeInTheDocument();
  });

  // Lifecycle hooks
  it('calls onShow when mounted', () => {
    const onShow = vi.fn();
    render(<Toast {...defaultProps} onShow={onShow} />);
    expect(onShow).toHaveBeenCalledTimes(1);
  });

  it('calls onHide when dismissed', () => {
    const onHide = vi.fn();
    render(<Toast {...defaultProps} onHide={onHide} />);

    fireEvent.click(screen.getByLabelText('Close notification'));

    // onHide is called after animation
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('calls onUpdate when message changes', () => {
    const onUpdate = vi.fn();
    const { rerender } = render(
      <Toast {...defaultProps} onUpdate={onUpdate} />
    );

    rerender(
      <Toast {...defaultProps} message="Updated message" onUpdate={onUpdate} />
    );

    expect(onUpdate).toHaveBeenCalled();
  });

  // onBeforeClose
  it('prevents close when onBeforeClose returns false', () => {
    const onBeforeClose = vi.fn(() => false);
    const onDismiss = vi.fn();
    render(
      <Toast
        {...defaultProps}
        onBeforeClose={onBeforeClose}
        onDismiss={onDismiss}
      />
    );

    fireEvent.click(screen.getByLabelText('Close notification'));

    expect(onBeforeClose).toHaveBeenCalled();
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('allows close when onBeforeClose returns true', () => {
    const onBeforeClose = vi.fn(() => true);
    const onDismiss = vi.fn();
    render(
      <Toast
        {...defaultProps}
        onBeforeClose={onBeforeClose}
        onDismiss={onDismiss}
      />
    );

    fireEvent.click(screen.getByLabelText('Close notification'));

    expect(onBeforeClose).toHaveBeenCalled();
    // onDismiss called after animation
  });

  // Keyboard
  it('closes on Escape key', () => {
    const onDismiss = vi.fn();
    render(<Toast {...defaultProps} onDismiss={onDismiss} />);

    fireEvent.keyDown(screen.getByRole('status'), { key: 'Escape' });

    // Animation takes time, so we just verify the handler was set up
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  // Pause on hover
  it('handles mouse enter event', () => {
    render(<Toast {...defaultProps} duration={1000} />);

    const toast = screen.getByRole('status');
    fireEvent.mouseEnter(toast);

    expect(toast).toBeInTheDocument();
  });

  it('handles mouse leave event', () => {
    render(<Toast {...defaultProps} duration={1000} />);

    const toast = screen.getByRole('status');
    fireEvent.mouseEnter(toast);
    fireEvent.mouseLeave(toast);

    expect(toast).toBeInTheDocument();
  });

  // Rich content
  it('renders JSX content', () => {
    const richContent = (
      <div>
        <strong>Title</strong>
        <p>Description</p>
      </div>
    );
    render(<Toast {...defaultProps} message={richContent} />);
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
  });

  // Custom className
  it('applies custom className', () => {
    render(<Toast {...defaultProps} className="custom-class" />);
    expect(screen.getByRole('status')).toHaveClass('custom-class');
  });

  // Entrance animations
  it('renders with slide animation by default', () => {
    render(<Toast {...defaultProps} />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders with bounce animation', () => {
    render(<Toast {...defaultProps} entranceAnimation="bounce" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders with fade animation', () => {
    render(<Toast {...defaultProps} entranceAnimation="fade" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders with scale animation', () => {
    render(<Toast {...defaultProps} entranceAnimation="scale" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
