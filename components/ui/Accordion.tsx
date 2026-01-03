import React, { ReactNode, memo, useCallback } from 'react';
import { Surface } from './Surface';
import { IconButton } from '../IconButton';
import { Label } from '../Typography';
import { useAccordion } from '../../hooks/useAccordion';

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  icon?: string;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpen?: string[];
  className?: string;
  onItemToggle?: (id: string, isOpen: boolean) => void;
}

/**
 * Accordion component - Collapsible content sections with keyboard navigation.
 * Uses Surface component for consistent styling.
 * 
 * @example
 * ```tsx
 * <Accordion 
 *   items={[
 *     { id: '1', title: 'Section 1', content: <p>Content 1</p> },
 *     { id: '2', title: 'Section 2', content: <p>Content 2</p> },
 *   ]}
 *   allowMultiple
 * />
 * 
 * <Accordion 
 *   items={items}
 *   defaultOpen={['1']}
 *   onItemToggle={(id, isOpen) => console.log(id, isOpen)}
 * />
 * ```
 */
export const Accordion: React.FC<AccordionProps> = memo(({
  items,
  allowMultiple = false,
  defaultOpen = [],
  className = '',
  onItemToggle,
}) => {
  // Use accordion hook for state management
  const { isOpen, toggle } = useAccordion({
    items,
    allowMultiple,
    defaultOpen,
    onItemToggle,
  });

  const handleKeyDown = useCallback((e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(id);
    }
  }, [toggle]);

  return (
    <div
      data-component="accordion"
      className={`flex flex-col gap-[var(--space-sm)] ${className}`}
    >
      {items.map((item) => {
        const itemIsOpen = isOpen(item.id);
        const isDisabled = item.disabled;

        const handleItemClick = useCallback(() => {
          toggle(item.id);
        }, [toggle, item.id]);

        const handleItemKeyDown = useCallback((e: React.KeyboardEvent) => {
          handleKeyDown(e, item.id);
        }, [handleKeyDown, item.id]);

        return (
          <Surface
            key={item.id}
            variant="default"
            shadow="1"
            className="overflow-hidden"
            padding="p-0"
          >
            {/* Header */}
            <button
              onClick={handleItemClick}
              onKeyDown={handleItemKeyDown}
              disabled={isDisabled}
              className={`
                w-full flex items-center justify-between p-[var(--space-md)]
                transition-colors duration-[var(--duration-base)]
                ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50 cursor-pointer'}
                focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-inset
              `}
              aria-expanded={itemIsOpen}
              aria-controls={`accordion-content-${item.id}`}
              aria-disabled={isDisabled}
            >
              <div className="flex items-center gap-3">
                {item.icon && (
                  <i className={`fas ${item.icon} text-gray-400`}></i>
                )}
                <Label className="text-left font-bold text-gray-900">
                  {item.title}
                </Label>
              </div>

              <IconButton
                icon="fa-chevron-down"
                size="sm"
                variant="ghost"
                className={`
                  transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)]
                  ${itemIsOpen ? 'rotate-180' : ''}
                `}
                aria-hidden="true"
              />
            </button>

            {/* Content */}
            <div
              id={`accordion-content-${item.id}`}
              className={`
                overflow-hidden
                transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)]
                ${itemIsOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}
              `}
            >
              <div className="p-[var(--space-md)] pt-0 border-t border-gray-100">
                {item.content}
              </div>
            </div>
          </Surface>
        );
      })}
    </div>
  );
});

Accordion.displayName = 'Accordion';

