import React, { ReactNode } from 'react';
import { Label, Caption } from './ui/Typography';
import { Icon } from './ui/Icon';

export interface FormFieldProps {
  label?: string;
  error?: string;
  hint?: string;
  helpText?: string; // Alias for hint for backwards compatibility
  required?: boolean;
  children: ReactNode;
  className?: string;
  htmlFor?: string;
  id?: string; // Alias for htmlFor for backwards compatibility
}

/**
 * FormField component - Wrapper for form inputs with label, error, and hint support.
 * Provides consistent form field styling and accessibility.
 * 
 * @example
 * ```tsx
 * <FormField label="Email" error={errors.email} required>
 *   <BlobInput type="email" />
 * </FormField>
 * 
 * <FormField label="Password" hint="Must be at least 8 characters">
 *   <BlobInput type="password" />
 * </FormField>
 * ```
 */
export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  hint,
  helpText,
  required = false,
  children,
  className = '',
  htmlFor,
  id,
}) => {
  // Support both hint and helpText for backwards compatibility
  const displayHint = hint || helpText;
  const fieldId = htmlFor || id || React.useId();
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  const ariaDescribedBy = [
    error ? errorId : null,
    displayHint ? hintId : null,
  ].filter(Boolean).join(' ') || undefined;

  return (
    <div 
      data-component="form-field" 
      className={`space-y-2 ${className}`}
    >
      {label && (
        <Label 
          htmlFor={htmlFor || fieldId}
          className={`block ${error ? 'text-red-500' : 'text-gray-400'}`}
        >
          {label}
          {required && (
            <span className="text-red-500 ml-1" aria-label="required">
              *
            </span>
          )}
        </Label>
      )}

      <div className="relative">
        {React.isValidElement(children) && React.cloneElement(children as React.ReactElement<any>, {
          'aria-describedby': ariaDescribedBy,
          'aria-invalid': error ? 'true' : undefined,
          id: htmlFor || fieldId,
        })}
      </div>

      {error && (
        <div 
          id={errorId}
          className="flex items-center gap-2 text-red-500 animate-fadeInUp"
          role="alert"
          aria-live="polite"
          aria-atomic="true"
        >
          <Icon name="fa-exclamation-circle" size="xs" className="shrink-0 animate-scaleIn" aria-hidden="true" />
          <Caption className="text-[10px] font-bold">{error}</Caption>
        </div>
      )}

      {displayHint && !error && (
        <div 
          id={hintId}
          className="flex items-center gap-2 text-gray-400"
        >
          <Icon name="fa-info-circle" size="xs" aria-hidden="true" />
          <Caption className="text-[10px]">{displayHint}</Caption>
        </div>
      )}
    </div>
  );
};

