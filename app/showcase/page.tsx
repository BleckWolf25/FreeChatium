/**
 * @file page.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * FreeChatium UI showcase page
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
/* eslint-disable no-console */
// ---------- IMPORTS
'use client';

import { useState } from 'react';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Skeleton } from '@/app/components/ui/skeleton';
import { Spinner } from '@/app/components/ui/spinner';
import { ThemeToggle } from '@/app/components/ui/theme-toggle';
import { Dropdown } from '@/app/components/ui/dropdown';
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from '@/app/components/ui/modal';
import { Divider } from '@/app/components/ui/divider';
import { Star, Heart, Trash2, Search } from 'lucide-react';
import { useModal } from '@/app/hooks';

// ---------- PAGE
export default function ShowcasePage() {
  const [inputValue, setInputValue] = useState('');
  const modal1 = useModal();
  const modal2 = useModal();
  const modal3 = useModal();
  const modal4 = useModal();
  const modal5 = useModal();
  const modal6 = useModal();
  const modal7 = useModal();
  const modal8 = useModal();

  // ---------- RENDER
  return (
    <div className="bg-background min-h-screen p-8">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-foreground text-4xl font-bold">UI Showcase</h1>
            <p className="text-muted-foreground mt-2">
              All components with theme support
            </p>
          </div>
          <ThemeToggle showLabel />
        </div>

        {/* Badges */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">
            Badges
          </h2>
          <div className="flex flex-wrap gap-3">
            <Badge>Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="success" dot pulse>
              Online
            </Badge>
            <Badge variant="danger" iconLeft={<Heart className="h-3 w-3" />}>
              Favorite
            </Badge>
          </div>
        </Card>

        {/* Buttons */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">
            Buttons
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="link">Link</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="success">Success</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button iconLeft={<Star className="h-4 w-4" />}>With Icon</Button>
              <Button loading>Loading</Button>
              <Button disabled>Disabled</Button>
              <Button iconOnly iconLeft={<Trash2 />} ariaLabel="Delete" />
            </div>
          </div>
        </Card>

        {/* Cards */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">Cards</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card variant="default">
              <h3 className="font-semibold">Default Card</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Standard card with shadow
              </p>
            </Card>
            <Card variant="outlined">
              <h3 className="font-semibold">Outlined Card</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Card with border
              </p>
            </Card>
            <Card variant="elevated">
              <h3 className="font-semibold">Elevated Card</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Card with strong shadow
              </p>
            </Card>
          </div>
        </Card>

        {/* Inputs */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">
            Inputs
          </h2>
          <div className="space-y-4">
            <Input
              label="Default Input"
              placeholder="Enter text..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <Input
              label="With Icon"
              placeholder="Search..."
              leftIcon={<Search className="h-4 w-4" />}
              clearable
            />
            <Input
              label="Success State"
              status="success"
              helperText="Looks good!"
              defaultValue="Valid input"
            />
            <Input
              label="Error State"
              status="error"
              errorText="This field is required"
            />
            <Input
              label="Warning State"
              status="warning"
              helperText="Please verify this"
            />
            <Input
              type="password"
              label="Password"
              placeholder="Enter password"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <Input variant="filled" placeholder="Filled variant" />
              <Input variant="flushed" placeholder="Flushed variant" />
            </div>
          </div>
        </Card>

        {/* Spinners */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">
            Spinners
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-6">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
              <Spinner size="xl" />
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Spinner color="primary" />
              <Spinner color="success" />
              <Spinner color="warning" />
              <Spinner color="destructive" />
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Spinner variant="circular" />
              <Spinner variant="dots" />
              <Spinner variant="bars" />
              <Spinner variant="pulse" />
            </div>
          </div>
        </Card>

        {/* Skeletons */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">
            Skeletons
          </h2>
          <div className="space-y-4">
            <Skeleton preset="text" />
            <Skeleton preset="avatar" />
            <Skeleton preset="card" />
            <div className="flex items-center gap-4">
              <Skeleton variant="circular" size={48} />
              <div className="flex-1">
                <Skeleton variant="text" count={2} randomize />
              </div>
            </div>
          </div>
        </Card>

        {/* Dropdown */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">
            Dropdown
          </h2>
          <Dropdown
            trigger={<Button>Open Menu</Button>}
            items={[
              { label: 'Profile', value: 'profile' },
              { label: 'Settings', value: 'settings' },
              { type: 'divider' },
              { label: 'Logout', value: 'logout', destructive: true },
            ]}
            onSelect={(value) => console.log('Selected:', value)}
          />
        </Card>

        {/* Modal */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">Modal</h2>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <Button onClick={modal1.open}>Basic Modal</Button>
            <Button onClick={modal2.open} variant="secondary">
              Sizes
            </Button>
            <Button onClick={modal3.open} variant="outline">
              Animations
            </Button>
            <Button onClick={modal4.open} variant="ghost">
              Alert Variant
            </Button>
            <Button onClick={modal5.open} variant="success">
              Loading State
            </Button>
            <Button onClick={modal6.open} variant="warning">
              No Close on Click
            </Button>
            <Button onClick={modal7.open} variant="destructive">
              Nested Modals
            </Button>
            <Button onClick={modal8.open} variant="link">
              Scrollable
            </Button>
          </div>

          {/* Basic Modal */}
          <Modal
            open={modal1.isOpen}
            onClose={modal1.close}
            ariaLabel="Basic modal"
          >
            <ModalHeader>
              <h3 className="text-lg font-semibold">Basic Modal</h3>
            </ModalHeader>
            <ModalBody>
              <p className="text-muted-foreground">
                This is a basic modal with header, body, and footer. Features:
              </p>
              <ul className="text-muted-foreground mt-2 list-disc space-y-1 pl-5">
                <li>Press ESC to close</li>
                <li>Click outside to close</li>
                <li>Focus trap inside modal</li>
                <li>Accessibility support</li>
                <li>React Spring animations</li>
              </ul>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={modal1.close}>
                Cancel
              </Button>
              <Button variant="primary" onClick={modal1.close}>
                Confirm
              </Button>
            </ModalFooter>
          </Modal>

          {/* Sizes Modal */}
          <Modal
            open={modal2.isOpen}
            onClose={modal2.close}
            size="lg"
            ariaLabel="Sizes demo"
          >
            <ModalHeader>
              <h3 className="text-lg font-semibold">Modal Sizes</h3>
            </ModalHeader>
            <ModalBody>
              <p className="text-muted-foreground mb-4">
                Available sizes: sm, md (default), lg, xl, full
              </p>
              <div className="space-y-2">
                <p className="text-sm">
                  <strong>sm:</strong> 400px max width
                </p>
                <p className="text-sm">
                  <strong>md:</strong> 600px max width
                </p>
                <p className="text-sm">
                  <strong>lg:</strong> 800px max width (current)
                </p>
                <p className="text-sm">
                  <strong>xl:</strong> 1000px max width
                </p>
                <p className="text-sm">
                  <strong>full:</strong> Full screen
                </p>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button onClick={modal2.close}>Close</Button>
            </ModalFooter>
          </Modal>

          {/* Animations Modal */}
          <Modal
            open={modal3.isOpen}
            onClose={modal3.close}
            animation="scale"
            ariaLabel="Animations demo"
          >
            <ModalHeader>
              <h3 className="text-lg font-semibold">Animations</h3>
            </ModalHeader>
            <ModalBody>
              <p className="text-muted-foreground mb-4">
                This modal uses scale animation. Available options:
              </p>
              <ul className="text-muted-foreground list-disc space-y-1 pl-5">
                <li>
                  <strong>fade:</strong> Fade in/out (default)
                </li>
                <li>
                  <strong>slide-up:</strong> Slide from bottom
                </li>
                <li>
                  <strong>slide-down:</strong> Slide from top
                </li>
                <li>
                  <strong>scale:</strong> Scale in/out (current)
                </li>
                <li>
                  <strong>none:</strong> No animation
                </li>
              </ul>
              <p className="text-muted-foreground mt-4 text-sm">
                Respects prefers-reduced-motion for accessibility
              </p>
            </ModalBody>
            <ModalFooter>
              <Button onClick={modal3.close}>Close</Button>
            </ModalFooter>
          </Modal>

          {/* Alert Variant Modal */}
          <Modal
            open={modal4.isOpen}
            onClose={modal4.close}
            variant="alert"
            ariaLabel="Delete confirmation"
            size="sm"
          >
            <ModalHeader>
              <h3 className="text-danger text-lg font-semibold">
                Delete Item?
              </h3>
            </ModalHeader>
            <ModalBody>
              <p className="text-muted-foreground">
                This action cannot be undone. The alert variant uses
                role=&quot;alertdialog&quot; for screen readers.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={modal4.close}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={modal4.close}>
                Delete
              </Button>
            </ModalFooter>
          </Modal>

          {/* Loading State Modal */}
          <Modal
            open={modal5.isOpen}
            onClose={modal5.close}
            loading
            ariaLabel="Loading content"
          />

          {/* No Close on Click Modal */}
          <Modal
            open={modal6.isOpen}
            onClose={modal6.close}
            closeOnOverlayClick={false}
            ariaLabel="No close on click"
          >
            <ModalHeader>
              <h3 className="text-lg font-semibold">Click Outside Disabled</h3>
            </ModalHeader>
            <ModalBody>
              <p className="text-muted-foreground">
                Try clicking outside - the modal will shake instead of closing!
                You must use the close button or press ESC.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button onClick={modal6.close}>Close</Button>
            </ModalFooter>
          </Modal>

          {/* Nested Modals */}
          <Modal
            open={modal7.isOpen}
            onClose={modal7.close}
            ariaLabel="Parent modal"
          >
            <ModalHeader>
              <h3 className="text-lg font-semibold">Nested Modals</h3>
            </ModalHeader>
            <ModalBody>
              <p className="text-muted-foreground mb-4">
                Modal stacking with proper z-index management. ESC closes only
                the top modal.
              </p>
              <Button onClick={modal8.open}>Open Nested Modal</Button>
            </ModalBody>
            <ModalFooter>
              <Button onClick={modal7.close}>Close</Button>
            </ModalFooter>
          </Modal>

          {/* Scrollable Modal */}
          <Modal
            open={modal8.isOpen}
            onClose={modal8.close}
            maxHeight="max-h-[60vh]"
            ariaLabel="Scrollable content"
          >
            <ModalHeader>
              <h3 className="text-lg font-semibold">Scrollable Content</h3>
            </ModalHeader>
            <ModalBody>
              <p className="text-muted-foreground mb-4">
                This modal has a max-height and scrollable content.
              </p>
              {Array.from({ length: 20 }).map((_, i) => (
                <p key={i} className="text-muted-foreground mb-2">
                  Line {i + 1}: Lorem ipsum dolor sit amet, consectetur
                  adipiscing elit.
                </p>
              ))}
            </ModalBody>
            <ModalFooter>
              <Button onClick={modal8.close}>Close</Button>
            </ModalFooter>
          </Modal>
        </Card>

        {/* Divider */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">
            Divider
          </h2>
          <div className="space-y-6">
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                Basic horizontal divider
              </p>
              <Divider />
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                With label (center)
              </p>
              <Divider label="OR" />
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                With label (left)
              </p>
              <Divider label="Section" align="left" />
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                With label (right)
              </p>
              <Divider label="End" align="right" />
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                Thickness variants
              </p>
              <div className="space-y-4">
                <Divider thickness="thin" />
                <Divider thickness="medium" />
                <Divider thickness="thick" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">Line styles</p>
              <div className="space-y-4">
                <Divider lineStyle="solid" />
                <Divider lineStyle="dashed" />
                <Divider lineStyle="dotted" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                Spacing variants
              </p>
              <div className="space-y-1">
                <p className="text-xs">None</p>
                <Divider spacing="none" />
                <p className="text-xs">Small</p>
                <Divider spacing="sm" />
                <p className="text-xs">Medium (default)</p>
                <Divider spacing="md" />
                <p className="text-xs">Large</p>
                <Divider spacing="lg" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                With icon/badge in label
              </p>
              <Divider label={<Badge variant="primary">New Section</Badge>} />
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">Custom color</p>
              <Divider color="#3b82f6" thickness="medium" />
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                Animated (fade-in)
              </p>
              <Divider animated label="Animated Divider" />
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">Label sizes</p>
              <div className="space-y-4">
                <Divider label="Extra Small" labelSize="xs" />
                <Divider label="Small" labelSize="sm" />
                <Divider label="Medium" labelSize="md" />
                <Divider label="Large" labelSize="lg" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                Decorative elements
              </p>
              <div className="space-y-4">
                <Divider decorative="dots" />
                <Divider decorative="circles" />
                <Divider decorative="squares" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground mb-3 text-sm">
                Vertical divider
              </p>
              <div
                className="flex items-center gap-4"
                style={{ height: '100px' }}
              >
                <span>Left</span>
                <Divider orientation="vertical" />
                <span>Middle</span>
                <Divider
                  orientation="vertical"
                  thickness="medium"
                  lineStyle="dashed"
                />
                <span>Right</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Color Palette */}
        <Card className="p-6">
          <h2 className="text-foreground mb-4 text-2xl font-semibold">
            Color Palette
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="bg-primary h-20 rounded-lg" />
              <p className="text-sm font-medium">Primary</p>
            </div>
            <div className="space-y-2">
              <div className="bg-secondary h-20 rounded-lg" />
              <p className="text-sm font-medium">Secondary</p>
            </div>
            <div className="space-y-2">
              <div className="bg-accent h-20 rounded-lg" />
              <p className="text-sm font-medium">Accent</p>
            </div>
            <div className="space-y-2">
              <div className="bg-muted h-20 rounded-lg" />
              <p className="text-sm font-medium">Muted</p>
            </div>
            <div className="space-y-2">
              <div className="bg-success h-20 rounded-lg" />
              <p className="text-sm font-medium">Success</p>
            </div>
            <div className="space-y-2">
              <div className="bg-warning h-20 rounded-lg" />
              <p className="text-sm font-medium">Warning</p>
            </div>
            <div className="space-y-2">
              <div className="bg-danger h-20 rounded-lg" />
              <p className="text-sm font-medium">Danger</p>
            </div>
            <div className="space-y-2">
              <div className="bg-info h-20 rounded-lg" />
              <p className="text-sm font-medium">Info</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
