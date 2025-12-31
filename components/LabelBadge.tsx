import React from 'react';

export interface LabelBadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'info' | 'warning' | 'error';
  size?: 'sm' | 'md';
  className?: string;
}

const variantClasses = {
  primary: 'bg-[var(--primary)] text-white shadow-lg shadow-pink-500/30',
  success: 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30',
  info: 'bg-blue-500 text-white shadow-lg shadow-blue-500/30',
  warning: 'bg-amber-500 text-white shadow-lg shadow-amber-500/30',
  error: 'bg-red-500 text-white shadow-lg shadow-red-500/30',
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-[8px]',
  md: 'px-3 py-1 text-[9px]',
};

export const LabelBadge: React.FC<LabelBadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}) => {
  return (
    <span
      data-component="label-badge"
      className={`
        inline-block rounded-full font-black uppercase tracking-widest w-fit
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

