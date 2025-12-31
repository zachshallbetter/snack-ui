import React from 'react';

export interface ResetButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

export const ResetButton: React.FC<ResetButtonProps> = ({
  children = 'Reset',
  className = '',
  ...props
}) => {
  return (
    <button
      data-component="reset-button"
      className={`
        text-[10px] uppercase font-bold text-gray-400 
        hover:text-gray-600 tracking-widest transition-colors
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

