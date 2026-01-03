/**
 * Focus management utilities for modals, dropdowns, and other interactive components.
 */

/**
 * Gets all focusable elements within a container.
 * @param container - Container element to search within
 * @returns Array of focusable HTMLElements
 */
export const getFocusableElements = (
  container: HTMLElement | null
): HTMLElement[] => {
  if (!container) return [];

  const focusableSelectors = [
    'button:not([disabled])',
    '[href]',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');

  return Array.from(
    container.querySelectorAll<HTMLElement>(focusableSelectors)
  );
};

/**
 * Gets the first focusable element in a container.
 * @param container - Container element to search within
 * @returns First focusable element, or null if none found
 */
export const getFirstFocusable = (
  container: HTMLElement | null
): HTMLElement | null => {
  const elements = getFocusableElements(container);
  return elements[0] || null;
};

/**
 * Gets the last focusable element in a container.
 * @param container - Container element to search within
 * @returns Last focusable element, or null if none found
 */
export const getLastFocusable = (
  container: HTMLElement | null
): HTMLElement | null => {
  const elements = getFocusableElements(container);
  return elements[elements.length - 1] || null;
};

/**
 * Focuses the first focusable element in a container.
 * @param container - Container element to search within
 * @param delay - Delay in milliseconds before focusing (default: 0)
 */
export const focusFirst = (
  container: HTMLElement | null,
  delay: number = 0
): void => {
  const first = getFirstFocusable(container);
  if (first) {
    if (delay > 0) {
      setTimeout(() => first.focus(), delay);
    } else {
      first.focus();
    }
  }
};

/**
 * Focuses the last focusable element in a container.
 * @param container - Container element to search within
 */
export const focusLast = (container: HTMLElement | null): void => {
  const last = getLastFocusable(container);
  if (last) {
    last.focus();
  }
};

/**
 * Stores the currently focused element for later restoration.
 * @returns The currently focused element, or null
 */
export const storeCurrentFocus = (): HTMLElement | null => {
  return (document.activeElement as HTMLElement) || null;
};

/**
 * Restores focus to a previously stored element.
 * @param element - Element to restore focus to
 */
export const restoreFocus = (element: HTMLElement | null): void => {
  if (element && typeof element.focus === 'function') {
    element.focus();
  }
};

