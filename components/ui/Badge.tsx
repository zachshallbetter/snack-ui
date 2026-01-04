import React from 'react';
import { type PrimitiveSize, type ShapeVariant, type IconPosition } from './types';
import { Icon } from './Icon';
import { cn, variantMap, sizeMap } from './utils';

export type BadgeVariant =
  | 'primary' | 'success' | 'info' | 'warning' | 'error' | 'neutral' | 'brand'
  | 'accent-violet' | 'accent-yellow'
  | 'notification'
  | 'glass-orange' | 'glass-violet'
  | 'danger'; // Alias for error

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: PrimitiveSize | 'dot';
  shape?: ShapeVariant;
  icon?: string;
  iconPosition?: IconPosition;
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  'aria-label'?: string;
}

/**
 * Badge primitive - Unified badge component
 * 
 * Merges Badge and LabelBadge into a single source of truth.
 * Supports all variants from both components, with consistent API.
 * 
 * @example
 * ```tsx
 * // Basic badge
 * <Badge variant="primary">New</Badge>
 * 
 * // Badge with icon
 * <Badge variant="success" icon="fa-check">Verified</Badge>
 * 
 * // Clickable badge
 * <Badge variant="info" onClick={handleClick}>Click me</Badge>
 * 
 * // Pill shape (like LabelBadge)
 * <Badge variant="primary" shape="pill">Label</Badge>
 * 
 * // Dot size
 * <Badge variant="notification" size="dot">5</Badge>
 * ```
 */
export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  shape,
  icon,
  iconPosition = 'left',
  onClick,
  className = '',
  'aria-label': ariaLabel,
}) => {
  // Variant styles - merging Badge and LabelBadge variants
  const variantStyles = variantMap<BadgeVariant>({
    // Standard variants
    primary: 'bg-[var(--primary)] text-white shadow-lg shadow-pink-500/30',
    success: 'bg-emerald-50 text-emerald-600',
    info: 'bg-blue-50 text-blue-600',
    warning: 'bg-orange-50 text-orange-600',
    error: 'bg-red-50 text-red-600',
    danger: 'bg-red-50 text-red-600', // Alias for error
    neutral: 'bg-gray-100 text-gray-600',
    brand: 'bg-[var(--primary)] text-white shadow-sm shadow-pink-200',
    
    // Accent variants
    'accent-violet': 'bg-violet-500 text-white shadow-md',
    'accent-yellow': 'bg-yellow-50 text-yellow-700',
    
    // Special variants
    notification: 'bg-[var(--primary)] text-white shadow-sm',
    
    // Glass variants
    'glass-orange': 'bg-white/80 backdrop-blur-md text-orange-500 shadow-sm',
    'glass-violet': 'bg-white/80 backdrop-blur-md text-violet-500 shadow-sm',
  });

  // Size styles
  const sizeStyles = sizeMap<PrimitiveSize | 'dot'>({
    xs: 'text-[8px] px-1.5 py-0.5 min-h-[18px] font-bold',
    sm: 'text-[9px] px-2 py-0.5 min-h-[20px] font-bold',
    md: 'text-[10px] px-2.5 py-1 min-h-[24px] font-bold',
    lg: 'text-xs px-3 py-1.5 min-h-[28px] font-bold',
    xl: 'text-sm px-4 py-2 min-h-[32px] font-bold',
    dot: 'text-[10px] min-w-[20px] h-5 px-1 flex items-center justify-center font-bold leading-none',
  });

  // Shape determination
  // Notification badges and dot size are always full rounded pills/circles
  const isPillShape = shape === 'pill' || variant === 'notification' || size === 'dot';
  const isSquareShape = shape === 'square';
  
  const shapeClass = isPillShape
    ? 'rounded-full'
    : isSquareShape
    ? 'rounded-none'
    : 'rounded-lg';

  // Icon size mapping
  const iconSizeMap: Record<PrimitiveSize | 'dot', PrimitiveSize> = {
    xs: 'xs',
    sm: 'xs',
    md: 'sm',
    lg: 'sm',
    xl: 'md',
    dot: 'xs',
  };

  const iconSize = iconSizeMap[size];

  // Determine if clickable (use button element)
  const isClickable = !!onClick;
  const Component = isClickable ? 'button' : 'span';

  const baseClasses = cn(
    'inline-flex items-center justify-center gap-1.5',
    'uppercase tracking-wider',
    variantStyles(variant as BadgeVariant),
    sizeStyles(size as PrimitiveSize | 'dot'),
    shapeClass,
    isClickable && 'cursor-pointer hover:brightness-95 transition-all',
    className
  );

  return (
    <Component
      data-component="badge"
      className={baseClasses}
      onClick={onClick}
      aria-label={ariaLabel}
      type={isClickable ? 'button' : undefined}
    >
      {icon && iconPosition === 'left' && (
        <Icon name={icon} size={iconSize} aria-hidden="true" />
      )}
      <span className="translate-y-[0.5px]">{children}</span>
      {icon && iconPosition === 'right' && (
        <Icon name={icon} size={iconSize} aria-hidden="true" />
      )}
    </Component>
  );
};

Badge.displayName = 'Badge';

