import React from 'react';
import { Button } from './ui/Button';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'primary' | 'success' | 'info' | 'error' | 'ghost';
  ariaLabel?: string;
}

/**
 * IconButton component - Icon-only button with size and variant options.
 * Now uses Button primitive internally.
 * 
 * @example
 * ```tsx
 * // Default icon button
 * <IconButton icon="fa-heart" ariaLabel="Like" />
 * 
 * // Primary variant
 * <IconButton icon="fa-plus" variant="primary" size="lg" />
 * 
 * // Ghost variant
 * <IconButton icon="fa-close" variant="ghost" />
 * ```
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, size = 'md', variant = 'default', className = '', ariaLabel, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        icon={icon}
        size={size}
        variant={variant}
        className={className}
        aria-label={ariaLabel || icon}
        {...props}
      />
    );
  }
);

IconButton.displayName = 'IconButton';

