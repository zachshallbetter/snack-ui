/**
 * Keyboard event utilities for handling keyboard navigation and interactions.
 */

import type React from 'react';

/**
 * Checks if a keyboard event is an activation key (Enter or Space).
 * @param event - Keyboard event
 * @returns True if the key is Enter or Space
 */
export const isActivationKey = (event: KeyboardEvent | React.KeyboardEvent): boolean => {
  return event.key === 'Enter' || event.key === ' ';
};

/**
 * Checks if a keyboard event is an escape key.
 * @param event - Keyboard event
 * @returns True if the key is Escape
 */
export const isEscapeKey = (event: KeyboardEvent | React.KeyboardEvent): boolean => {
  return event.key === 'Escape';
};

/**
 * Checks if a keyboard event is an arrow key.
 * @param event - Keyboard event
 * @returns Object with direction flags
 */
export const getArrowDirection = (
  event: KeyboardEvent | React.KeyboardEvent
): {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  isArrow: boolean;
} => {
  return {
    up: event.key === 'ArrowUp',
    down: event.key === 'ArrowDown',
    left: event.key === 'ArrowLeft',
    right: event.key === 'ArrowRight',
    isArrow:
      event.key === 'ArrowUp' ||
      event.key === 'ArrowDown' ||
      event.key === 'ArrowLeft' ||
      event.key === 'ArrowRight',
  };
};

/**
 * Checks if a keyboard event is a navigation key (Home or End).
 * @param event - Keyboard event
 * @returns Object with Home/End flags
 */
export const getNavigationKeys = (
  event: KeyboardEvent | React.KeyboardEvent
): {
  home: boolean;
  end: boolean;
  isNavigation: boolean;
} => {
  return {
    home: event.key === 'Home',
    end: event.key === 'End',
    isNavigation: event.key === 'Home' || event.key === 'End',
  };
};

/**
 * Prevents default behavior for a keyboard event.
 * @param event - Keyboard event
 */
export const preventDefault = (
  event: KeyboardEvent | React.KeyboardEvent
): void => {
  event.preventDefault();
};

/**
 * Stops propagation of a keyboard event.
 * @param event - Keyboard event
 */
export const stopPropagation = (
  event: KeyboardEvent | React.KeyboardEvent
): void => {
  event.stopPropagation();
};

