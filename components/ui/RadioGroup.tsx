import React, { useCallback, useMemo, memo } from 'react';
import { Label, Caption } from './Typography';
import { FormField } from '../FormField';
import { Radio } from './Radio';

export interface RadioOption {
  value: string | number;
  label: React.ReactNode;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string | number;
  defaultValue?: string | number;
  onChange: (value: string | number) => void;
  name: string;
  label?: string;
  error?: string;
  helpText?: string;
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * RadioGroup component - Radio button group with proper form integration and accessibility.
 * Uses design tokens for consistent styling.
 * 
 * @example
 * ```tsx
 * <RadioGroup
 *   name="size"
 *   options={[
 *     { value: 'sm', label: 'Small' },
 *     { value: 'md', label: 'Medium' },
 *     { value: 'lg', label: 'Large' },
 *   ]}
 *   value={selectedSize}
 *   onChange={setSelectedSize}
 *   label="Select Size"
 * />
 * 
 * <RadioGroup
 *   name="theme"
 *   options={options}
 *   value={theme}
 *   onChange={setTheme}
 *   orientation="horizontal"
 *   size="lg"
 * />
 * ```
 */
export const RadioGroup: React.FC<RadioGroupProps> = memo(({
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
}) => {
  const currentValue = value !== undefined ? value : defaultValue;
  const groupId = React.useId();

  const handleChange = useCallback((optionValue: string | number) => {
    onChange(optionValue);
  }, [onChange]);

  // Size mapping for Radio primitive
  const radioSize = useMemo(() => {
    const sizeMap: Record<'sm' | 'md' | 'lg', 'sm' | 'md' | 'lg'> = {
      sm: 'sm',
      md: 'md',
      lg: 'lg',
    };
    return sizeMap[size];
  }, [size]);

  const content = (
    <div
      role="radiogroup"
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
        const isSelected = currentValue === option.value;
        const isDisabled = option.disabled;

        return (
          <Radio
            key={option.value}
            id={optionId}
            name={name}
            value={option.value}
            checked={isSelected}
            onChange={() => !isDisabled && handleChange(option.value)}
            disabled={isDisabled}
            size={radioSize}
            label={option.label}
            description={option.description}
            containerClassName={isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
          />
        );
      })}
    </div>
  );

  if (label || error || helpText) {
    return (
      <FormField
        label={label}
        error={error}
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

RadioGroup.displayName = 'RadioGroup';

