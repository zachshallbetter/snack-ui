import React from 'react';
import { Button } from './ui/Button';

export interface ResetButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

/**
 * ResetButton component - Simple text button for reset actions.
 * Now uses Button primitive internally.
 * 
 * @example
 * ```tsx
 * <ResetButton onClick={handleReset}>Reset</ResetButton>
 * ```
 */
export const ResetButton = React.forwardRef<HTMLButtonElement, ResetButtonProps>(
  ({ children = 'Reset', className = '', ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant="ghost"
        size="sm"
        className={`
          text-[10px] uppercase font-bold tracking-widest
          ${className}
        `}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

ResetButton.displayName = 'ResetButton';

