/**
 * Hook for trapping focus within a container (e.g., modals, dialogs).
 * Prevents focus from escaping the container using Tab/Shift+Tab.
 */

import { useEffect, RefObject } from 'react';
import { getFocusableElements } from '../utils/focus';

export interface UseFocusTrapOptions {
  /**
   * Whether the focus trap is active
   */
  enabled?: boolean;
  /**
   * Container element ref to trap focus within
   */
  containerRef: RefObject<HTMLElement>;
  /**
   * Whether to return focus to the first element when reaching the end
   */
  returnFocus?: boolean;
}

/**
 * Hook for trapping focus within a container element.
 * Useful for modals, dialogs, and other overlay components.
 *
 * @param options - Focus trap configuration
 *
 * @example
 * ```tsx
 * const modalRef = useRef<HTMLDivElement>(null);
 *
 * useFocusTrap({
 *   enabled: isOpen,
 *   containerRef: modalRef,
 * });
 * ```
 */
export const useFocusTrap = ({
  enabled = true,
  containerRef,
  returnFocus = true,
}: UseFocusTrapOptions): void => {
  useEffect(() => {
    if (!enabled || !containerRef.current) return;

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const focusableElements = getFocusableElements(containerRef.current);
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement as HTMLElement;

      if (e.shiftKey) {
        // Shift+Tab: going backwards
        if (activeElement === firstElement) {
          e.preventDefault();
          if (returnFocus) {
            lastElement.focus();
          }
        }
      } else {
        // Tab: going forwards
        if (activeElement === lastElement) {
          e.preventDefault();
          if (returnFocus) {
            firstElement.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleTab);
    return () => {
      document.removeEventListener('keydown', handleTab);
    };
  }, [enabled, containerRef, returnFocus]);
};

