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
import { Star, Heart, Trash2, Search } from 'lucide-react';

// ---------- PAGE
export default function ShowcasePage() {
  const [inputValue, setInputValue] = useState('');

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
