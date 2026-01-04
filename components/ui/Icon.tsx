import React from 'react';
import { type PrimitiveSize } from './types';
import { sizeMap, cn } from './utils';

export type IconStyle = 'solid' | 'brands' | 'regular' | 'light' | 'duotone';

export interface IconProps {
  name: string; // FontAwesome icon name (e.g., 'fa-heart', 'fa-check', 'fa-cc-visa')
  size?: PrimitiveSize | '2xl' | '3xl';
  style?: IconStyle; // FontAwesome style: 'solid' (fas), 'brands' (fab), 'regular' (far), 'light' (fal), 'duotone' (fad)
  className?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
}

/**
 * Icon primitive - Consistent icon rendering wrapper
 * 
 * Simple wrapper around FontAwesome icons with consistent sizing using design tokens.
 * Supports all FontAwesome styles: solid (default), brands, regular, light, and duotone.
 * 
 * @example
 * ```tsx
 * // Basic solid icon (default)
 * <Icon name="fa-heart" />
 * 
 * // Icon with size
 * <Icon name="fa-check" size="lg" />
 * 
 * // Brand icon
 * <Icon name="fa-cc-visa" style="brands" />
 * 
 * // Icon with accessibility
 * <Icon name="fa-user" aria-label="User profile" />
 * ```
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 'md',
  style = 'solid',
  className = '',
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
}) => {
  const sizeClasses = sizeMap<PrimitiveSize | '2xl' | '3xl'>({
    xs: 'text-[8px]',
    sm: 'text-[10px]',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
  });

  // Map style to FontAwesome class prefix
  const stylePrefix = {
    solid: 'fas',
    brands: 'fab',
    regular: 'far',
    light: 'fal',
    duotone: 'fad',
  }[style];

  return (
    <i
      className={cn(stylePrefix, name, sizeClasses(size as PrimitiveSize | '2xl' | '3xl'), className)}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? (ariaLabel ? false : true)}
    />
  );
};

Icon.displayName = 'Icon';

