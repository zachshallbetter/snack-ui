import React from 'react';
import { RippleButton, RippleButtonProps } from './RippleButton';

export interface IconButtonProps extends Omit<RippleButtonProps, 'children'> {
  icon: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'primary' | 'success' | 'info' | 'error' | 'ghost';
  ariaLabel?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8 rounded-lg text-sm',
  md: 'w-10 h-10 rounded-xl text-base',
  lg: 'w-12 h-12 rounded-xl text-lg',
  xl: 'w-16 h-16 rounded-2xl text-xl',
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
  ({ icon, size = 'md', variant = 'default', className = '', ariaLabel, ...props }, ref) => {
    return (
      <RippleButton
        ref={ref}
        data-component="icon-button"
        className={`
          flex items-center justify-center transition-all
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          ${className}
        `}
        aria-label={ariaLabel || icon}
        {...props}
      >
        <i className={`fas ${icon}`}></i>
      </RippleButton>
    );
  }
);

IconButton.displayName = 'IconButton';

