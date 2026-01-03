import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'primary' | 'success' | 'info' | 'error' | 'ghost';
  ariaLabel?: string;
}

/**
 * IconButton component - Icon-only button with size and variant options.
 * Uses design tokens for border radius and transitions.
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

const sizeClasses = {
  sm: 'w-8 h-8 rounded-[var(--radius-sm)] text-sm',
  md: 'w-10 h-10 rounded-[var(--radius-md)] text-base',
  lg: 'w-12 h-12 rounded-[var(--radius-md)] text-lg',
  xl: 'w-16 h-16 rounded-[var(--radius-lg)] text-xl',
};

const variantClasses = {
  default: 'bg-white border border-gray-100 text-gray-400 hover:text-gray-900 hover:border-gray-300 shadow-sm',
  primary: 'bg-[var(--primary)] text-white shadow-lg shadow-pink-200 hover:brightness-110',
  success: 'bg-gray-900 text-white hover:scale-110',
  info: 'bg-blue-100 text-blue-500 hover:scale-110',
  error: 'bg-red-100 text-red-500 hover:scale-110',
  ghost: 'bg-transparent text-gray-400 hover:text-gray-900 hover:bg-gray-50',
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, size = 'md', variant = 'default', className = '', ariaLabel, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        data-component="icon-button"
        className={`
          flex items-center justify-center transition-colors duration-[var(--duration-base)] ease-[var(--ease-out)]
          cursor-pointer select-none
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          ${className}
        `}
        aria-label={ariaLabel || icon}
        {...props}
      >
        <i className={`fas ${icon}`}></i>
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

