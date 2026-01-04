import React, { useCallback, useMemo, memo } from 'react';
import { Label, Caption } from './Typography';
import { FormField } from '../FormField';
import { Checkbox } from './Checkbox';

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

  // Size mapping for Checkbox primitive
  const checkboxSize = useMemo(() => {
    const sizeMap: Record<'sm' | 'md' | 'lg', 'sm' | 'md' | 'lg'> = {
      sm: 'sm',
      md: 'md',
      lg: 'lg',
    };
    return sizeMap[size];
  }, [size]);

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
          <Checkbox
            key={option.value}
            id={optionId}
            name={name}
            checked={isChecked}
            onChange={() => !isDisabled && handleChange(option.value)}
            disabled={isDisabled}
            size={checkboxSize}
            variant="primary"
            label={option.label}
            description={option.description}
            containerClassName={isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
          />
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

