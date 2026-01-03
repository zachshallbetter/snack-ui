/**
 * Hook for handling Escape key presses.
 * Useful for closing modals, dropdowns, and other overlay components.
 */

import { useEffect } from 'react';
import { isEscapeKey } from '../utils/keyboard';

export interface UseEscapeKeyOptions {
  /**
   * Whether the escape key handler is enabled
   */
  enabled?: boolean;
  /**
   * Callback function to execute when Escape is pressed
   */
  onEscape: () => void;
}

/**
 * Hook for handling Escape key presses.
 *
 * @param options - Escape key handler configuration
 *
 * @example
 * ```tsx
 * useEscapeKey({
 *   enabled: isOpen,
 *   onEscape: () => setIsOpen(false),
 * });
 * ```
 */
export const useEscapeKey = ({
  enabled = true,
  onEscape,
}: UseEscapeKeyOptions): void => {
  useEffect(() => {
    if (!enabled) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (isEscapeKey(e)) {
        onEscape();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [enabled, onEscape]);
};

