import React from 'react';
import { type PrimitiveSize } from './types';
import { Icon } from './Icon';
import { cn, sizeMap } from './utils';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  checked?: boolean;
  size?: PrimitiveSize;
  variant?: 'default' | 'primary';
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: string;
  containerClassName?: string;
}

/**
 * Checkbox primitive - Base checkbox component
 * 
 * Extracted from CheckboxGroup and BlobCheckbox for reuse.
 * Base checkbox rendering without blob animations (animations added in BlobCheckbox).
 * 
 * @example
 * ```tsx
 * // Basic checkbox
 * <Checkbox checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)} />
 * 
 * // Checkbox with label
 * <Checkbox 
 *   checked={isChecked} 
 *   onChange={(e) => setIsChecked(e.target.checked)}
 *   label="Accept terms"
 * />
 * 
 * // Checkbox with description
 * <Checkbox 
 *   checked={isChecked}
 *   label="Subscribe to newsletter"
 *   description="Get weekly updates"
 * />
 * 
 * // Error state
 * <Checkbox 
 *   checked={isChecked}
 *   label="Required field"
 *   error="This field is required"
 * />
 * ```
 */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      checked = false,
      size = 'md',
      variant = 'default',
      label,
      description,
      error,
      className = '',
      containerClassName = '',
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const checkboxId = id || React.useId();
    const descriptionId = description ? `${checkboxId}-desc` : undefined;
    const errorId = error ? `${checkboxId}-error` : undefined;

    // Size classes - Checkbox only supports sm, md, lg
    const sizeClasses = sizeMap<'sm' | 'md' | 'lg'>({
      sm: 'w-4 h-4 text-xs',
      md: 'w-5 h-5 text-sm',
      lg: 'w-6 h-6 text-base',
    });

    // Variant colors
    const variantColors = variant === 'primary'
      ? 'border-[var(--primary)] bg-[var(--primary)]'
      : 'border-gray-300 bg-white group-hover:border-gray-400';

    const checkedColors = checked
      ? variant === 'primary'
        ? 'border-[var(--primary)] bg-[var(--primary)]'
        : 'border-gray-900 bg-gray-900'
      : variantColors;

    // Label size classes
    const labelSizeClasses = sizeMap<'sm' | 'md' | 'lg'>({
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    });

    // Description size classes
    const descriptionSizeClasses = sizeMap<'sm' | 'md' | 'lg'>({
      sm: 'text-[10px]',
      md: 'text-xs',
      lg: 'text-sm',
    });

    const checkbox = (
      <div className={cn(
        sizeClasses(size as 'sm' | 'md' | 'lg'),
        'rounded-[var(--radius-sm)] border-2 flex items-center justify-center shrink-0',
        'transition-all duration-[var(--duration-base)] ease-[var(--ease-spring)]',
        checkedColors,
        error && 'border-red-500',
        disabled && 'opacity-50 cursor-not-allowed',
        !disabled && 'cursor-pointer touch-manipulation active:scale-95',
        'focus-within:ring-2 focus-within:ring-[var(--primary)] focus-within:ring-offset-2'
      )}>
        {checked && (
          <Icon 
            name="fa-check" 
            size={size === 'sm' ? 'xs' : size === 'lg' ? 'sm' : 'sm'} 
            className="text-white animate-scaleIn" 
            aria-hidden="true" 
          />
        )}
      </div>
    );

    // If no label, return just the checkbox
    if (!label) {
      return (
        <label
          htmlFor={checkboxId}
          className={cn(
            'inline-flex items-center cursor-pointer',
            disabled && 'cursor-not-allowed opacity-50',
            containerClassName
          )}
        >
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            checked={checked}
            disabled={disabled}
            className="sr-only"
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={cn(descriptionId, errorId)}
            {...props}
          />
          {checkbox}
        </label>
      );
    }

    // With label
    return (
      <div className={cn('flex flex-col gap-1', containerClassName)}>
        <label
          htmlFor={checkboxId}
          className={cn(
            'flex items-start gap-[var(--space-sm)] cursor-pointer group',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        >
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            checked={checked}
            disabled={disabled}
            className="sr-only"
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={cn(descriptionId, errorId)}
            {...props}
          />
          {checkbox}
          <div className="flex-1 min-w-0">
            <div className={cn(
              'font-medium',
              labelSizeClasses(size as 'sm' | 'md' | 'lg'),
              checked ? 'text-gray-900' : 'text-gray-700',
              disabled && 'text-gray-400',
              error && 'text-red-600'
            )}>
              {label}
            </div>
            {description && (
              <div
                id={descriptionId}
                className={cn(
                  'mt-1',
                  descriptionSizeClasses(size as 'sm' | 'md' | 'lg'),
                  'text-gray-500'
                )}
              >
                {description}
              </div>
            )}
          </div>
        </label>
        {error && (
          <div
            id={errorId}
            className={cn(
              'text-xs text-red-500',
              description && 'ml-[calc(var(--space-sm)+1.25rem)]' // Align with description
            )}
            role="alert"
            aria-live="polite"
          >
            {error}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

