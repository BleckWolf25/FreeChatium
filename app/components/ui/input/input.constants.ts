/**
 * @file input.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Input component constants.
 *
 * @since 2025-10-25
 * @updated 2025-10-25
 */
// ---------- CONSTANTS
/**
 * CSS class mappings for input size variants
 * @constant {Object} INPUT_SIZES
 * @property {string} sm - Small: 32px height, 12px text, 12px horizontal padding
 * @property {string} md - Medium: 40px height, 16px text, 16px horizontal padding (default)
 * @property {string} lg - Large: 48px height, 18px text, 20px horizontal padding
 *
 * @example
 * ```tsx
 * // Using in Input component
 * <Input size="sm" placeholder="Small input" />
 * <Input size="md" placeholder="Medium input" />
 * <Input size="lg" placeholder="Large input" />
 * ```
 */
export const INPUT_SIZES = {
  sm: 'h-8 text-sm px-3',
  md: 'h-10 text-base px-4',
  lg: 'h-12 text-lg px-5',
} as const;

/**
 * CSS class mappings for input visual style variants
 * @constant {Object} INPUT_VARIANTS
 * @property {string} default - Standard input with border and background
 * @property {string} filled - Borderless input with filled background
 * @property {string} flushed - Bottom-border only input (commonly used in forms)
 * @property {string} unstyled - Minimal input with no borders or background
 *
 * @example
 * ```tsx
 * // Different visual styles
 * <Input variant="default" placeholder="Standard input" />
 * <Input variant="filled" placeholder="Filled input" />
 * <Input variant="flushed" placeholder="Flushed input" />
 * <Input variant="unstyled" placeholder="Unstyled input" />
 * ```
 */
export const INPUT_VARIANTS = {
  default:
    'border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg',
  filled: 'border-0 bg-gray-100 dark:bg-gray-700 rounded-lg',
  flushed:
    'border-0 border-b-2 border-gray-300 dark:border-gray-600 rounded-none px-0',
  unstyled: 'border-0 bg-transparent',
} as const;

/**
 * CSS class mappings for input validation status colors
 * @constant {Object} INPUT_STATUS_COLORS
 * @property {string} default - Standard focus state with blue theme
 * @property {string} error - Error state with red theme for invalid inputs
 * @property {string} success - Success state with green theme for valid inputs
 * @property {string} warning - Warning state with yellow theme for cautionary inputs
 *
 * @example
 * ```tsx
 * // Validation states
 * <Input status="error" placeholder="Invalid input" />
 * <Input status="success" placeholder="Valid input" />
 * <Input status="warning" placeholder="Warning input" />
 * ```
 */
export const INPUT_STATUS_COLORS = {
  default: 'focus:border-blue-500 focus:ring-blue-500',
  error: 'border-red-500 focus:border-red-500 focus:ring-red-500',
  success: 'border-green-500 focus:border-green-500 focus:ring-green-500',
  warning: 'border-yellow-500 focus:border-yellow-500 focus:ring-yellow-500',
} as const;

/**
 * CSS class mappings for label size variants (corresponding to input sizes)
 * @constant {Object} LABEL_SIZES
 * @property {string} sm - Extra small text for small inputs
 * @property {string} md - Small text for medium inputs (default)
 * @property {string} lg - Base text for large inputs
 *
 * @example
 * ```tsx
 * // Label with corresponding input size
 * <label className={LABEL_SIZES.sm}>Small Input</label>
 * <Input size="sm" />
 *
 * <label className={LABEL_SIZES.md}>Medium Input</label>
 * <Input size="md" />
 * ```
 */
export const LABEL_SIZES = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
} as const;

/**
 * Input mask patterns for common data formats
 * @constant {Object} MASK_PATTERNS
 * @property {string} phone - US phone number format: (###) ###-####
 * @property {string} card - Credit card format: #### #### #### ####
 * @property {string} date - Date format: ##/##/####
 *
 * @example
 * ```tsx
 * // Using masks in Input component
 * <Input mask="phone" placeholder="(555) 123-4567" />
 * <Input mask="card" placeholder="1234 5678 9012 3456" />
 * <Input mask="date" placeholder="MM/DD/YYYY" />
 * ```
 */
export const MASK_PATTERNS = {
  phone: '(###) ###-####',
  card: '#### #### #### ####',
  date: '##/##/####',
} as const;

/**
 * Regular expression patterns for input validation
 * @constant {Object} VALIDATION_PATTERNS
 * @property {RegExp} email - Basic email validation pattern
 * @property {RegExp} url - URL validation pattern (http/https optional www)
 * @property {RegExp} phone - International phone number validation pattern
 *
 * @example
 * ```tsx
 * // Using validation patterns
 * <Input
 *   pattern={VALIDATION_PATTERNS.email}
 *   placeholder="email@example.com"
 * />
 *
 * // Manual validation
 * const isValidEmail = VALIDATION_PATTERNS.email.test(emailValue);
 * ```
 */
export const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  url: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
  phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
} as const;
