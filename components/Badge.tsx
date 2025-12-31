import React from 'react';

export type BadgeVariant = 
  | 'success' | 'warning' | 'info' | 'danger' 
  | 'brand' | 'neutral' 
  | 'accent-violet' | 'accent-yellow' 
  | 'notification'
  | 'glass-orange' | 'glass-violet';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  icon?: string;
  className?: string;
  size?: 'sm' | 'md' | 'dot';
  onClick?: React.MouseEventHandler<HTMLSpanElement>;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'neutral', 
  icon, 
  className = '',
  size = 'md',
  onClick
}) => {
  // Styles Refactored: Removed 'border' classes.
  // Structure is now defined by bg color.
  const styles: Record<BadgeVariant, string> = {
    success: 'bg-emerald-50 text-emerald-600',
    warning: 'bg-orange-50 text-orange-600',
    info: 'bg-blue-50 text-blue-600',
    danger: 'bg-red-50 text-red-600',
    brand: 'bg-[var(--primary)] text-white shadow-sm shadow-pink-200',
    neutral: 'bg-gray-100 text-gray-600',
    'accent-violet': 'bg-violet-500 text-white shadow-md',
    'accent-yellow': 'bg-yellow-50 text-yellow-700',
    notification: 'bg-[var(--primary)] text-white shadow-sm', 
    'glass-orange': 'bg-white/80 backdrop-blur-md text-orange-500 shadow-sm',
    'glass-violet': 'bg-white/80 backdrop-blur-md text-violet-500 shadow-sm',
  };

  const sizeStyles = {
      // Adjusted font sizes and padding for better readability
      sm: 'text-[9px] px-2 py-0.5 min-h-[20px] font-bold',
      md: 'text-[10px] px-2.5 py-1 min-h-[24px] font-bold',
      // Dot is specifically for numeric counters or small indicators
      dot: 'text-[10px] min-w-[20px] h-5 px-1 flex items-center justify-center font-bold leading-none', 
  };

  // Notification badges are always full rounded pills/circles
  const shapeClass = (variant === 'notification' || size === 'dot') ? 'rounded-full' : 'rounded-lg';

  const baseClasses = `
    inline-flex items-center justify-center gap-1.5 
    uppercase tracking-wider 
    ${styles[variant]} 
    ${sizeStyles[size]} 
    ${shapeClass} 
    ${className}
    select-none
    ${onClick ? 'cursor-pointer hover:brightness-95 transition-all' : ''}
  `;

  return (
    <span data-component="badge" className={baseClasses} onClick={onClick}>
      {icon && <i className={`fas ${icon} ${size === 'sm' ? 'text-[9px]' : 'text-[10px]'}`}></i>}
      <span className="translate-y-[0.5px]">{children}</span>
    </span>
  );
};