import React, { useCallback, useMemo, memo } from 'react';
import { Label, Caption } from '../Typography';
import { FormField } from './FormField';

export interface CheckboxOption {
  value: string | number;
  label: React.ReactNode;
  description?: string;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  options: CheckboxOption[];
  value?: (string | number)[];
  defaultValue?: (string | number)[];
  onChange: (value: (string | number)[]) => void;
  name: string;
  label?: string;
  error?: string;
  helpText?: string;
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  min?: number;
  max?: number;
}

/**
 * CheckboxGroup component - Multiple selections with proper form handling and accessibility.
 * Uses design tokens for consistent styling.
 * 
 * @example
 * ```tsx
 * <CheckboxGroup
 *   name="interests"
 *   options={[
 *     { value: 'sports', label: 'Sports' },
 *     { value: 'music', label: 'Music' },
 *     { value: 'tech', label: 'Technology' },
 *   ]}
 *   value={selectedInterests}
 *   onChange={setSelectedInterests}
 *   label="Select Interests"
 * />
 * 
 * <CheckboxGroup
 *   name="features"
 *   options={options}
 *   value={features}
 *   onChange={setFeatures}
 *   orientation="horizontal"
 *   min={1}
 *   max={3}
 * />
 * ```
 */
export const CheckboxGroup: React.FC<CheckboxGroupProps> = memo(({
  options,
  value,
  defaultValue,
  onChange,
  name,
  label,
  error,
  helpText,
  orientation = 'vertical',
  size = 'md',
  className = '',
  min,
  max,
}) => {
  const currentValues = useMemo(() => {
    const vals = value !== undefined ? value : (defaultValue || []);
    return Array.isArray(vals) ? vals : [];
  }, [value, defaultValue]);

  const groupId = React.useId();

  const handleChange = useCallback((optionValue: string | number) => {
    const newValues = currentValues.includes(optionValue)
      ? currentValues.filter(v => v !== optionValue)
      : [...currentValues, optionValue];

    // Enforce min/max constraints
    if (min !== undefined && newValues.length < min) {
      return; // Don't allow unchecking if below minimum
    }
    if (max !== undefined && newValues.length > max) {
      return; // Don't allow checking if above maximum
    }

    onChange(newValues);
  }, [currentValues, onChange, min, max]);

  // Size classes - memoized
  const sizeClasses = useMemo(() => ({
    sm: 'w-4 h-4 text-xs',
    md: 'w-5 h-5 text-sm',
    lg: 'w-6 h-6 text-base',
  }), []);

  const checkboxSize = useMemo(() => sizeClasses[size], [sizeClasses, size]);

  const content = (
    <div
      role="group"
      aria-labelledby={label ? `${groupId}-label` : undefined}
      aria-describedby={error ? `${groupId}-error` : helpText ? `${groupId}-help` : undefined}
      className={`
        flex gap-[var(--space-md)]
        ${orientation === 'horizontal' ? 'flex-row flex-wrap' : 'flex-col'}
        ${className}
      `}
    >
      {options.map((option, index) => {
        const optionId = `${groupId}-option-${index}`;
        const isChecked = currentValues.includes(option.value);
        const isDisabled = option.disabled || 
          (min !== undefined && currentValues.length <= min && isChecked) ||
          (max !== undefined && currentValues.length >= max && !isChecked);

        return (
          <label
            key={option.value}
            htmlFor={optionId}
            className={`
              flex items-start gap-[var(--space-sm)] cursor-pointer group
              ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {/* Checkbox Input (Hidden) */}
            <input
              type="checkbox"
              id={optionId}
              name={name}
              value={option.value}
              checked={isChecked}
              onChange={() => !isDisabled && handleChange(option.value)}
              disabled={isDisabled}
              className="sr-only"
              aria-describedby={option.description ? `${optionId}-desc` : undefined}
            />

            {/* Custom Checkbox */}
            <div className={`
              ${checkboxSize} rounded-[var(--radius-sm)] border-2 flex items-center justify-center shrink-0 mt-0.5
              transition-all duration-[var(--duration-base)]
              ${isChecked 
                ? 'border-[var(--primary)] bg-[var(--primary)]' 
                : 'border-gray-300 bg-white group-hover:border-gray-400'
              }
              ${isDisabled ? 'cursor-not-allowed' : ''}
            `}>
              {isChecked && (
                <i className="fas fa-check text-white text-[10px]"></i>
              )}
            </div>

            {/* Label Content */}
            <div className="flex-1 min-w-0">
              <div className={`
                font-medium
                ${size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'}
                ${isChecked ? 'text-gray-900' : 'text-gray-700'}
                ${isDisabled ? 'text-gray-400' : ''}
              `}>
                {option.label}
              </div>
              {option.description && (
                <div
                  id={`${optionId}-desc`}
                  className={`
                    mt-1
                    ${size === 'sm' ? 'text-[10px]' : 'text-xs'}
                    text-gray-500
                  `}
                >
                  {option.description}
                </div>
              )}
            </div>
          </label>
        );
      })}
    </div>
  );

  // Validation message
  const validationMessage = useMemo(() => {
    if (min !== undefined && currentValues.length < min) {
      return `Please select at least ${min} option${min > 1 ? 's' : ''}`;
    }
    if (max !== undefined && currentValues.length > max) {
      return `Please select at most ${max} option${max > 1 ? 's' : ''}`;
    }
    return null;
  }, [min, max, currentValues.length]);

  const displayError = error || validationMessage;

  if (label || displayError || helpText) {
    return (
      <FormField
        label={label}
        error={displayError}
        helpText={helpText}
        id={groupId}
        className={className}
      >
        {content}
      </FormField>
    );
  }

  return content;
});

CheckboxGroup.displayName = 'CheckboxGroup';

