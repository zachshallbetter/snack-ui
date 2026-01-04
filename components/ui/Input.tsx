import React from 'react';
import { type PrimitiveSize, type ValidationState } from './types';
import { Icon } from './Icon';
import { cn, sizeMap, variantMap } from './utils';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: PrimitiveSize;
  variant?: ValidationState | 'default' | 'success' | 'error';
  icon?: string;
  rightIcon?: string;
  onRightIconClick?: () => void;
  label?: string;
  error?: string;
  helpText?: string;
  containerClassName?: string;
}

/**
 * Input primitive - Base input component
 * 
 * Simple input without blob animations (animations added in BlobInput).
 * Base input functionality for standard form inputs.
 * 
 * @example
 * ```tsx
 * // Basic input
 * <Input value={value} onChange={(e) => setValue(e.target.value)} />
 * 
 * // Input with icon
 * <Input icon="fa-user" placeholder="Username" />
 * 
 * // Input with validation
 * <Input 
 *   value={email}
 *   variant="error"
 *   error="Invalid email"
 * />
 * 
 * // Input with label and help text
 * <Input 
 *   label="Email"
 *   helpText="We'll never share your email"
 *   type="email"
 * />
 * ```
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'md',
      variant = 'default',
      icon,
      rightIcon,
      onRightIconClick,
      label,
      error,
      helpText,
      className = '',
      containerClassName = '',
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id || React.useId();
    const errorId = error ? `${inputId}-error` : undefined;
    const helpTextId = helpText ? `${inputId}-help` : undefined;

    // Size classes
    const sizeClasses = sizeMap<PrimitiveSize>({
      xs: 'px-2 py-1 text-xs',
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-5 py-2.5 text-lg',
      xl: 'px-6 py-3 text-xl',
    });

    // Variant/validation state classes
    const variantClasses = variantMap<ValidationState | 'default'>({
      default: 'border-gray-300 focus:border-gray-400 focus:ring-gray-400',
      idle: 'border-gray-300 focus:border-gray-400 focus:ring-gray-400',
      validating: 'border-blue-400 focus:border-blue-500 focus:ring-blue-500',
      success: 'border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500',
      error: 'border-red-400 focus:border-red-500 focus:ring-red-500',
    });

    const validationVariant = error ? 'error' : variant;

    // Icon size mapping
    const iconSizeMap: Record<PrimitiveSize, PrimitiveSize> = {
      xs: 'xs',
      sm: 'sm',
      md: 'md',
      lg: 'md',
      xl: 'lg',
    };

    const iconSize = iconSizeMap[size];

    const input = (
      <div className={cn('relative', containerClassName)}>
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <Icon name={icon} size={iconSize} aria-hidden="true" />
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          className={cn(
            'w-full rounded-[var(--radius-md)] border-2',
            'transition-colors duration-[var(--duration-base)]',
            'focus:outline-none focus:ring-2 focus:ring-offset-0',
            sizeClasses(size as PrimitiveSize),
            variantClasses(validationVariant as ValidationState | 'default'),
            icon && 'pl-10',
            (rightIcon || onRightIconClick) && 'pr-10',
            disabled && 'opacity-50 cursor-not-allowed bg-gray-50',
            className
          )}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={cn(errorId, helpTextId)}
          {...props}
        />
        {rightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className={cn(
              'absolute right-3 top-1/2 -translate-y-1/2',
              'text-gray-400 hover:text-gray-600',
              'transition-colors',
              !onRightIconClick && 'pointer-events-none'
            )}
            aria-label="Toggle"
          >
            <Icon name={rightIcon} size={iconSize} aria-hidden="true" />
          </button>
        )}
      </div>
    );

    // If no label/error/helpText, return just the input
    if (!label && !error && !helpText) {
      return input;
    }

    // With label/error/helpText
    return (
      <div className={cn('flex flex-col gap-2', containerClassName)}>
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        {input}
        {error && (
          <div
            id={errorId}
            className="text-xs text-red-500"
            role="alert"
            aria-live="polite"
          >
            {error}
          </div>
        )}
        {helpText && !error && (
          <div id={helpTextId} className="text-xs text-gray-500">
            {helpText}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

