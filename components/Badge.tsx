import React from 'react';
import { Badge as BadgePrimitive, type BadgeVariant } from './ui';

export type { BadgeVariant };

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  icon?: string;
  className?: string;
  size?: 'sm' | 'md' | 'dot';
  onClick?: React.MouseEventHandler<HTMLSpanElement>;
}

/**
 * Badge component - Status and label badges.
 * Now uses Badge primitive internally.
 * 
 * @example
 * ```tsx
 * <Badge variant="success" icon="fa-check">Verified</Badge>
 * <Badge variant="notification" size="dot">5</Badge>
 * ```
 */
export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'neutral', 
  icon, 
  className = '',
  size = 'md',
  onClick
}) => {
  // Map 'dot' size to 'xs' for primitive (dot is handled by shape)
  const primitiveSize = size === 'dot' ? 'xs' : size;
  
  // Determine shape based on variant and size
  const shape = (variant === 'notification' || size === 'dot') ? 'pill' : undefined;

  return (
    <BadgePrimitive
      variant={variant}
      size={primitiveSize}
      shape={shape}
      icon={icon}
      onClick={onClick}
      className={className}
    >
      {children}
    </BadgePrimitive>
  );
};