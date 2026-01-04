/**
 * Hook for managing select component state and logic.
 * Extracts filtering, grouping, and selection logic from Select component.
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  SelectOption,
  filterSelectOptions,
  groupSelectOptions,
  getSelectedLabel,
  isOptionSelected,
  toggleSelectOption,
} from '../utils/select';

export interface UseSelectOptions {
  options: SelectOption[];
  value?: string | number | (string | number)[];
  defaultValue?: string | number | (string | number)[];
  multiple?: boolean;
  searchable?: boolean;
  placeholder?: string;
}

export interface UseSelectReturn {
  // State
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;

  // Computed values
  currentValue: string | number | (string | number)[] | undefined;
  filteredOptions: SelectOption[];
  groupedOptions: {
    groups: Record<string, SelectOption[]>;
    ungrouped: SelectOption[];
  };
  selectedLabel: React.ReactNode;
  isValueSelected: boolean;

  // Actions
  handleSelect: (optionValue: string | number) => void;
  checkIsSelected: (optionValue: string | number) => boolean;
  toggleOption: (
    optionValue: string | number
  ) => string | number | (string | number)[];
}

/**
 * Hook for managing select component state and logic.
 *
 * @param options - Configuration options
 * @returns Select state and handlers
 *
 * @example
 * ```tsx
 * const {
 *   isOpen,
 *   setIsOpen,
 *   filteredOptions,
 *   selectedLabel,
 *   handleSelect,
 * } = useSelect({
 *   options: selectOptions,
 *   value: selectedValue,
 *   onChange: setSelectedValue,
 *   multiple: false,
 *   searchable: true,
 * });
 * ```
 */
export const useSelect = ({
  options,
  value,
  defaultValue,
  multiple = false,
  searchable = false,
  placeholder = 'Select an option...',
}: UseSelectOptions): UseSelectReturn => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Determine current value
  const currentValue = value !== undefined ? value : defaultValue;

  // Filter options based on search query
  const filteredOptions = useMemo(() => {
    if (!searchable || !searchQuery) return options;
    return filterSelectOptions(options, searchQuery);
  }, [options, searchQuery, searchable]);

  // Group options
  const groupedOptions = useMemo(() => {
    return groupSelectOptions(filteredOptions);
  }, [filteredOptions]);

  // Get selected label
  const selectedLabel = useMemo(() => {
    return getSelectedLabel(
      options,
      currentValue,
      placeholder,
      multiple
    );
  }, [options, currentValue, placeholder, multiple]);

  // Check if any value is selected
  const isValueSelected = useMemo(() => {
    if (multiple && Array.isArray(currentValue)) {
      return currentValue.length > 0;
    }
    return currentValue !== undefined;
  }, [multiple, currentValue]);

  // Handle option selection
  const handleSelect = useCallback(
    (optionValue: string | number) => {
      const newValue = toggleSelectOption(optionValue, currentValue, multiple);
      return newValue;
    },
    [currentValue, multiple]
  );

  // Check if option is selected
  const checkIsSelected = useCallback(
    (optionValue: string | number) => {
      return isOptionSelected(optionValue, currentValue, multiple);
    },
    [currentValue, multiple]
  );

  // Toggle option (returns new value, doesn't call onChange)
  const toggleOption = useCallback(
    (optionValue: string | number) => {
      return toggleSelectOption(optionValue, currentValue, multiple);
    },
    [currentValue, multiple]
  );

  return {
    searchQuery,
    setSearchQuery,
    isOpen,
    setIsOpen,
    currentValue,
    filteredOptions,
    groupedOptions,
    selectedLabel,
    isValueSelected,
    handleSelect,
    checkIsSelected,
    toggleOption,
  };
};

