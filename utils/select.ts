/**
 * Select component utility functions for filtering, grouping, and managing options.
 */

import { ReactNode } from 'react';

export interface SelectOption {
  value: string | number;
  label: ReactNode;
  disabled?: boolean;
  group?: string;
}

/**
 * Filters options based on a search query.
 * @param options - Array of select options
 * @param query - Search query string
 * @returns Filtered array of options
 */
export const filterSelectOptions = (
  options: SelectOption[],
  query: string
): SelectOption[] => {
  if (!query) return options;

  const lowerQuery = query.toLowerCase();
  return options.filter((opt) => {
    const labelText =
      typeof opt.label === 'string' ? opt.label : String(opt.label);
    return labelText.toLowerCase().includes(lowerQuery);
  });
};

/**
 * Groups options by their group property.
 * @param options - Array of select options
 * @returns Object with groups and ungrouped options
 */
export const groupSelectOptions = (
  options: SelectOption[]
): {
  groups: Record<string, SelectOption[]>;
  ungrouped: SelectOption[];
} => {
  const groups: Record<string, SelectOption[]> = {};
  const ungrouped: SelectOption[] = [];

  options.forEach((opt) => {
    if (opt.group) {
      if (!groups[opt.group]) {
        groups[opt.group] = [];
      }
      groups[opt.group].push(opt);
    } else {
      ungrouped.push(opt);
    }
  });

  return { groups, ungrouped };
};

/**
 * Gets the label for selected option(s) in a select component.
 * @param options - Array of select options
 * @param value - Selected value (single or array for multi-select)
 * @param placeholder - Placeholder text
 * @param multiple - Whether multi-select mode is enabled
 * @returns Label string or ReactNode
 */
export const getSelectedLabel = (
  options: SelectOption[],
  value: string | number | (string | number)[] | undefined,
  placeholder: string,
  multiple: boolean
): ReactNode => {
  if (multiple && Array.isArray(value)) {
    if (value.length === 0) return placeholder;
    if (value.length === 1) {
      const opt = options.find((o) => o.value === value[0]);
      return opt?.label || placeholder;
    }
    return `${value.length} selected`;
  }

  if (!multiple && value !== undefined) {
    const selected = options.find((o) => o.value === value);
    return selected?.label || placeholder;
  }

  return placeholder;
};

/**
 * Checks if an option is selected.
 * @param optionValue - The option value to check
 * @param selectedValue - Current selected value(s)
 * @param multiple - Whether multi-select mode is enabled
 * @returns True if the option is selected
 */
export const isOptionSelected = (
  optionValue: string | number,
  selectedValue: string | number | (string | number)[] | undefined,
  multiple: boolean
): boolean => {
  if (multiple && Array.isArray(selectedValue)) {
    return selectedValue.includes(optionValue);
  }
  return selectedValue === optionValue;
};

/**
 * Calculates new selected values when an option is selected/deselected.
 * @param optionValue - The option value being toggled
 * @param currentValue - Current selected value(s)
 * @param multiple - Whether multi-select mode is enabled
 * @returns New selected value(s)
 */
export const toggleSelectOption = (
  optionValue: string | number,
  currentValue: string | number | (string | number)[] | undefined,
  multiple: boolean
): string | number | (string | number)[] => {
  if (multiple) {
    const current = Array.isArray(currentValue) ? currentValue : [];
    return current.includes(optionValue)
      ? current.filter((v) => v !== optionValue)
      : [...current, optionValue];
  }
  return optionValue;
};

