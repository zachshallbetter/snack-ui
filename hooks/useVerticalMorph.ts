import { useState } from 'react';

export type MorphState = 'idle' | 'hover' | 'focus' | 'active' | 'success' | 'error' | 'loading';

/**
 * useVerticalMorph hook - Manages interactive state for form inputs and buttons.
 * Tracks hover, focus, and active states for morphing animations.
 * 
 * @returns Object containing state flags and event bindings
 * 
 * @example
 * ```tsx
 * const { isFocused, isHovered, isActive, bind } = useVerticalMorph();
 * 
 * <input
 *   {...bind}
 *   className={isFocused ? 'focused' : ''}
 * />
 * ```
 */
export const useVerticalMorph = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const bind = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => {
        setIsHovered(false);
        setIsActive(false);
    },
    onFocus: () => setIsFocused(true),
    onBlur: () => {
        setIsFocused(false);
        setIsActive(false);
    },
    onMouseDown: () => setIsActive(true),
    onMouseUp: () => setIsActive(false),
  };

  return { isFocused, isHovered, isActive, bind };
};