import React from 'react';
import { type PrimitiveSize, type PrimitiveVariant, type IconPosition } from './types';
import { Icon } from './Icon';
import { cn, variantMap, sizeMap } from './utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PrimitiveVariant;
  size?: PrimitiveSize;
  icon?: string;
  iconPosition?: IconPosition;
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  children?: React.ReactNode;
}

/**
 * Button primitive - Unified button component
 * 
 * Unifies IconButton, ToggleButton, ResetButton patterns into a single primitive.
 * Supports icon-only, text-only, and icon+text modes.
 * 
 * @example
 * ```tsx
 * // Text button
 * <Button variant="primary">Click me</Button>
 * 
 * // Icon-only button
 * <Button icon="fa-heart" aria-label="Like" />
 * 
 * // Icon + text button
 * <Button icon="fa-save" iconPosition="left">Save</Button>
 * 
 * // Loading state
 * <Button loading loadingText="Saving...">Save</Button>
 * ```
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'default',
      size = 'md',
      icon,
      iconPosition = 'left',
      fullWidth = false,
      loading = false,
      loadingText,
      children,
      className = '',
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isIconOnly = !children && !!icon;
    const isDisabled = disabled || loading;

    // Size classes with minimum touch targets for mobile
    const sizeClasses = sizeMap<PrimitiveSize>({
      xs: 'px-2 py-1 text-[8px] min-h-[32px]',
      sm: 'px-3 py-1.5 text-[9px] min-h-[36px]',
      md: isIconOnly ? 'min-w-[44px] min-h-[44px] w-10 h-10' : 'px-4 py-2 text-[10px] min-h-[44px]',
      lg: isIconOnly ? 'min-w-[48px] min-h-[48px] w-12 h-12' : 'px-6 py-3 text-xs min-h-[48px]',
      xl: isIconOnly ? 'min-w-[56px] min-h-[56px] w-16 h-16' : 'px-8 py-4 text-sm min-h-[56px]',
    });

    // Border radius classes
    const radiusClasses = sizeMap<PrimitiveSize>({
      xs: 'rounded-[var(--radius-sm)]',
      sm: 'rounded-[var(--radius-sm)]',
      md: isIconOnly ? 'rounded-[var(--radius-md)]' : 'rounded-[var(--radius-md)]',
      lg: isIconOnly ? 'rounded-[var(--radius-md)]' : 'rounded-[var(--radius-lg)]',
      xl: isIconOnly ? 'rounded-[var(--radius-lg)]' : 'rounded-[var(--radius-lg)]',
    });

    // Variant classes
    const variantClasses = variantMap<PrimitiveVariant>({
      default: 'bg-white border border-gray-100 text-gray-400 hover:text-gray-900 hover:border-gray-300 shadow-sm',
      primary: 'bg-[var(--primary)] text-white shadow-lg shadow-pink-200 hover:brightness-110',
      success: 'bg-gray-900 text-white hover:scale-110',
      info: 'bg-blue-100 text-blue-500 hover:scale-110',
      warning: 'bg-orange-50 text-orange-600 hover:brightness-95',
      error: 'bg-red-100 text-red-500 hover:scale-110',
      ghost: 'bg-transparent text-gray-400 hover:text-gray-900 hover:bg-gray-50',
      neutral: 'bg-gray-100 text-gray-600 hover:brightness-95',
      brand: 'bg-[var(--primary)] text-white shadow-sm shadow-pink-200',
    });

    // Icon size mapping (smaller than button size)
    const iconSizeMap: Record<PrimitiveSize, PrimitiveSize> = {
      xs: 'xs',
      sm: 'xs',
      md: 'sm',
      lg: 'md',
      xl: 'lg',
    };

    const iconSize = iconSizeMap[size];

    return (
      <button
        ref={ref}
        type={type}
        data-component="button"
        disabled={isDisabled}
        className={cn(
          'flex items-center justify-center',
          'transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]',
          'cursor-pointer select-none touch-manipulation',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2',
          'active:scale-95',
          sizeClasses(size as PrimitiveSize),
          radiusClasses(size as PrimitiveSize),
          variantClasses(variant as PrimitiveVariant),
          isDisabled && 'opacity-50 cursor-not-allowed active:scale-100',
          fullWidth && 'w-full',
          isIconOnly && 'p-0',
          className
        )}
        aria-label={isIconOnly && !props['aria-label'] ? icon : props['aria-label']}
        {...props}
      >
        {loading ? (
          <>
            <Icon name="fa-spinner" size={iconSize} className="animate-spin" aria-hidden="true" />
            {loadingText && <span className="ml-2">{loadingText}</span>}
          </>
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <Icon name={icon} size={iconSize} className={children ? 'mr-2' : ''} aria-hidden="true" />
            )}
            {children && <span>{children}</span>}
            {icon && iconPosition === 'right' && (
              <Icon name={icon} size={iconSize} className={children ? 'ml-2' : ''} aria-hidden="true" />
            )}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

