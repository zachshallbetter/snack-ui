/**
 * Theme utility functions for working with design tokens.
 * Provides helper functions for consistent token usage.
 */

/**
 * Get a CSS variable value for a design token.
 * @param token - The token name (e.g., 'primary', 'radius-xl')
 * @returns CSS variable string (e.g., 'var(--primary)')
 * 
 * @example
 * ```tsx
 * const primaryColor = getToken('primary'); // 'var(--primary)'
 * const radius = getToken('radius-xl'); // 'var(--radius-xl)'
 * ```
 */
export const getToken = (token: string): string => {
  return `var(--${token})`;
};

/**
 * Color token names for type safety.
 */
export const ColorTokens = {
  // Brand
  primary: 'primary',
  
  // Accents
  cyan: 'cyan',
  lime: 'lime',
  banana: 'banana',
  ultra: 'ultra',
  orange: 'orange',
  
  // Neutrals
  blackberry: 'blackberry',
  surface: 'surface',
  canvas: 'canvas',
  overlay: 'overlay',
  
  // Status
  statusError: 'status-error',
  statusErrorLight: 'status-error-light',
  statusSuccess: 'status-success',
  statusSuccessLight: 'status-success-light',
  statusWarning: 'status-warning',
  statusWarningLight: 'status-warning-light',
  statusInfo: 'status-info',
  statusInfoLight: 'status-info-light',
} as const;

/**
 * Spacing token names.
 */
export const SpacingTokens = {
  xs: 'space-xs',
  sm: 'space-sm',
  md: 'space-md',
  lg: 'space-lg',
  xl: 'space-xl',
  '2xl': 'space-2xl',
  '3xl': 'space-3xl',
} as const;

/**
 * Border radius token names.
 */
export const RadiusTokens = {
  xs: 'radius-xs',
  sm: 'radius-sm',
  md: 'radius-md',
  lg: 'radius-lg',
  xl: 'radius-xl',
  '2xl': 'radius-2xl',
  full: 'radius-full',
} as const;

/**
 * Shadow token names.
 */
export const ShadowTokens = {
  '1': 'shadow-1',
  '2': 'shadow-2',
  '3': 'shadow-3',
  glass: 'shadow-glass',
} as const;

/**
 * Duration token names.
 */
export const DurationTokens = {
  fast: 'duration-fast',
  base: 'duration-base',
  slow: 'duration-slow',
  slower: 'duration-slower',
  slowest: 'duration-slowest',
} as const;

/**
 * Easing token names.
 */
export const EasingTokens = {
  out: 'ease-out',
  spring: 'ease-spring',
  bounce: 'ease-bounce',
} as const;

/**
 * Z-index token names.
 */
export const ZIndexTokens = {
  base: 'z-base',
  raised: 'z-raised',
  dropdown: 'z-dropdown',
  sticky: 'z-sticky',
  modal: 'z-modal',
  toast: 'z-toast',
  tooltip: 'z-tooltip',
} as const;

/**
 * Get a color token value.
 * @param color - Color token name
 * @returns CSS variable string
 */
export const getColorToken = (color: keyof typeof ColorTokens): string => {
  return getToken(ColorTokens[color]);
};

/**
 * Get a spacing token value.
 * @param spacing - Spacing token name
 * @returns CSS variable string
 */
export const getSpacingToken = (spacing: keyof typeof SpacingTokens): string => {
  return getToken(SpacingTokens[spacing]);
};

/**
 * Get a border radius token value.
 * @param radius - Radius token name
 * @returns CSS variable string
 */
export const getRadiusToken = (radius: keyof typeof RadiusTokens): string => {
  return getToken(RadiusTokens[radius]);
};

/**
 * Get a shadow token value.
 * @param shadow - Shadow token name
 * @returns CSS variable string
 */
export const getShadowToken = (shadow: keyof typeof ShadowTokens): string => {
  return getToken(ShadowTokens[shadow]);
};

/**
 * Get a duration token value.
 * @param duration - Duration token name
 * @returns CSS variable string
 */
export const getDurationToken = (duration: keyof typeof DurationTokens): string => {
  return getToken(DurationTokens[duration]);
};

/**
 * Get an easing token value.
 * @param easing - Easing token name
 * @returns CSS variable string
 */
export const getEasingToken = (easing: keyof typeof EasingTokens): string => {
  return getToken(EasingTokens[easing]);
};

/**
 * Get a z-index token value.
 * @param zIndex - Z-index token name
 * @returns CSS variable string
 */
export const getZIndexToken = (zIndex: keyof typeof ZIndexTokens): string => {
  return getToken(ZIndexTokens[zIndex]);
};

/**
 * Generate a Tailwind class with a token value.
 * Useful for arbitrary values in Tailwind.
 * 
 * @example
 * ```tsx
 * // Returns: "bg-[var(--primary)]"
 * tokenClass('bg', 'primary')
 * 
 * // Returns: "rounded-[var(--radius-xl)]"
 * tokenClass('rounded', 'radius-xl')
 * ```
 */
export const tokenClass = (property: string, token: string): string => {
  return `${property}-[var(--${token})]`;
};

/**
 * Common token class generators for frequently used patterns.
 */
export const TokenClasses = {
  /**
   * Background color classes
   */
  bg: {
    primary: tokenClass('bg', 'primary'),
    cyan: tokenClass('bg', 'cyan'),
    lime: tokenClass('bg', 'lime'),
    banana: tokenClass('bg', 'banana'),
    ultra: tokenClass('bg', 'ultra'),
    orange: tokenClass('bg', 'orange'),
    surface: tokenClass('bg', 'surface'),
    canvas: tokenClass('bg', 'canvas'),
    overlay: tokenClass('bg', 'overlay'),
    error: tokenClass('bg', 'status-error'),
    errorLight: tokenClass('bg', 'status-error-light'),
    success: tokenClass('bg', 'status-success'),
    successLight: tokenClass('bg', 'status-success-light'),
    warning: tokenClass('bg', 'status-warning'),
    warningLight: tokenClass('bg', 'status-warning-light'),
    info: tokenClass('bg', 'status-info'),
    infoLight: tokenClass('bg', 'status-info-light'),
  },
  
  /**
   * Text color classes
   */
  text: {
    primary: tokenClass('text', 'primary'),
    error: tokenClass('text', 'status-error'),
    success: tokenClass('text', 'status-success'),
    warning: tokenClass('text', 'status-warning'),
    info: tokenClass('text', 'status-info'),
  },
  
  /**
   * Border radius classes
   */
  rounded: {
    xs: tokenClass('rounded', 'radius-xs'),
    sm: tokenClass('rounded', 'radius-sm'),
    md: tokenClass('rounded', 'radius-md'),
    lg: tokenClass('rounded', 'radius-lg'),
    xl: tokenClass('rounded', 'radius-xl'),
    '2xl': tokenClass('rounded', 'radius-2xl'),
    full: tokenClass('rounded', 'radius-full'),
  },
  
  /**
   * Shadow classes
   */
  shadow: {
    '1': tokenClass('shadow', 'shadow-1'),
    '2': tokenClass('shadow', 'shadow-2'),
    '3': tokenClass('shadow', 'shadow-3'),
    glass: tokenClass('shadow', 'shadow-glass'),
  },
};

