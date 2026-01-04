/**
 * Hook for managing focus return when a component unmounts or closes.
 * Stores the previously focused element and restores focus when needed.
 */

import React, { useEffect, useRef } from 'react';
import { storeCurrentFocus, restoreFocus, focusFirst } from '../utils/focus';

export interface UseFocusReturnOptions {
  /**
   * Whether focus return is enabled
   */
  enabled?: boolean;
  /**
   * Container ref to focus within when opening (instead of returning)
   */
  containerRef?: React.RefObject<HTMLElement>;
  /**
   * Whether to focus the container when enabled becomes true
   */
  focusOnMount?: boolean;
  /**
   * Delay in milliseconds before focusing (useful for animations)
   */
  focusDelay?: number;
}

/**
 * Hook for managing focus return and initial focus.
 * Stores the previously focused element and can restore it or focus a container.
 *
 * @param options - Focus return configuration
 * @returns Ref to the previously focused element
 *
 * @example
 * ```tsx
 * const modalRef = useRef<HTMLDivElement>(null);
 * const previousFocusRef = useFocusReturn({
 *   enabled: isOpen,
 *   containerRef: modalRef,
 *   focusOnMount: true,
 *   focusDelay: 50,
 * });
 * ```
 */
export const useFocusReturn = ({
  enabled = true,
  containerRef,
  focusOnMount = false,
  focusDelay = 0,
}: UseFocusReturnOptions): React.RefObject<HTMLElement> => {
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (enabled) {
      // Store current focus when component opens
      previousFocusRef.current = storeCurrentFocus();

      // Focus container if requested
      if (focusOnMount && containerRef?.current) {
        focusFirst(containerRef.current, focusDelay);
      }
    } else {
      // Restore focus when component closes
      if (previousFocusRef.current) {
        restoreFocus(previousFocusRef.current);
        previousFocusRef.current = null;
      }
    }
  }, [enabled, containerRef, focusOnMount, focusDelay]);

  return previousFocusRef as React.RefObject<HTMLElement>;
};

