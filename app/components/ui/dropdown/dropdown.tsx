/**
 * @file dropdown.tsx
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Dropdown UI element.
 *
 * @since 2025-10-25
 * @updated 2025-10-26
 */
// ---------- IMPORTS
'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { animated, useSpring } from 'react-spring';
import { clsx } from 'clsx';
import type {
  DropdownProps,
  DropdownItemProps,
  DropdownItem,
} from './dropdown.types';
import {
  SIZE_CLASSES,
  ALIGN_CLASSES,
  PLACEMENT_CLASSES,
  ANIMATION_CONFIGS,
  ITEM_HEIGHTS,
  SEARCH_DEBOUNCE_MS,
} from './dropdown.constants';
import { Spinner } from '../spinner';

// ---------- COMPONENT
/**
 * A highly customizable dropdown component with advanced features including:
 * - Multiple sizes, alignments, and animations
 * - Keyboard navigation and accessibility support
 * - Search filtering with debouncing
 * - Virtual scrolling for large datasets
 * - Portal rendering for z-index management
 * - Submenus and nested dropdowns
 * - Loading states and empty messages
 * - Custom item rendering
 *
 * @component
 * @example
 * ```tsx
 * // Basic dropdown
 * <Dropdown
 *   trigger={<Button>Open Menu</Button>}
 *   items={[
 *     { label: 'Profile', value: 'profile', icon: <UserIcon /> },
 *     { type: 'divider' },
 *     { label: 'Logout', value: 'logout', destructive: true }
 *   ]}
 *   onSelect={(value) => console.log(value)}
 * />
 *
 * // Advanced dropdown with search and groups
 * <Dropdown
 *   trigger={<UserAvatar />}
 *   items={[
 *     {
 *       type: 'group',
 *       label: 'Account',
 *       items: [
 *         { label: 'Settings', value: 'settings' },
 *         { label: 'Billing', value: 'billing' }
 *       ]
 *     },
 *     { type: 'divider' },
 *     { label: 'Logout', value: 'logout', destructive: true }
 *   ]}
 *   searchable
 *   searchPlaceholder="Search menu..."
 *   size="lg"
 *   align="right"
 *   usePortal
 *   maxHeight={400}
 * />
 *
 * // Controlled dropdown
 * <Dropdown
 *   trigger={<button>Options</button>}
 *   items={menuItems}
 *   open={isOpen}
 *   onOpenChange={setIsOpen}
 *   onSelect={handleSelect}
 * />
 * ```
 *
 * @param {ReactNode} trigger - Element that triggers the dropdown when clicked
 * @param {DropdownItem[]} items - Array of items to display in the dropdown menu
 * @param {DropdownSize} [size='md'] - Size variant for the dropdown
 * @param {DropdownAlign} [align='left'] - Horizontal alignment of the menu
 * @param {DropdownPlacement} [placement='auto'] - Vertical placement of the menu
 * @param {DropdownAnimation} [animation='slide'] - Animation variant for menu transitions
 * @param {boolean} [disabled=false] - Disables the dropdown trigger
 * @param {boolean} [loading=false] - Shows loading state in the dropdown
 * @param {string} [emptyMessage='No items found'] - Message shown when items array is empty
 * @param {string} [className] - Additional CSS classes for the dropdown container
 * @param {string} [menuClassName] - Additional CSS classes for the dropdown menu
 * @param {boolean} [usePortal=false] - Renders menu in a portal for better z-index management
 * @param {boolean} [searchable=false] - Enables search/filter functionality
 * @param {string} [searchPlaceholder='Search...'] - Placeholder text for search input
 * @param {number} [maxHeight=400] - Maximum height of the dropdown menu in pixels
 * @param {boolean} [virtualScroll=false] - Enables virtual scrolling for large item lists
 * @param {boolean} [closeOnScroll=true] - Closes dropdown when user scrolls outside
 * @param {boolean} [open] - Controlled open state (use with onOpenChange)
 * @param {function} [onSelect] - Callback fired when an item is selected
 * @param {function} [onOpenChange] - Callback fired when open state changes
 *
 * @returns {JSX.Element} Dropdown component with trigger and menu
 */
export function Dropdown({
  trigger,
  items,
  size = 'md',
  align = 'left',
  placement = 'auto',
  animation = 'slide',
  disabled = false,
  loading = false,
  emptyMessage = 'No items found',
  className,
  menuClassName,
  usePortal = false,
  searchable = false,
  searchPlaceholder = 'Search...',
  maxHeight = 400,
  virtualScroll = false,
  closeOnScroll = true,
  open,
  onSelect,
  onOpenChange,
}: DropdownProps) {
  /**
   * Internal state for uncontrolled open/close behavior
   * @type {[boolean, Function]}
   */
  const [internalOpen, setInternalOpen] = useState(false);

  /**
   * Determines if component is controlled (open prop provided) or uncontrolled
   * @type {boolean}
   */
  const isControlled = open !== undefined;

  /**
   * Current open state (controlled or uncontrolled)
   * @type {boolean}
   */
  const isOpen = isControlled ? open : internalOpen;

  /**
   * Index of currently focused item for keyboard navigation
   * @type {[number, Function]}
   */
  const [focusedIndex, setFocusedIndex] = useState(-1);

  /**
   * Text for screen reader announcements (search results, etc.)
   * @type {[string, Function]}
   */
  const [announceText, setAnnounceText] = useState('');

  /**
   * Ref for the dropdown trigger element
   * @type {React.RefObject<HTMLDivElement>}
   */
  const triggerRef = useRef<HTMLDivElement>(null);

  /**
   * Current search query for filtering
   * @type {[string, Function]}
   */
  const [searchQuery, setSearchQuery] = useState('');

  /**
   * Debounced search query to prevent excessive filtering
   * @type {[string, Function]}
   */
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');

  /**
   * Timeout reference for search debouncing
   * @type {React.MutableRefObject<NodeJS.Timeout | undefined>}
   */
  const searchTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  /**
   * Menu position for portal rendering
   * @type {[{top: number, left: number}, Function]}
   */
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

  /**
   * Actual calculated placement (accounts for auto placement)
   * @type {[DropdownPlacement, Function]}
   */
  const [actualPlacement, setActualPlacement] = useState(placement);

  /**
   * Currently open submenu value
   * @type {[string | null, Function]}
   */
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  /**
   * Submenu position (left or right of parent item)
   * @type {[('left' | 'right'), Function]}
   */
  const [submenuPosition, setSubmenuPosition] = useState<'left' | 'right'>(
    'right'
  );

  /**
   * Refs for submenu elements
   * @type {React.MutableRefObject<Map<string, HTMLDivElement>>}
   */
  const submenuRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  /**
   * Scroll offset for virtual scrolling
   * @type {[number, Function]}
   */
  const [scrollOffset, setScrollOffset] = useState(0);

  /**
   * Ref for the main dropdown container
   * @type {React.RefObject<HTMLDivElement>}
   */
  const dropdownRef = useRef<HTMLDivElement>(null);

  /**
   * Ref for the dropdown menu element
   * @type {React.RefObject<HTMLDivElement>}
   */
  const menuRef = useRef<HTMLDivElement>(null);

  /**
   * Ref for the search input element
   * @type {React.RefObject<HTMLInputElement>}
   */
  const searchInputRef = useRef<HTMLInputElement>(null);

  /**
   * Refs for individual menu item elements
   * @type {React.MutableRefObject<(HTMLButtonElement | null)[]>}
   */
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /**
   * Recursively flattens dropdown items to extract actionable items for keyboard navigation
   * @param {DropdownItem[]} itemList - Array of dropdown items to flatten
   * @returns {DropdownItemProps[]} Flat array of actionable items
   */
  const flattenItems = useCallback(function flatten(
    itemList: DropdownItem[]
  ): DropdownItemProps[] {
    const result: DropdownItemProps[] = [];
    itemList.forEach((item) => {
      if ('type' in item) {
        if (item.type === 'group') {
          result.push(...flatten(item.items));
        }
      } else if (!item.disabled) {
        result.push(item);
      }
    });
    return result;
  }, []);

  /**
   * Memoized array of actionable items for keyboard navigation
   * @type {DropdownItemProps[]}
   */
  const actionableItems = useMemo(
    () => flattenItems(items),
    [items, flattenItems]
  );

  /**
   * Filters dropdown items based on search query
   * @param {DropdownItem[]} itemList - Items to filter
   * @returns {DropdownItem[]} Filtered items matching search query
   */
  const filterItems = useCallback(
    function filter(itemList: DropdownItem[]): DropdownItem[] {
      if (!debouncedSearchQuery) return itemList;
      return itemList
        .map((item) => {
          if ('type' in item) {
            if (item.type === 'group') {
              const filtered = filter(item.items);
              return filtered.length > 0 ? { ...item, items: filtered } : null;
            }
            return item;
          }
          return item.label
            ?.toString()
            .toLowerCase()
            .includes(debouncedSearchQuery.toLowerCase())
            ? item
            : null;
        })
        .filter((item): item is DropdownItem => item !== null);
    },
    [debouncedSearchQuery]
  );

  /**
   * Memoized filtered items based on search query
   * @type {DropdownItem[]}
   */
  const filteredItems = useMemo(() => filterItems(items), [items, filterItems]);

  /**
   * Visible items for virtual scrolling (subset of filtered items)
   * @type {DropdownItem[]}
   */
  const visibleItems = useMemo(() => {
    if (!virtualScroll) return filteredItems;
    const itemHeight = ITEM_HEIGHTS[size];
    const startIndex = Math.floor(scrollOffset / itemHeight);
    const endIndex = Math.ceil((scrollOffset + maxHeight) / itemHeight);
    return filteredItems.slice(startIndex, endIndex);
  }, [filteredItems, virtualScroll, scrollOffset, maxHeight, size]);

  /**
   * Animation configuration for current animation variant
   * @type {Object}
   */
  const animConfig = ANIMATION_CONFIGS[animation];

  /**
   * Spring animation properties for menu transitions
   * @type {import('react-spring').SpringValue}
   */
  const springProps = useSpring({
    ...(isOpen ? animConfig.to : animConfig.from),
    config: { tension: 300, friction: 25 },
  });

  /**
   * Handles dropdown toggle (open/close)
   */
  const handleToggle = useCallback(() => {
    if (disabled) return;
    const newState = !isOpen;
    if (!isControlled) setInternalOpen(newState);
    onOpenChange?.(newState);
  }, [disabled, isOpen, isControlled, onOpenChange]);

  /**
   * Handles item selection with optional custom click handler
   * @param {string} value - Value of the selected item
   * @param {function} [onClick] - Custom click handler from item
   */
  const handleSelect = useCallback(
    (value: string, onClick?: () => void) => {
      onClick?.();
      onSelect?.(value);
      if (!isControlled) setInternalOpen(false);
      onOpenChange?.(false);
      setSearchQuery('');
      setFocusedIndex(-1);
      setOpenSubmenu(null);
    },
    [onSelect, onOpenChange, isControlled]
  );

  /**
   * Handles keyboard navigation and interactions
   * @param {React.KeyboardEvent} e - Keyboard event
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setFocusedIndex((prev) => {
            const next = prev < actionableItems.length - 1 ? prev + 1 : 0;
            itemRefs.current[next]?.focus();
            return next;
          });
          break;
        case 'ArrowUp':
          e.preventDefault();
          setFocusedIndex((prev) => {
            const next = prev > 0 ? prev - 1 : actionableItems.length - 1;
            itemRefs.current[next]?.focus();
            return next;
          });
          break;
        case 'Enter':
          if (searchable && e.currentTarget.tagName === 'INPUT') return;
          e.preventDefault();
          if (focusedIndex >= 0 && actionableItems[focusedIndex]) {
            const item = actionableItems[focusedIndex];
            if (item.submenu) {
              setOpenSubmenu(openSubmenu === item.value ? null : item.value);
            } else {
              handleSelect(item.value, item.onClick);
            }
          }
          break;
        case 'Escape':
          e.preventDefault();
          if (!isControlled) setInternalOpen(false);
          onOpenChange?.(false);
          setSearchQuery('');
          setFocusedIndex(-1);
          triggerRef.current?.focus();
          break;
        case 'ArrowRight':
          if (focusedIndex >= 0 && actionableItems[focusedIndex]?.submenu) {
            e.preventDefault();
            setOpenSubmenu(actionableItems[focusedIndex].value);
          }
          break;
        case 'ArrowLeft':
          if (openSubmenu) {
            e.preventDefault();
            setOpenSubmenu(null);
          }
          break;
      }
    },
    [
      isOpen,
      searchable,
      focusedIndex,
      actionableItems,
      handleSelect,
      openSubmenu,
      onOpenChange,
      isControlled,
    ]
  );

  /**
   * Effect for handling click outside and scroll events
   */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        if (!isControlled) setInternalOpen(false);
        onOpenChange?.(false);
        setSearchQuery('');
        setFocusedIndex(-1);
      }
    };

    const handleScroll = (event: Event) => {
      if (closeOnScroll && isOpen) {
        const target = event.target as Node;
        if (menuRef.current && !menuRef.current.contains(target)) {
          if (!isControlled) setInternalOpen(false);
          onOpenChange?.(false);
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      if (closeOnScroll) {
        window.addEventListener('scroll', handleScroll, true);
      }
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isOpen, closeOnScroll, onOpenChange, isControlled]);

  /**
   * Effect for focusing search input or trigger when dropdown opens/closes
   */
  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
    if (!isOpen) {
      triggerRef.current?.focus();
    }
  }, [isOpen, searchable]);

  /**
   * Effect for announcing search results to screen readers
   */
  useEffect(() => {
    if (searchable) {
      const count = flattenItems(filteredItems).length;
      setAnnounceText(`${count} ${count === 1 ? 'result' : 'results'} found`);
    }
  }, [filteredItems, searchable, flattenItems]);

  /**
   * Effect for debouncing search queries
   */
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, SEARCH_DEBOUNCE_MS);
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  /**
   * Effect for calculating submenu position based on viewport
   */
  useEffect(() => {
    if (openSubmenu && menuRef.current) {
      const submenuEl = submenuRefs.current.get(openSubmenu);
      if (submenuEl) {
        const rect = submenuEl.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const spaceRight = viewportWidth - rect.right;
        setSubmenuPosition(spaceRight < 200 ? 'left' : 'right');
      }
    }
  }, [openSubmenu]);

  /**
   * Effect for calculating menu position and placement
   */
  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;

      let finalPlacement = placement;
      if (placement === 'auto') {
        finalPlacement =
          spaceBelow < maxHeight && spaceAbove > spaceBelow ? 'top' : 'bottom';
      }
      setActualPlacement(finalPlacement);

      if (usePortal) {
        setMenuPosition({
          top: finalPlacement === 'top' ? rect.top : rect.bottom,
          left: rect.left,
        });
      }
    }
  }, [isOpen, usePortal, placement, maxHeight, setActualPlacement]);

  /**
   * Renders an individual menu item with proper accessibility attributes
   * @param {DropdownItemProps} item - Item to render
   * @param {number} itemIndex - Index in actionable items array
   * @param {boolean} isFocused - Whether item is currently focused
   * @returns {JSX.Element} Menu item element
   */
  const renderMenuItem = useCallback(
    (item: DropdownItemProps, itemIndex: number, isFocused: boolean) => (
      <button
        ref={(el) => {
          itemRefs.current[itemIndex] = el;
        }}
        role="menuitem"
        disabled={item.disabled}
        onClick={() => {
          if (item.submenu) {
            setOpenSubmenu(openSubmenu === item.value ? null : item.value);
          } else {
            handleSelect(item.value, item.onClick);
          }
        }}
        onKeyDown={handleKeyDown}
        className={clsx(
          'flex w-full items-center gap-2 transition-colors',
          'hover:bg-accent focus:bg-accent focus:outline-none',
          'disabled:pointer-events-none disabled:opacity-50',
          isFocused && 'bg-accent',
          item.destructive && 'text-danger hover:bg-danger/10',
          SIZE_CLASSES[size]
        )}
      >
        {item.icon && <span aria-hidden="true">{item.icon}</span>}
        <span className="flex-1 text-left">{item.label}</span>
        {item.selected && (
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-label="Selected"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
        {item.submenu && (
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        )}
      </button>
    ),
    [openSubmenu, handleSelect, handleKeyDown, size]
  );

  /**
   * Renders a dropdown item with support for submenus and custom rendering
   * @param {DropdownItemProps} item - Item to render
   * @param {number} _index - Original index in items array
   * @returns {JSX.Element} Dropdown item element
   */
  const renderItem = useCallback(
    (item: DropdownItemProps, _index: number) => {
      const itemIndex = actionableItems.findIndex(
        (ai) => ai.value === item.value
      );
      const isFocused = itemIndex === focusedIndex;
      const hasSubmenu = !!item.submenu;
      const isSubmenuOpen = openSubmenu === item.value;

      if (item.render) {
        return (
          <div
            key={item.value}
            role="button"
            tabIndex={0}
            onClick={() => handleSelect(item.value, item.onClick)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelect(item.value, item.onClick);
              }
            }}
          >
            {item.render(item)}
          </div>
        );
      }

      return (
        <div key={item.value} className="relative">
          {renderMenuItem(item, itemIndex, isFocused)}
          {hasSubmenu && isSubmenuOpen && (
            <div
              ref={(el) => {
                if (el) submenuRefs.current.set(item.value, el);
                else submenuRefs.current.delete(item.value);
              }}
              className={clsx(
                'bg-card text-card-foreground absolute top-0 min-w-[12rem] rounded-md border shadow-lg backdrop-blur-sm',
                submenuPosition === 'right'
                  ? 'left-full ml-1'
                  : 'right-full mr-1'
              )}
              role="menu"
            >
              <div className="py-1">
                {item.submenu?.map((subItem, subIndex) => {
                  if ('type' in subItem) {
                    if (subItem.type === 'divider') {
                      return (
                        <div
                          key={`sub-divider-${subIndex}`}
                          className="bg-border my-1 h-px"
                          role="separator"
                        />
                      );
                    }
                    return null;
                  }
                  return renderMenuItem(
                    subItem as DropdownItemProps,
                    -1,
                    false
                  );
                })}
              </div>
            </div>
          )}
        </div>
      );
    },
    [
      actionableItems,
      focusedIndex,
      openSubmenu,
      handleSelect,
      renderMenuItem,
      submenuPosition,
    ]
  );

  /**
   * Recursively renders dropdown items including groups and dividers
   * @param {DropdownItem[]} itemList - Items to render
   * @returns {React.ReactNode} Rendered dropdown items
   */
  const renderItems = useCallback(
    function render(itemList: DropdownItem[]): React.ReactNode {
      return itemList.map((item, index) => {
        if ('type' in item) {
          if (item.type === 'divider') {
            return (
              <div key={`divider-${index}`} className="bg-border my-1 h-px" />
            );
          }
          if (item.type === 'group') {
            return (
              <div key={`group-${index}`}>
                <div className="text-muted-foreground px-3 py-2 text-xs font-semibold">
                  {item.label}
                </div>
                {render(item.items)}
              </div>
            );
          }
        }
        return renderItem(item as DropdownItemProps, index);
      });
    },
    [renderItem]
  );

  /**
   * Renders the dropdown menu with search, loading states, and items
   * @returns {JSX.Element} Dropdown menu element
   */
  const renderMenu = () => (
    <animated.div
      ref={menuRef}
      role="menu"
      aria-orientation="vertical"
      aria-label="Dropdown menu"
      aria-activedescendant={
        focusedIndex >= 0 ? actionableItems[focusedIndex]?.value : undefined
      }
      style={usePortal ? { ...springProps, ...menuPosition } : springProps}
      className={clsx(
        'bg-card text-card-foreground z-50 min-w-[12rem] rounded-md border shadow-lg backdrop-blur-sm',
        usePortal ? 'fixed' : 'absolute',
        !usePortal && PLACEMENT_CLASSES[actualPlacement],
        !usePortal && ALIGN_CLASSES[align],
        menuClassName
      )}
    >
      {searchable && (
        <div className="border-b p-2">
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={searchPlaceholder}
            aria-label="Search items"
            className="w-full rounded border px-2 py-1 text-sm focus:ring-2 focus:outline-none"
          />
        </div>
      )}
      <div
        className="overflow-y-auto py-1"
        style={{ maxHeight: `${maxHeight}px` }}
        onScroll={(e) =>
          virtualScroll && setScrollOffset(e.currentTarget.scrollTop)
        }
      >
        {loading ? (
          <div
            className="flex items-center justify-center py-8"
            role="status"
            aria-live="polite"
          >
            <Spinner size="md" />
            <span className="sr-only">Loading...</span>
          </div>
        ) : (virtualScroll ? visibleItems : filteredItems).length === 0 ? (
          <div
            className="text-muted-foreground px-3 py-8 text-center text-sm"
            role="status"
          >
            {emptyMessage}
          </div>
        ) : (
          renderItems(virtualScroll ? visibleItems : filteredItems)
        )}
      </div>
      {searchable && (
        <div
          className="sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {announceText}
        </div>
      )}
    </animated.div>
  );

  // ---------- RENDER
  return (
    <div ref={dropdownRef} className={clsx('relative inline-block', className)}>
      <div
        ref={triggerRef}
        role="button"
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
          }
        }}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        {trigger}
      </div>

      {isOpen &&
        (usePortal ? createPortal(renderMenu(), document.body) : renderMenu())}
    </div>
  );
}
