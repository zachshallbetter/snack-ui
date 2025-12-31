import React from 'react';
import { RippleButton, RippleButtonProps } from './RippleButton';

export interface ToggleButtonProps extends Omit<RippleButtonProps, 'children'> {
  children: React.ReactNode;
  isActive?: boolean;
  activeVariant?: 'primary' | 'success' | 'info' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-[9px]',
  md: 'px-4 py-2 text-[10px]',
  lg: 'px-6 py-3 text-xs',
};

const activeVariantClasses = {
  primary: 'bg-[var(--primary)] text-white border-[var(--primary)]',
  success: 'bg-emerald-500 text-white border-emerald-500',
  info: 'bg-blue-500 text-white border-blue-500',
  warning: 'bg-amber-500 text-white border-amber-500',
  error: 'bg-red-500 text-white border-red-500',
};

export const ToggleButton = React.forwardRef<HTMLButtonElement, ToggleButtonProps>(
  ({ isActive = false, activeVariant = 'info', size = 'md', className = '', children, ...props }, ref) => {
    return (
      <RippleButton
        ref={ref}
        data-component="toggle-button"
        className={`
          rounded-full font-bold uppercase tracking-widest transition-all border
          ${sizeClasses[size]}
          ${isActive 
            ? activeVariantClasses[activeVariant]
            : 'bg-white text-gray-500 border-gray-200'
          }
          ${className}
        `}
        {...props}
      >
        {children}
      </RippleButton>
    );
  }
);

ToggleButton.displayName = 'ToggleButton';

