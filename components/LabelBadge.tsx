import React from 'react';
import { Badge } from './ui';

export interface LabelBadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'info' | 'warning' | 'error';
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * LabelBadge component - Pill-shaped label badges.
 * Now uses Badge primitive internally with shape="pill".
 * 
 * @example
 * ```tsx
 * <LabelBadge variant="primary">New</LabelBadge>
 * <LabelBadge variant="success" size="sm">Active</LabelBadge>
 * ```
 */
export const LabelBadge: React.FC<LabelBadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}) => {
  return (
    <Badge
      variant={variant}
      size={size}
      shape="pill"
      className={className}
    >
      {children}
    </Badge>
  );
};

