import React, { useCallback, useMemo, memo } from 'react';
import { Label, Caption } from '../Typography';
import { FormField } from './FormField';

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

  // Size classes - memoized
  const sizeClasses = useMemo(() => ({
    sm: 'w-4 h-4 text-xs',
    md: 'w-5 h-5 text-sm',
    lg: 'w-6 h-6 text-base',
  }), []);

  const radioSize = useMemo(() => sizeClasses[size], [sizeClasses, size]);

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
          <label
            key={option.value}
            htmlFor={optionId}
            className={`
              flex items-start gap-[var(--space-sm)] cursor-pointer group
              ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {/* Radio Input (Hidden) */}
            <input
              type="radio"
              id={optionId}
              name={name}
              value={option.value}
              checked={isSelected}
              onChange={() => !isDisabled && handleChange(option.value)}
              disabled={isDisabled}
              className="sr-only"
              aria-describedby={option.description ? `${optionId}-desc` : undefined}
            />

            {/* Custom Radio Button */}
            <div className={`
              ${radioSize} rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5
              transition-all duration-[var(--duration-base)]
              ${isSelected 
                ? 'border-[var(--primary)] bg-[var(--primary)]' 
                : 'border-gray-300 bg-white group-hover:border-gray-400'
              }
              ${isDisabled ? 'cursor-not-allowed' : ''}
            `}>
              {isSelected && (
                <div className="w-2 h-2 rounded-full bg-white"></div>
              )}
            </div>

            {/* Label Content */}
            <div className="flex-1 min-w-0">
              <div className={`
                font-medium
                ${size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'}
                ${isSelected ? 'text-gray-900' : 'text-gray-700'}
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

