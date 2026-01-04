import React from 'react';
import { Icon } from './ui/Icon';

export interface IconContainerProps {
  icon: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'success' | 'info' | 'dark';
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8 rounded-lg text-sm',
  md: 'w-10 h-10 rounded-xl text-lg',
  lg: 'w-12 h-12 rounded-xl text-xl',
};

const variantClasses = {
  default: 'bg-gray-100 text-gray-600',
  primary: 'bg-pink-100 text-pink-500',
  success: 'bg-emerald-100 text-emerald-500',
  info: 'bg-blue-100 text-blue-500',
  dark: 'bg-gray-900 text-white shadow-md',
};

export const IconContainer: React.FC<IconContainerProps> = ({
  icon,
  size = 'md',
  variant = 'default',
  className = '',
}) => {
  return (
    <div
      data-component="icon-container"
      className={`
        flex items-center justify-center
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      <Icon name={icon} size={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md'} aria-hidden="true" />
    </div>
  );
};

