import React, { ReactNode } from 'react';
import { Label, Caption } from '../Typography';

export interface FormFieldProps {
  label?: string;
  error?: string;
  helpText?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
  labelClassName?: string;
  errorClassName?: string;
  helpTextClassName?: string;
  id?: string;
}

/**
 * FormField wrapper component - Provides consistent label, error, and help text layout.
 * Wraps form inputs for consistent spacing and accessibility.
 * 
 * @example
 * ```tsx
 * <FormField 
 *   label="Email" 
 *   error={errors.email}
 *   helpText="We'll never share your email"
 *   required
 * >
 *   <BlobInput type="email" />
 * </FormField>
 * ```
 */
export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  helpText,
  required = false,
  children,
  className = '',
  labelClassName = '',
  errorClassName = '',
  helpTextClassName = '',
  id,
}) => {
  const labelId = id ? `${id}-label` : undefined;
  const errorId = id ? `${id}-error` : undefined;
  const helpTextId = id ? `${id}-help` : undefined;

  return (
    <div 
      data-component="form-field"
      className={`flex flex-col gap-2 ${className}`}
    >
      {label && (
        <Label 
          id={labelId}
          htmlFor={id}
          className={`${required ? 'after:content-["*"] after:text-red-500 after:ml-1' : ''} ${labelClassName}`}
        >
          {label}
        </Label>
      )}
      
      <div className="relative">
        {children}
      </div>

      {error && (
        <Caption 
          id={errorId}
          className={`text-red-500 text-xs ${errorClassName}`}
          role="alert"
          aria-live="polite"
        >
          {error}
        </Caption>
      )}

      {helpText && !error && (
        <Caption 
          id={helpTextId}
          className={`text-gray-400 text-xs ${helpTextClassName}`}
        >
          {helpText}
        </Caption>
      )}
    </div>
  );
};

