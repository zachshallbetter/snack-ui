/**
 * Hook for handling keyboard navigation within a list of items (e.g., dropdown menus, lists).
 * Provides arrow key navigation, Home/End support, and activation key handling.
 */

import React, { useCallback, RefObject } from 'react';
import {
  getArrowDirection,
  getNavigationKeys,
  isActivationKey,
} from '../utils/keyboard';
import { getFocusableElements } from '../utils/focus';

export interface UseKeyboardNavigationOptions {
  /**
   * Whether keyboard navigation is enabled
   */
  enabled?: boolean;
  /**
   * Container ref containing the navigable items
   */
  containerRef: RefObject<HTMLElement>;
  /**
   * Orientation of the navigation (affects arrow key behavior)
   */
  orientation?: 'horizontal' | 'vertical';
  /**
   * Callback when an item should be activated (Enter/Space)
   */
  onActivate?: (element: HTMLElement) => void;
  /**
   * Callback when Escape is pressed
   */
  onEscape?: () => void;
}

export interface UseKeyboardNavigationReturn {
  /**
   * Keyboard event handler to attach to the container
   */
  handleKeyDown: (e: React.KeyboardEvent) => void;
}

/**
 * Hook for handling keyboard navigation within a container.
 * Supports arrow keys, Home/End, and activation keys (Enter/Space).
 *
 * @param options - Keyboard navigation configuration
 * @returns Keyboard event handler
 *
 * @example
 * ```tsx
 * const menuRef = useRef<HTMLDivElement>(null);
 * const { handleKeyDown } = useKeyboardNavigation({
 *   enabled: isOpen,
 *   containerRef: menuRef,
 *   orientation: 'vertical',
 *   onEscape: () => setIsOpen(false),
 * });
 *
 * return (
 *   <div ref={menuRef} onKeyDown={handleKeyDown}>
 *     {items.map(item => <MenuItem key={item.id} {...item} />)}
 *   </div>
 * );
 * ```
 */
export const useKeyboardNavigation = ({
  enabled = true,
  containerRef,
  orientation = 'vertical',
  onActivate,
  onEscape,
}: UseKeyboardNavigationOptions): UseKeyboardNavigationReturn => {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!enabled) return;

      // Escape key
      if (e.key === 'Escape') {
        e.preventDefault();
        onEscape?.();
        return;
      }

      // Activation keys (Enter/Space)
      if (isActivationKey(e)) {
        const activeElement = document.activeElement as HTMLElement;
        if (activeElement && containerRef.current?.contains(activeElement)) {
          e.preventDefault();
          onActivate?.(activeElement);
        }
        return;
      }

      // Arrow keys
      const arrow = getArrowDirection(e);
      if (arrow.isArrow) {
        e.preventDefault();

        const focusableItems = getFocusableElements(containerRef.current);
        if (focusableItems.length === 0) return;

        const currentIndex = focusableItems.indexOf(
          document.activeElement as HTMLElement
        );

        let nextIndex = currentIndex;

        if (orientation === 'vertical') {
          if (arrow.down) {
            nextIndex =
              currentIndex < focusableItems.length - 1
                ? currentIndex + 1
                : 0;
          } else if (arrow.up) {
            nextIndex =
              currentIndex > 0 ? currentIndex - 1 : focusableItems.length - 1;
          }
        } else {
          // Horizontal
          if (arrow.right) {
            nextIndex =
              currentIndex < focusableItems.length - 1
                ? currentIndex + 1
                : 0;
          } else if (arrow.left) {
            nextIndex =
              currentIndex > 0 ? currentIndex - 1 : focusableItems.length - 1;
          }
        }

        focusableItems[nextIndex]?.focus();
        return;
      }

      // Home/End keys
      const nav = getNavigationKeys(e);
      if (nav.isNavigation) {
        e.preventDefault();

        const focusableItems = getFocusableElements(containerRef.current);
        if (focusableItems.length === 0) return;

        if (nav.home) {
          focusableItems[0]?.focus();
        } else if (nav.end) {
          focusableItems[focusableItems.length - 1]?.focus();
        }
      }
    },
    [enabled, containerRef, orientation, onActivate, onEscape]
  );

  return { handleKeyDown };
};

