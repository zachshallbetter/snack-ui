import React from 'react';
import { Toggle } from './ui/Toggle';

export interface ToggleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isActive?: boolean;
  activeVariant?: 'primary' | 'success' | 'info' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * ToggleButton component - Toggle button with active/inactive states.
 * Now uses Toggle primitive internally.
 * 
 * @example
 * ```tsx
 * <ToggleButton isActive={isActive} activeVariant="primary">
 *   Option 1
 * </ToggleButton>
 * ```
 */
export const ToggleButton = React.forwardRef<HTMLButtonElement, ToggleButtonProps>(
  ({ isActive = false, activeVariant = 'info', size = 'md', className = '', children, ...props }, ref) => {
    return (
      <Toggle
        ref={ref}
        isActive={isActive}
        activeVariant={activeVariant}
        size={size}
        className={className}
        {...props}
      >
        {children}
      </Toggle>
    );
  }
);

ToggleButton.displayName = 'ToggleButton';

