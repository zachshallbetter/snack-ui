import React from 'react';
import { type PrimitiveSize } from './types';
import { cn, sizeMap } from './utils';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  checked?: boolean;
  size?: PrimitiveSize;
  label?: React.ReactNode;
  description?: React.ReactNode;
  containerClassName?: string;
}

/**
 * Radio primitive - Base radio button component
 * 
 * Extracted from RadioGroup for reuse.
 * Base radio button rendering designed for use in RadioGroup.
 * 
 * @example
 * ```tsx
 * // Basic radio
 * <Radio checked={isSelected} onChange={(e) => setIsSelected(e.target.checked)} />
 * 
 * // Radio with label
 * <Radio 
 *   checked={isSelected} 
 *   onChange={(e) => setIsSelected(e.target.checked)}
 *   label="Option 1"
 * />
 * 
 * // Radio with description
 * <Radio 
 *   checked={isSelected}
 *   label="Premium Plan"
 *   description="Best value for teams"
 * />
 * ```
 */
export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      checked = false,
      size = 'md',
      label,
      description,
      className = '',
      containerClassName = '',
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const radioId = id || React.useId();
    const descriptionId = description ? `${radioId}-desc` : undefined;

    // Size classes - Radio only supports sm, md, lg
    const sizeClasses = sizeMap<'sm' | 'md' | 'lg'>({
      sm: 'w-4 h-4 text-xs',
      md: 'w-5 h-5 text-sm',
      lg: 'w-6 h-6 text-base',
    });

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

    // Dot size (inner circle) - scales with radio size
    const dotSizeClasses = sizeMap<'sm' | 'md' | 'lg'>({
      sm: 'w-1.5 h-1.5',
      md: 'w-2 h-2',
      lg: 'w-2.5 h-2.5',
    });

    const radio = (
      <div className={cn(
        sizeClasses(size as 'sm' | 'md' | 'lg'),
        'rounded-full border-2 flex items-center justify-center shrink-0',
        'transition-all duration-[var(--duration-base)] ease-[var(--ease-spring)]',
        checked
          ? 'border-[var(--primary)] bg-[var(--primary)] shadow-sm shadow-pink-200'
          : 'border-gray-300 bg-white group-hover:border-gray-400',
        disabled && 'opacity-50 cursor-not-allowed',
        !disabled && 'cursor-pointer touch-manipulation active:scale-95',
        'focus-within:ring-2 focus-within:ring-[var(--primary)] focus-within:ring-offset-2'
      )}>
        {checked && (
          <div className={cn(
            'rounded-full bg-white animate-scaleIn', 
            dotSizeClasses(size as 'sm' | 'md' | 'lg')
          )} />
        )}
      </div>
    );

    // If no label, return just the radio
    if (!label) {
      return (
        <label
          htmlFor={radioId}
          className={cn(
            'inline-flex items-center cursor-pointer',
            disabled && 'cursor-not-allowed opacity-50',
            containerClassName
          )}
        >
          <input
            ref={ref}
            type="radio"
            id={radioId}
            checked={checked}
            disabled={disabled}
            className="sr-only"
            aria-describedby={descriptionId}
            {...props}
          />
          {radio}
        </label>
      );
    }

    // With label
    return (
      <label
        htmlFor={radioId}
        className={cn(
          'flex items-start gap-[var(--space-sm)] cursor-pointer group',
          disabled && 'cursor-not-allowed opacity-50',
          containerClassName
        )}
      >
        <input
          ref={ref}
          type="radio"
          id={radioId}
          checked={checked}
          disabled={disabled}
          className="sr-only"
          aria-describedby={descriptionId}
          {...props}
        />
        {radio}
        <div className="flex-1 min-w-0">
          <div className={cn(
            'font-medium',
            labelSizeClasses(size as 'sm' | 'md' | 'lg'),
            checked ? 'text-gray-900' : 'text-gray-700',
            disabled && 'text-gray-400'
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
    );
  }
);

Radio.displayName = 'Radio';

