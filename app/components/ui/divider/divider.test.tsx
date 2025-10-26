/**
 * @file divider.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Unit tests for Divider component.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- IMPORTS
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Divider } from './divider';

// ---------- TESTS
describe('Divider', () => {
  describe('Basic Rendering', () => {
    it('should render horizontal divider by default', () => {
      const { container } = render(<Divider />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toBeInTheDocument();
      expect(divider).toHaveAttribute('aria-orientation', 'horizontal');
    });

    it('should render vertical divider', () => {
      const { container } = render(<Divider orientation="vertical" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveAttribute('aria-orientation', 'vertical');
    });
  });

  describe('Label', () => {
    it('should render with label', () => {
      render(<Divider label="OR" />);
      expect(screen.getByText('OR')).toBeInTheDocument();
    });

    it('should render label with left alignment', () => {
      const { container } = render(<Divider label="Left" align="left" />);
      const wrapper = container.querySelector('[role="separator"]');
      expect(wrapper).toHaveClass('justify-start');
    });

    it('should render label with center alignment', () => {
      const { container } = render(<Divider label="Center" align="center" />);
      const wrapper = container.querySelector('[role="separator"]');
      expect(wrapper).toHaveClass('justify-center');
    });

    it('should render label with right alignment', () => {
      const { container } = render(<Divider label="Right" align="right" />);
      const wrapper = container.querySelector('[role="separator"]');
      expect(wrapper).toHaveClass('justify-end');
    });
  });

  describe('Thickness', () => {
    it('should render thin divider by default', () => {
      const { container } = render(<Divider />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('border-t');
    });

    it('should render medium thickness', () => {
      const { container } = render(<Divider thickness="medium" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('border-t-2');
    });

    it('should render thick divider', () => {
      const { container } = render(<Divider thickness="thick" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('border-t-4');
    });

    it('should apply vertical thickness classes', () => {
      const { container } = render(
        <Divider orientation="vertical" thickness="medium" />
      );
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('border-l-2');
    });
  });

  describe('Line Style', () => {
    it('should render solid line by default', () => {
      const { container } = render(<Divider />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('border-solid');
    });

    it('should render dashed line', () => {
      const { container } = render(<Divider lineStyle="dashed" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('border-dashed');
    });

    it('should render dotted line', () => {
      const { container } = render(<Divider lineStyle="dotted" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('border-dotted');
    });
  });

  describe('Spacing', () => {
    it('should apply medium spacing by default', () => {
      const { container } = render(<Divider />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('my-4');
    });

    it('should apply no spacing', () => {
      const { container } = render(<Divider spacing="none" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider?.className).not.toContain('my-');
    });

    it('should apply small spacing', () => {
      const { container } = render(<Divider spacing="sm" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('my-2');
    });

    it('should apply large spacing', () => {
      const { container } = render(<Divider spacing="lg" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('my-6');
    });

    it('should apply horizontal spacing for vertical divider', () => {
      const { container } = render(
        <Divider orientation="vertical" spacing="md" />
      );
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('mx-4');
    });
  });

  describe('ReactNode Label', () => {
    it('should render ReactNode as label', () => {
      render(
        <Divider label={<span data-testid="custom-label">Custom</span>} />
      );
      expect(screen.getByTestId('custom-label')).toBeInTheDocument();
    });
  });

  describe('Custom Color', () => {
    it('should apply custom color', () => {
      const { container } = render(<Divider color="#ff0000" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveStyle({ borderColor: '#ff0000' });
    });
  });

  describe('Animation', () => {
    it('should render with animation', () => {
      const { container } = render(<Divider animated />);
      expect(container.querySelector('[role="separator"]')).toBeInTheDocument();
    });
  });

  describe('Label Styling', () => {
    it('should apply custom label className', () => {
      render(<Divider label="Test" labelClassName="custom-label" />);
      const label = screen.getByText('Test');
      expect(label).toHaveClass('custom-label');
    });

    it('should apply label size', () => {
      render(<Divider label="Test" labelSize="lg" />);
      const label = screen.getByText('Test');
      expect(label).toHaveClass('text-lg');
    });
  });

  describe('Decorative Elements', () => {
    it('should render with dots decoration', () => {
      const { container } = render(<Divider decorative="dots" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider?.className).toContain('before:rounded-full');
    });

    it('should render with circles decoration', () => {
      const { container } = render(<Divider decorative="circles" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider?.className).toContain('before:rounded-full');
    });

    it('should render with squares decoration', () => {
      const { container } = render(<Divider decorative="squares" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider?.className).toContain('before:w-2');
    });
  });

  describe('Responsive', () => {
    it('should apply responsive classes', () => {
      const { container } = render(<Divider responsive />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider?.className).toContain('max-md');
    });
  });

  describe('Custom Props', () => {
    it('should apply custom className', () => {
      const { container } = render(<Divider className="custom-class" />);
      const divider = container.querySelector('[role="separator"]');
      expect(divider).toHaveClass('custom-class');
    });
  });

  describe('Accessibility', () => {
    it('should have separator role', () => {
      const { container } = render(<Divider />);
      expect(container.querySelector('[role="separator"]')).toBeInTheDocument();
    });

    it('should have correct aria-orientation', () => {
      const { container: horizontal } = render(
        <Divider orientation="horizontal" />
      );
      expect(horizontal.querySelector('[role="separator"]')).toHaveAttribute(
        'aria-orientation',
        'horizontal'
      );

      const { container: vertical } = render(
        <Divider orientation="vertical" />
      );
      expect(vertical.querySelector('[role="separator"]')).toHaveAttribute(
        'aria-orientation',
        'vertical'
      );
    });

    it('should apply aria-label', () => {
      const { container } = render(<Divider ariaLabel="Section divider" />);
      expect(container.querySelector('[role="separator"]')).toHaveAttribute(
        'aria-label',
        'Section divider'
      );
    });
  });
});
