import React, { useState, useRef, useMemo, useCallback, ReactNode, memo, useId } from 'react';
import { Surface } from './Surface';
import { Button } from './Button';
import { Icon } from './Icon';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useSelect } from '../../hooks/useSelect';
import { Label, Caption } from './Typography';

export interface SelectOption {
  value: string | number;
  label: ReactNode;
  disabled?: boolean;
  group?: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string | number;
  defaultValue?: string | number;
  onChange: (value: string | number) => void;
  placeholder?: string;
  searchable?: boolean;
  multiple?: boolean;
  disabled?: boolean;
  error?: string;
  label?: string;
  helpText?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  maxHeight?: string;
}

/**
 * Select component - Dropdown select with search, multi-select, and custom styling.
 * Uses Surface component for consistent styling and design tokens.
 * 
 * @example
 * ```tsx
 * // Basic select
 * <Select
 *   options={[
 *     { value: '1', label: 'Option 1' },
 *     { value: '2', label: 'Option 2' },
 *   ]}
 *   value={selectedValue}
 *   onChange={setSelectedValue}
 * />
 * 
 * // Multi-select with search
 * <Select
 *   options={options}
 *   value={selectedValues}
 *   onChange={handleChange}
 *   multiple
 *   searchable
 *   placeholder="Select options..."
 * />
 * ```
 */
export const Select = memo(({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Select an option...',
  searchable = false,
  multiple = false,
  disabled = false,
  error,
  label,
  helpText,
  className = '',
  size = 'md',
  maxHeight = '300px',
}: SelectProps) => {
  const selectRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Use select hook for state and logic
  const {
    isOpen,
    setIsOpen,
    searchQuery,
    setSearchQuery,
    filteredOptions,
    groupedOptions,
    selectedLabel,
    isValueSelected,
    handleSelect: toggleOption,
    checkIsSelected,
  } = useSelect({
    options,
    value,
    defaultValue,
    multiple,
    searchable,
    placeholder,
  });

  // Handle option selection with onChange callback
  const handleSelect = useCallback(
    (optionValue: string | number) => {
      const newValue = toggleOption(optionValue);
      onChange(newValue as any);

      // Close dropdown for single-select
      if (!multiple) {
        setIsOpen(false);
        setSearchQuery('');
      }
    },
    [toggleOption, onChange, multiple, setIsOpen, setSearchQuery]
  );

  // Memoize size classes
  const sizeClasses = useMemo(() => ({
    sm: 'h-8 text-sm',
    md: 'h-10 text-sm',
    lg: 'h-12 text-base',
  }), []);

  // Check if option is selected
  const isSelected = useCallback(
    (optionValue: string | number) => {
      return checkIsSelected(optionValue);
    },
    [checkIsSelected]
  );

  // Close dropdown on outside click
  useClickOutside(selectRef, () => {
    if (isOpen) {
      setIsOpen(false);
      setSearchQuery('');
    }
  }, isOpen);

  // Focus search input when opened
  React.useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [isOpen, searchable]);

  // Toggle dropdown
  const handleToggle = useCallback(() => {
    if (!disabled) {
      setIsOpen(!isOpen);
      if (!isOpen) {
        setSearchQuery('');
      }
    }
  }, [disabled, isOpen, setIsOpen, setSearchQuery]);

  // Handle search input change
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  }, [setSearchQuery]);

  const selectId = useId();
  const errorId = error ? `${selectId}-error` : undefined;

  return (
    <div ref={selectRef} className={`relative ${className}`}>
      {label && (
        <Label className="mb-2 block" htmlFor={selectId}>{label}</Label>
      )}

      {/* Trigger Button */}
      <button
        onClick={handleToggle}
        disabled={disabled}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !isOpen) {
            e.preventDefault();
            handleToggle();
          } else if (e.key === 'Escape' && isOpen) {
            e.preventDefault();
            setIsOpen(false);
            setSearchQuery('');
          }
        }}
        className={`
          w-full ${sizeClasses[size]} px-[var(--space-md)] pr-[var(--space-lg)]
          bg-white rounded-[var(--radius-sm)]
          flex items-center justify-between
          transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]
          ${error ? 'bg-red-50 focus-visible:ring-2 focus-visible:ring-red-300' : 'focus-visible:ring-2 focus-visible:ring-[var(--primary)]'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer touch-manipulation active:scale-[0.98]'}
          ${isOpen ? 'ring-2 ring-[var(--primary)] ring-offset-1 shadow-md' : ''}
        `}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label || 'Select option'}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={errorId}
        id={selectId}
      >
        <span className={`flex-1 text-left truncate ${!isValueSelected ? 'text-gray-400' : 'text-gray-900'}`}>
          {selectedLabel}
        </span>
        <Icon 
          name="fa-chevron-down" 
          size="sm" 
          className={`text-gray-400 transition-transform duration-[var(--duration-base)] ease-[var(--ease-spring)] ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <Surface
          variant="default"
          shadow="2"
          className={`
            absolute z-[var(--z-dropdown)] w-full mt-2
            bg-white rounded-[var(--radius-md)]
            overflow-hidden
            animate-fadeInUp
            transition-all duration-[var(--duration-base)] ease-[var(--ease-spring)]
          `}
          padding="p-0"
          style={{
            animation: 'fadeInUp 0.2s ease-out',
          }}
        >
          {/* Search Input */}
          {searchable && (
            <div className="p-[var(--space-sm)] border-b border-gray-100">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search options..."
                className="w-full px-[var(--space-sm)] py-[var(--space-sm)] text-sm rounded-[var(--radius-sm)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus-visible:ring-offset-1 transition-all duration-[var(--duration-base)] touch-manipulation bg-gray-50"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}

          {/* Options List */}
          <div
            className="overflow-y-auto"
            style={{ maxHeight }}
            role="listbox"
            aria-label={label || 'Options'}
          >
            {Object.keys(groupedOptions.groups).length > 0 && (
              <>
                {Object.entries(groupedOptions.groups).map(([groupName, groupOptions]) => (
                  <div key={groupName}>
                    <div className="px-[var(--space-sm)] py-[var(--space-sm)] text-xs font-bold uppercase tracking-wider text-gray-500 bg-gray-50">
                      {groupName}
                    </div>
                    {groupOptions.map((option) => (
                      <SelectOption
                        key={option.value}
                        option={option}
                        isSelected={isSelected(option.value)}
                        onSelect={handleSelect}
                        multiple={multiple}
                      />
                    ))}
                  </div>
                ))}
              </>
            )}

            {groupedOptions.ungrouped.map((option) => (
              <SelectOption
                key={option.value}
                option={option}
                isSelected={isSelected(option.value)}
                onSelect={handleSelect}
                multiple={multiple}
              />
            ))}

            {filteredOptions.length === 0 && (
              <div className="px-[var(--space-md)] py-[var(--space-xl)] text-center text-sm text-gray-400">
                No options found
              </div>
            )}
          </div>
        </Surface>
      )}

      {/* Error/Help Text */}
      {error && (
        <Caption id={errorId} className="mt-1 text-red-500 text-xs flex items-center gap-1.5 animate-fadeInUp" role="alert" aria-live="polite">
          <Icon name="fa-exclamation-circle" size="xs" aria-hidden="true" />
          {error}
        </Caption>
      )}
      {helpText && !error && (
        <Caption className="mt-1 text-gray-400 text-xs flex items-center gap-1.5">
          <Icon name="fa-info-circle" size="xs" aria-hidden="true" />
          {helpText}
        </Caption>
      )}
    </div>
  );
});

interface SelectOptionProps {
  option: SelectOption;
  isSelected: boolean;
  onSelect: (value: string | number) => void;
  multiple: boolean;
}

const SelectOption = memo(({
  option,
  isSelected,
  onSelect,
  multiple,
}: SelectOptionProps) => {
  const handleClick = useCallback(() => {
    if (!option.disabled) {
      onSelect(option.value);
    }
  }, [option.disabled, option.value, onSelect]);

  return (
    <button
      onClick={handleClick}
      disabled={option.disabled}
      className={`
        w-full px-[var(--space-md)] py-[var(--space-sm)] text-left text-sm
        transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]
        flex items-center gap-[var(--space-sm)]
        min-h-[44px] touch-manipulation
        ${option.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-50 active:bg-gray-100'}
        ${isSelected ? 'bg-[var(--primary)]/10 text-[var(--primary)] font-medium' : 'text-gray-700'}
        focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-1
      `}
      role="option"
      aria-selected={isSelected}
    >
      {multiple && (
        <div className={`
          w-4 h-4 rounded border-2 flex items-center justify-center
          transition-all duration-[var(--duration-base)] ease-[var(--ease-spring)]
          ${isSelected ? 'bg-[var(--primary)] scale-110' : ''}
        `}>
          {isSelected && (
            <Icon name="fa-check" size="xs" className="text-white animate-scaleIn" aria-hidden="true" />
          )}
        </div>
      )}
      <span className="flex-1">{option.label}</span>
      {isSelected && !multiple && (
        <Icon name="fa-check" size="sm" className="text-[var(--primary)] animate-scaleIn" aria-hidden="true" />
      )}
    </button>
  );
});

SelectOption.displayName = 'SelectOption';

Select.displayName = 'Select';
