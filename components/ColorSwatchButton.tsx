import React from 'react';

export interface ColorSwatchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color: string;
  isActive?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

const sizeClasses = {
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
};

export const ColorSwatchButton: React.FC<ColorSwatchButtonProps> = ({
  color,
  isActive = false,
  size = 'sm',
  className = '',
  ...props
}) => {
  return (
    <button
      data-component="color-swatch-button"
      className={`
        rounded-full border-2 transition-all duration-300
        ${sizeClasses[size]}
        ${isActive ? 'border-gray-900 scale-125 shadow-md' : 'border-transparent hover:scale-110 opacity-60 hover:opacity-100'}
        ${className}
      `}
      style={{ backgroundColor: color }}
      aria-label={`Select color ${color}`}
      {...props}
    />
  );
};

