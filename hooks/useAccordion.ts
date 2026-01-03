/**
 * Hook for managing accordion component state and behavior.
 * Handles single/multiple open modes, toggling, and keyboard interactions.
 */

import { useState, useCallback, useMemo } from 'react';

export interface AccordionItem {
  id: string;
  disabled?: boolean;
}

export interface UseAccordionOptions {
  /**
   * Array of accordion items
   */
  items: AccordionItem[];
  /**
   * Whether multiple items can be open simultaneously
   */
  allowMultiple?: boolean;
  /**
   * IDs of items that should be open by default
   */
  defaultOpen?: string[];
  /**
   * Callback when an item is toggled
   */
  onItemToggle?: (id: string, isOpen: boolean) => void;
}

export interface UseAccordionReturn {
  /**
   * Set of currently open item IDs
   */
  openItems: Set<string>;
  /**
   * Check if an item is open
   */
  isOpen: (id: string) => boolean;
  /**
   * Toggle an item open/closed
   */
  toggle: (id: string) => void;
  /**
   * Open an item
   */
  open: (id: string) => void;
  /**
   * Close an item
   */
  close: (id: string) => void;
  /**
   * Close all items
   */
  closeAll: () => void;
  /**
   * Open all items (only works if allowMultiple is true)
   */
  openAll: () => void;
}

/**
 * Hook for managing accordion state and behavior.
 *
 * @param options - Accordion configuration
 * @returns Accordion state and control functions
 *
 * @example
 * ```tsx
 * const {
 *   openItems,
 *   isOpen,
 *   toggle,
 * } = useAccordion({
 *   items: accordionItems,
 *   allowMultiple: false,
 *   defaultOpen: ['item-1'],
 *   onItemToggle: (id, isOpen) => console.log(id, isOpen),
 * });
 * ```
 */
export const useAccordion = ({
  items,
  allowMultiple = false,
  defaultOpen = [],
  onItemToggle,
}: UseAccordionOptions): UseAccordionReturn => {
  const [openItems, setOpenItems] = useState<Set<string>>(
    new Set(defaultOpen)
  );

  const isOpen = useCallback(
    (id: string) => {
      return openItems.has(id);
    },
    [openItems]
  );

  const toggle = useCallback(
    (id: string) => {
      const item = items.find((i) => i.id === id);
      if (item?.disabled) return;

      setOpenItems((prev) => {
        const newSet = new Set(prev);
        const isCurrentlyOpen = newSet.has(id);

        if (allowMultiple) {
          if (isCurrentlyOpen) {
            newSet.delete(id);
          } else {
            newSet.add(id);
          }
        } else {
          // Single open mode - close all others
          newSet.clear();
          if (!isCurrentlyOpen) {
            newSet.add(id);
          }
        }

        onItemToggle?.(id, !isCurrentlyOpen);
        return newSet;
      });
    },
    [items, allowMultiple, onItemToggle]
  );

  const open = useCallback(
    (id: string) => {
      const item = items.find((i) => i.id === id);
      if (item?.disabled) return;

      setOpenItems((prev) => {
        const newSet = new Set(prev);
        if (allowMultiple || newSet.size === 0) {
          newSet.add(id);
          onItemToggle?.(id, true);
        } else if (!allowMultiple) {
          // Single mode: close others first
          newSet.clear();
          newSet.add(id);
          onItemToggle?.(id, true);
        }
        return newSet;
      });
    },
    [items, allowMultiple, onItemToggle]
  );

  const close = useCallback(
    (id: string) => {
      setOpenItems((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
          newSet.delete(id);
          onItemToggle?.(id, false);
        }
        return newSet;
      });
    },
    [onItemToggle]
  );

  const closeAll = useCallback(() => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      prev.forEach((id) => {
        onItemToggle?.(id, false);
      });
      return new Set();
    });
  }, [onItemToggle]);

  const openAll = useCallback(() => {
    if (!allowMultiple) return;

    setOpenItems((prev) => {
      const newSet = new Set(prev);
      items.forEach((item) => {
        if (!item.disabled) {
          newSet.add(item.id);
          if (!prev.has(item.id)) {
            onItemToggle?.(item.id, true);
          }
        }
      });
      return newSet;
    });
  }, [items, allowMultiple, onItemToggle]);

  return {
    openItems,
    isOpen,
    toggle,
    open,
    close,
    closeAll,
    openAll,
  };
};

