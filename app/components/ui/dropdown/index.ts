/**
 * @file index.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Dropdown component exports.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- EXPORTS
export { Dropdown } from './dropdown';
export {
  SIZE_CLASSES,
  ALIGN_CLASSES,
  PLACEMENT_CLASSES,
  ANIMATION_CONFIGS,
  ITEM_HEIGHTS,
  SEARCH_DEBOUNCE_MS,
} from './dropdown.constants';
export type {
  DropdownProps,
  DropdownItemProps,
  DropdownDividerProps,
  DropdownGroupProps,
  DropdownItem,
  DropdownSize,
  DropdownAlign,
  DropdownPlacement,
  DropdownAnimation,
} from './dropdown.types';
