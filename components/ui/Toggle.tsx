import React from 'react';
import { type PrimitiveSize } from './types';
import { cn, sizeMap, variantMap } from './utils';

export type ToggleVariant = 'primary' | 'success' | 'info' | 'warning' | 'error';

export interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  activeVariant?: ToggleVariant;
  size?: PrimitiveSize;
  children: React.ReactNode;
}

/**
 * Toggle primitive - Base toggle button component
 * 
 * Extracted from ToggleButton for reuse.
 * Simple toggle button without blob animations (animations added in ToggleGroup).
 * Designed for standalone use or composition in ToggleGroup.
 * 
 * @example
 * ```tsx
 * // Basic toggle
 * <Toggle isActive={isActive} onChange={() => setIsActive(!isActive)}>
 *   Option 1
 * </Toggle>
 * 
 * // Toggle with variant
 * <Toggle isActive={isActive} activeVariant="primary">
 *   Primary Option
 * </Toggle>
 * 
 * // Used in ToggleGroup (composition)
 * <ToggleGroup>
 *   <Toggle isActive={value === 'opt1'}>Option 1</Toggle>
 *   <Toggle isActive={value === 'opt2'}>Option 2</Toggle>
 * </ToggleGroup>
 * ```
 */
export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      isActive = false,
      activeVariant = 'info',
      size = 'md',
      children,
      className = '',
      type = 'button',
      ...props
    },
    ref
  ) => {
    // Size classes - Toggle only supports sm, md, lg
    const sizeClasses = sizeMap<'sm' | 'md' | 'lg'>({
      sm: 'px-4 py-1.5 text-[10px] leading-normal',
      md: 'px-5 py-2 text-xs leading-normal',
      lg: 'px-7 py-2.5 text-sm leading-normal',
    });

    // Active variant classes
    const activeVariantClasses = variantMap<ToggleVariant>({
      primary: 'bg-[var(--primary)] text-white',
      success: 'bg-emerald-500 text-white',
      info: 'bg-blue-500 text-white',
      warning: 'bg-amber-500 text-white',
      error: 'bg-red-500 text-white',
    });

    return (
      <button
        ref={ref}
        type={type}
        data-component="toggle"
        aria-pressed={isActive}
        className={cn(
          'rounded-full font-bold uppercase tracking-widest',
          'transition-all duration-[var(--duration-base)] ease-[var(--ease-spring)] cursor-pointer',
          'touch-manipulation leading-normal',
          'focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2',
          sizeClasses(size as 'sm' | 'md' | 'lg'),
          isActive
            ? `${activeVariantClasses(activeVariant as ToggleVariant)} scale-105 shadow-sm`
            : 'bg-transparent text-gray-500 active:scale-95',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Toggle.displayName = 'Toggle';

