/**
 * @file skeleton-wrapper.test.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * SkeletonWrapper test file.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SkeletonWrapper } from './skeleton-wrapper';
import { Skeleton } from './skeleton';

// ---------- TESTS
describe('SkeletonWrapper', () => {
  it('renders skeleton when loading is true', () => {
    const { container } = render(
      <SkeletonWrapper loading={true} skeleton={<Skeleton />}>
        <div>Content</div>
      </SkeletonWrapper>
    );
    expect(container.querySelector('[role="status"]')).toBeInTheDocument();
    expect(container.textContent).not.toContain('Content');
  });

  it('renders children when loading is false', () => {
    const { container } = render(
      <SkeletonWrapper loading={false} skeleton={<Skeleton />}>
        <div>Content</div>
      </SkeletonWrapper>
    );
    expect(container.textContent).toContain('Content');
    expect(container.querySelector('[role="status"]')).not.toBeInTheDocument();
  });

  it('applies fade-in animation by default', () => {
    const { container } = render(
      <SkeletonWrapper loading={false} skeleton={<Skeleton />}>
        <div>Content</div>
      </SkeletonWrapper>
    );
    expect(container.querySelector('.animate-in')).toBeInTheDocument();
  });

  it('does not apply fade-in when fadeIn is false', () => {
    const { container } = render(
      <SkeletonWrapper loading={false} skeleton={<Skeleton />} fadeIn={false}>
        <div>Content</div>
      </SkeletonWrapper>
    );
    expect(container.querySelector('.animate-in')).not.toBeInTheDocument();
  });
});
