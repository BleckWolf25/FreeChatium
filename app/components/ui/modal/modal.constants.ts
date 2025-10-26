/**
 * @file modal.constants.ts
 *
 * @version 1.0.0
 * @author BleckWolf25
 * @contributors
 * @license MIT
 *
 * @description
 * Modal component constants for sizes and animations.
 *
 * @since 2025-10-26
 * @updated 2025-10-26
 */
// ---------- CONSTANTS
/**
 * CSS class mappings for modal size variants
 * @constant {Object} SIZE_CLASSES
 * @property {string} sm - Small modal: 400px max width, for compact dialogs
 * @property {string} md - Medium modal: 500px max width, standard dialog size
 * @property {string} lg - Large modal: 600px max width, for content-rich dialogs
 * @property {string} xl - Extra large modal: 800px max width, for complex forms
 * @property {string} full - Full screen modal: 100% viewport width and height, no rounded corners
 *
 * @example
 * ```tsx
 * // Applying size classes
 * <div className={clsx('mx-auto', SIZE_CLASSES.md)}>
 *   Modal content
 * </div>
 *
 * // Dynamic sizing
 * <div className={clsx('mx-auto', SIZE_CLASSES[size])}>
 *   Responsive modal
 * </div>
 *
 * // Full screen modal
 * <div className={SIZE_CLASSES.full}>
 *   Full screen content
 * </div>
 * ```
 */
export const SIZE_CLASSES = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-full w-full h-full m-0 rounded-none',
} as const;

/**
 * Spring animation configurations for modal entrance and exit transitions
 * @constant {Object} ANIMATION_CONFIGS
 * @property {Object} fade - Fade in/out animation
 * @property {Object} fade.from - Starting state: invisible
 * @property {Object} fade.enter - Entering state: fully visible
 * @property {Object} fade.leave - Leaving state: invisible
 * @property {Object} fade.config - Spring physics: tension 300, friction 25
 * @property {Object} slide-up - Slide up from bottom animation
 * @property {Object} slide-up.from - Starting state: invisible and slid down 20px
 * @property {Object} slide-up.enter - Entering state: visible and normal position
 * @property {Object} slide-up.leave - Leaving state: invisible and slid down 20px
 * @property {Object} slide-up.config - Spring physics: tension 280, friction 24
 * @property {Object} slide-down - Slide down from top animation
 * @property {Object} slide-down.from - Starting state: invisible and slid up 20px
 * @property {Object} slide-down.enter - Entering state: visible and normal position
 * @property {Object} slide-down.leave - Leaving state: invisible and slid up 20px
 * @property {Object} slide-down.config - Spring physics: tension 280, friction 24
 * @property {Object} scale - Scale up from center animation
 * @property {Object} scale.from - Starting state: invisible and scaled down
 * @property {Object} scale.enter - Entering state: visible and normal scale
 * @property {Object} scale.leave - Leaving state: invisible and scaled down
 * @property {Object} scale.config - Spring physics: tension 300, friction 26
 * @property {Object} none - No animation, immediate appearance
 * @property {Object} none.from - Static visible state
 * @property {Object} none.enter - Static visible state
 * @property {Object} none.leave - Static visible state
 * @property {Object} none.config - Zero duration configuration
 *
 * @example
 * ```tsx
 * // Using with react-spring useTransition
 * const transitions = useTransition(open, {
 *   ...ANIMATION_CONFIGS.fade,
 *   config: ANIMATION_CONFIGS.fade.config
 * });
 *
 * // Dynamic animation selection
 * const animation = ANIMATION_CONFIGS[animationType];
 * const springProps = useSpring(open ? animation.enter : animation.leave);
 *
 * // With custom config
 * const springProps = useSpring({
 *   ...ANIMATION_CONFIGS['slide-up'],
 *   config: { tension: 400, friction: 30 }
 * });
 * ```
 */
export const ANIMATION_CONFIGS = {
  fade: {
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
    config: { tension: 300, friction: 25 },
  },
  'slide-up': {
    from: { opacity: 0, transform: 'translateY(20px)' },
    enter: { opacity: 1, transform: 'translateY(0px)' },
    leave: { opacity: 0, transform: 'translateY(20px)' },
    config: { tension: 280, friction: 24 },
  },
  'slide-down': {
    from: { opacity: 0, transform: 'translateY(-20px)' },
    enter: { opacity: 1, transform: 'translateY(0px)' },
    leave: { opacity: 0, transform: 'translateY(-20px)' },
    config: { tension: 280, friction: 24 },
  },
  scale: {
    from: { opacity: 0, transform: 'scale(0.95)' },
    enter: { opacity: 1, transform: 'scale(1)' },
    leave: { opacity: 0, transform: 'scale(0.95)' },
    config: { tension: 300, friction: 26 },
  },
  none: {
    from: { opacity: 1 },
    enter: { opacity: 1 },
    leave: { opacity: 1 },
    config: { duration: 0 },
  },
} as const;

/**
 * CSS class mappings for backdrop blur intensity levels
 * @constant {Object} BACKDROP_BLUR_CLASSES
 * @property {string} none - No backdrop blur
 * @property {string} sm - Small blur: subtle background softening
 * @property {string} md - Medium blur: noticeable background blur
 * @property {string} lg - Large blur: strong background blur effect
 *
 * @example
 * ```tsx
 * // Applying backdrop blur
 * <div className={clsx('fixed inset-0', BACKDROP_BLUR_CLASSES.md)}>
 *   Modal backdrop
 * </div>
 *
 * // Dynamic blur intensity
 * <div className={clsx('backdrop', BACKDROP_BLUR_CLASSES[blurIntensity])}>
 *   Backdrop content
 * </div>
 *
 * // With background opacity
 * <div className={clsx(
 *   'bg-black/50',
 *   BACKDROP_BLUR_CLASSES.lg
 * )}>
 *   Semi-transparent blurred backdrop
 * </div>
 * ```
 */
export const BACKDROP_BLUR_CLASSES = {
  none: '',
  sm: 'backdrop-blur-sm',
  md: 'backdrop-blur-md',
  lg: 'backdrop-blur-lg',
} as const;

/**
 * Shake animation configuration for user feedback when clicking outside modal
 * @constant {Object} SHAKE_ANIMATION
 * @property {Object} from - Starting position: no translation
 * @property {Array} to - Keyframes for shake effect: left-right oscillation
 * @property {Object} config - Animation timing: 50ms duration for quick feedback
 *
 * @description
 * Provides haptic-like feedback when users interact with non-dismissible areas.
 * Used to indicate that clicking outside won't close the modal.
 *
 * @example
 * ```tsx
 * // Using with react-spring
 * const [shake, setShake] = useState(false);
 * const shakeProps = useSpring(shake ? SHAKE_ANIMATION.to : SHAKE_ANIMATION.from);
 *
 * // Trigger shake on click outside
 * const handleOverlayClick = () => {
 *   if (!closeOnOverlayClick) {
 *     setShake(true);
 *     setTimeout(() => setShake(false), 300);
 *   }
 * };
 *
 * // Applying to modal
 * <animated.div style={shakeProps} className="modal">
 *   Modal content
 * </animated.div>
 * ```
 */
export const SHAKE_ANIMATION = {
  from: { transform: 'translateX(0px)' },
  to: [
    { transform: 'translateX(-8px)' },
    { transform: 'translateX(8px)' },
    { transform: 'translateX(-8px)' },
    { transform: 'translateX(8px)' },
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(4px)' },
    { transform: 'translateX(0px)' },
  ],
  config: { duration: 50 },
} as const;
