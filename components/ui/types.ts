import type React from 'react';

/**
 * Shared TypeScript types for UI Primitives
 * 
 * Common types used across all primitive components.
 * These types provide consistency and type safety.
 */

/**
 * Common size variants used across primitives
 */
export type PrimitiveSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Common color variants used across primitives
 */
export type PrimitiveVariant = 'default' | 'primary' | 'success' | 'info' | 'warning' | 'error' | 'ghost' | 'neutral' | 'brand';

/**
 * Validation state for form inputs
 */
export type ValidationState = 'idle' | 'validating' | 'success' | 'error';

/**
 * Shape variants for badges and similar components
 */
export type ShapeVariant = 'rounded' | 'pill' | 'square';

/**
 * Icon position relative to text
 */
export type IconPosition = 'left' | 'right';

/**
 * Loading state for buttons and interactive components
 */
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

/**
 * Common spacing values using design tokens
 */
export type Spacing = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Common border radius values using design tokens
 */
export type BorderRadius = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

/**
 * Common shadow levels using design tokens
 */
export type ShadowLevel = 'none' | '1' | '2' | '3' | 'glass';

/**
 * Common animation durations using design tokens
 */
export type Duration = 'fast' | 'base' | 'slow' | 'slower' | 'slowest';

/**
 * Common easing curves using design tokens
 */
export type Easing = 'out' | 'spring' | 'bounce';

/**
 * Component with className prop pattern
 */
export interface ClassNameProps {
  className?: string;
}

/**
 * Component with style prop pattern
 */
export interface StyleProps {
  style?: React.CSSProperties;
}

/**
 * Component with id prop pattern
 */
export interface IdProps {
  id?: string;
}

/**
 * Common HTML attributes combined
 */
export interface CommonHTMLProps extends ClassNameProps, StyleProps, IdProps {
  'data-testid'?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

