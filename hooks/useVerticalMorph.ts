import { useState } from 'react';

export type MorphState = 'idle' | 'hover' | 'focus' | 'active' | 'success' | 'error' | 'loading';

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