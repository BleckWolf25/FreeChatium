/**
 * @file dropdown.types.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Dropdown component types.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- IMPORTS
import type { ReactNode } from 'react';

// ---------- TYPES
/**
 * Size variants for the Dropdown component
 * @typedef {'sm' | 'md' | 'lg'} DropdownSize
 *
 * @property {string} sm - Small: compact spacing and text
 * @property {string} md - Medium: standard spacing and text (default)
 * @property {string} lg - Large: generous spacing and larger text
 */
export type DropdownSize = 'sm' | 'md' | 'lg';

/**
 * Horizontal alignment options for dropdown menu positioning
 * @typedef {'left' | 'right' | 'center'} DropdownAlign
 *
 * @property {string} left - Aligns menu to the left edge of the trigger
 * @property {string} right - Aligns menu to the right edge of the trigger
 * @property {string} center - Centers menu relative to the trigger
 */
export type DropdownAlign = 'left' | 'right' | 'center';

/**
 * Vertical placement options for dropdown menu positioning
 * @typedef {'top' | 'bottom' | 'auto'} DropdownPlacement
 *
 * @property {string} top - Places menu above the trigger
 * @property {string} bottom - Places menu below the trigger (default)
 * @property {string} auto - Automatically chooses placement based on viewport space
 */
export type DropdownPlacement = 'top' | 'bottom' | 'auto';

/**
 * Animation variants for dropdown menu transitions
 * @typedef {'fade' | 'scale' | 'slide'} DropdownAnimation
 *
 * @property {string} fade - Smooth fade in/out transition
 * @property {string} scale - Scale and fade animation
 * @property {string} slide - Slide down animation with fade
 */
export type DropdownAnimation = 'fade' | 'scale' | 'slide';

// ---------- INTERFACES
/**
 * Properties for individual dropdown menu items
 * @interface DropdownItemProps
 *
 * @property {ReactNode} label - Display content for the item (text, icons, etc.)
 * @property {string} value - Unique identifier for the item
 * @property {ReactNode} [icon] - Optional icon displayed before the label
 * @property {boolean} [disabled=false] - Whether the item is disabled and non-interactive
 * @property {boolean} [destructive=false] - Applies destructive styling (usually red)
 * @property {boolean} [selected=false] - Whether the item is in selected state
 * @property {DropdownItem[]} [submenu] - Nested dropdown items for hierarchical menus
 * @property {function} [render] - Custom render function for complex item layouts
 * @property {function} [onClick] - Click handler for the item
 *
 * @example
 * ```tsx
 * // Basic item
 * const basicItem: DropdownItemProps = {
 *   label: 'Settings',
 *   value: 'settings',
 *   icon: <SettingsIcon />
 * };
 *
 * // Destructive item with custom handler
 * const deleteItem: DropdownItemProps = {
 *   label: 'Delete',
 *   value: 'delete',
 *   destructive: true,
 *   onClick: () => handleDelete()
 * };
 *
 * // Item with submenu
 * const nestedItem: DropdownItemProps = {
 *   label: 'More options',
 *   value: 'more',
 *   submenu: [
 *     { label: 'Option A', value: 'a' },
 *     { label: 'Option B', value: 'b' }
 *   ]
 * };
 * ```
 */
export interface DropdownItemProps {
  label: ReactNode;
  value: string;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
  selected?: boolean;
  submenu?: DropdownItem[];
  render?: (item: DropdownItemProps) => ReactNode;
  onClick?: () => void;
}

/**
 * Properties for dropdown divider elements
 * @interface DropdownDividerProps
 *
 * @property {'divider'} type - Identifies this as a divider element
 *
 * @example
 * ```tsx
 * // Using divider in dropdown items
 * const items: DropdownItem[] = [
 *   { label: 'Edit', value: 'edit' },
 *   { type: 'divider' },
 *   { label: 'Delete', value: 'delete', destructive: true }
 * ];
 * ```
 */
export interface DropdownDividerProps {
  type: 'divider';
}

/**
 * Properties for dropdown group containers
 * @interface DropdownGroupProps
 *
 * @property {'group'} type - Identifies this as a group container
 * @property {string} label - Group heading label
 * @property {DropdownItem[]} items - Items contained within this group
 *
 * @example
 * ```tsx
 * // Grouping related items
 * const items: DropdownItem[] = [
 *   {
 *     type: 'group',
 *     label: 'File Operations',
 *     items: [
 *       { label: 'New', value: 'new' },
 *       { label: 'Open', value: 'open' }
 *     ]
 *   },
 *   {
 *     type: 'group',
 *     label: 'Edit Operations',
 *     items: [
 *       { label: 'Copy', value: 'copy' },
 *       { label: 'Paste', value: 'paste' }
 *     ]
 *   }
 * ];
 * ```
 */
export interface DropdownGroupProps {
  type: 'group';
  label: string;
  items: DropdownItem[];
}

/**
 * Union type representing all possible dropdown item types
 * @typedef {DropdownItemProps | DropdownDividerProps | DropdownGroupProps} DropdownItem
 */
export type DropdownItem =
  | DropdownItemProps
  | DropdownDividerProps
  | DropdownGroupProps;

/**
 * Main properties for the Dropdown component
 * @interface DropdownProps
 *
 * @property {ReactNode} trigger - Element that triggers the dropdown when clicked
 * @property {DropdownItem[]} items - Array of items to display in the dropdown menu
 * @property {DropdownSize} [size='md'] - Size variant for the dropdown
 * @property {DropdownAlign} [align='left'] - Horizontal alignment of the menu
 * @property {DropdownPlacement} [placement='bottom'] - Vertical placement of the menu
 * @property {DropdownAnimation} [animation='fade'] - Animation variant for menu transitions
 * @property {boolean} [disabled=false] - Disables the dropdown trigger
 * @property {boolean} [loading=false] - Shows loading state in the dropdown
 * @property {string} [emptyMessage='No items'] - Message shown when items array is empty
 * @property {string} [className] - Additional CSS classes for the dropdown container
 * @property {string} [menuClassName] - Additional CSS classes for the dropdown menu
 * @property {boolean} [usePortal=true] - Renders menu in a portal for better z-index management
 * @property {boolean} [searchable=false] - Enables search/filter functionality
 * @property {string} [searchPlaceholder='Search...'] - Placeholder text for search input
 * @property {number} [maxHeight=300] - Maximum height of the dropdown menu in pixels
 * @property {boolean} [virtualScroll=false] - Enables virtual scrolling for large item lists
 * @property {boolean} [closeOnScroll=true] - Closes dropdown when user scrolls outside
 * @property {boolean} [open] - Controlled open state (use with onOpenChange)
 * @property {function} [onSelect] - Callback fired when an item is selected
 * @property {function} [onOpenChange] - Callback fired when open state changes
 *
 * @example
 * ```tsx
 * // Basic dropdown
 * <Dropdown
 *   trigger={<button>Options</button>}
 *   items={[
 *     { label: 'Edit', value: 'edit' },
 *     { label: 'Delete', value: 'delete', destructive: true }
 *   ]}
 *   onSelect={(value) => console.log('Selected:', value)}
 * />
 *
 * // Advanced dropdown with search and groups
 * <Dropdown
 *   trigger={<UserAvatar />}
 *   items={userMenuItems}
 *   size="lg"
 *   align="right"
 *   searchable
 *   searchPlaceholder="Search menu..."
 *   maxHeight={400}
 *   usePortal={false}
 *   onOpenChange={(open) => setMenuOpen(open)}
 * />
 *
 * // Loading state dropdown
 * <Dropdown
 *   trigger={<button>Loading...</button>}
 *   items={[]}
 *   loading
 *   emptyMessage="Loading items..."
 * />
 * ```
 */
export interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  size?: DropdownSize;
  align?: DropdownAlign;
  placement?: DropdownPlacement;
  animation?: DropdownAnimation;
  disabled?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
  menuClassName?: string;
  usePortal?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  maxHeight?: number;
  virtualScroll?: boolean;
  closeOnScroll?: boolean;
  open?: boolean;
  onSelect?: (value: string) => void;
  onOpenChange?: (open: boolean) => void;
}
