import React, { ReactNode } from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerVariant = 'solid' | 'dashed' | 'dotted';

export interface DividerProps {
  orientation?: DividerOrientation;
  variant?: DividerVariant;
  spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  label?: ReactNode;
  className?: string;
}

/**
 * Divider component - Visual separator with orientation and spacing options.
 * Uses design tokens for consistent spacing.
 * 
 * @example
 * ```tsx
 * // Basic horizontal divider
 * <Divider />
 * 
 * // Divider with spacing
 * <Divider spacing="lg" />
 * 
 * // Divider with label
 * <Divider label="OR" spacing="md" />
 * 
 * // Vertical divider
 * <Divider orientation="vertical" spacing="md" />
 * ```
 */
export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  variant = 'solid',
  spacing = 'md',
  label,
  className = '',
}) => {
  // Spacing mapping using design tokens with responsive design
  const spacingClasses: Record<NonNullable<DividerProps['spacing']>, string> = {
    none: '',
    sm: orientation === 'horizontal' ? 'my-2 sm:my-3' : 'mx-2 sm:mx-3',
    md: orientation === 'horizontal' ? 'my-3 sm:my-4 md:my-6' : 'mx-3 sm:mx-4 md:mx-6',
    lg: orientation === 'horizontal' ? 'my-4 sm:my-6 md:my-8' : 'mx-4 sm:mx-6 md:mx-8',
    xl: orientation === 'horizontal' ? 'my-6 sm:my-8 md:my-10' : 'mx-6 sm:mx-8 md:mx-10',
  };

  // Variant border styles
  const variantClasses: Record<DividerVariant, string> = {
    solid: 'border-solid',
    dashed: 'border-dashed',
    dotted: 'border-dotted',
  };

  if (orientation === 'vertical') {
    return (
      <div
        data-component="divider"
        className={`
          inline-block h-full w-px bg-gray-200 ${variantClasses[variant]}
          ${spacingClasses[spacing]} ${className}
        `}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }

  // Horizontal divider
  if (label) {
    return (
      <div
        data-component="divider"
        className={`
          flex items-center gap-4 ${spacingClasses[spacing]} ${className}
        `}
        role="separator"
      >
        <div className={`flex-1 h-px bg-gray-200 ${variantClasses[variant]}`} />
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          {label}
        </span>
        <div className={`flex-1 h-px bg-gray-200 ${variantClasses[variant]}`} />
      </div>
    );
  }

  return (
    <div
      data-component="divider"
      className={`
        w-full h-px bg-gray-200 ${variantClasses[variant]}
        ${spacingClasses[spacing]} ${className}
      `}
      role="separator"
      aria-orientation="horizontal"
    />
  );
};

