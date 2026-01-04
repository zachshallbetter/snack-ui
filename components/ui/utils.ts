/**
 * Utility functions for UI Primitives
 * 
 * Shared utility functions used across primitive components.
 */

import { type ClassNameProps } from './types';

/**
 * Combines class names, filtering out falsy values
 * 
 * @example
 * ```tsx
 * cn('base-class', condition && 'conditional-class', className)
 * ```
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Creates a variant class map helper
 * 
 * @example
 * ```tsx
 * const variantClasses = variantMap({
 *   default: 'bg-white',
 *   primary: 'bg-blue-500',
 * });
 * 
 * variantClasses('primary') // 'bg-blue-500'
 * ```
 */
export function variantMap<T extends string>(
  map: Record<T, string>
): (variant: T) => string {
  return (variant: T) => map[variant] || '';
}

/**
 * Creates a size class map helper
 * 
 * @example
 * ```tsx
 * const sizeClasses = sizeMap({
 *   sm: 'text-sm',
 *   md: 'text-md',
 * });
 * 
 * sizeClasses('sm') // 'text-sm'
 * ```
 */
export function sizeMap<T extends string>(
  map: Record<T, string>
): (size: T) => string {
  return (size: T) => map[size] || '';
}

/**
 * Merges className props, ensuring proper spacing
 * 
 * @example
 * ```tsx
 * <div className={mergeClassName(baseClasses, props.className)} />
 * ```
 */
export function mergeClassName(
  base: string,
  additional?: string
): string {
  if (!additional) return base;
  return `${base} ${additional}`.trim();
}

/**
 * Type guard to check if a value is a valid variant
 */
export function isValidVariant<T extends string>(
  value: unknown,
  validVariants: readonly T[]
): value is T {
  return typeof value === 'string' && validVariants.includes(value as T);
}

/**
 * Type guard to check if a value is a valid size
 */
export function isValidSize<T extends string>(
  value: unknown,
  validSizes: readonly T[]
): value is T {
  return typeof value === 'string' && validSizes.includes(value as T);
}

/**
 * Gets a value from a map with a fallback
 */
export function getWithFallback<T, K extends string>(
  map: Record<K, T>,
  key: K | undefined,
  fallback: T
): T {
  if (!key || !(key in map)) return fallback;
  return map[key];
}

