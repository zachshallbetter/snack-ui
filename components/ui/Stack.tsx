import React, { ReactNode } from 'react';

export type StackDirection = 'row' | 'column';
export type StackAlign = 'start' | 'center' | 'end' | 'stretch';
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
export type StackGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface StackProps {
  children: ReactNode;
  direction?: StackDirection;
  gap?: StackGap;
  align?: StackAlign;
  justify?: StackJustify;
  className?: string;
  wrap?: boolean;
}

/**
 * Stack component - Flexible stacking layout for vertical/horizontal arrangements.
 * Uses design tokens for consistent spacing and alignment.
 * 
 * @example
 * ```tsx
 * // Vertical stack
 * <Stack direction="column" gap="md">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </Stack>
 * 
 * // Horizontal stack with alignment
 * <Stack direction="row" gap="lg" align="center" justify="between">
 *   <span>Left</span>
 *   <span>Right</span>
 * </Stack>
 * ```
 */
export const Stack: React.FC<StackProps> = ({
  children,
  direction = 'column',
  gap = 'md',
  align = 'stretch',
  justify = 'start',
  className = '',
  wrap = false,
}) => {
  // Gap mapping using spacing tokens
  const gapClasses: Record<StackGap, string> = {
    none: 'gap-0',
    xs: 'gap-1', // var(--space-xs)
    sm: 'gap-2', // var(--space-sm)
    md: 'gap-4', // var(--space-md)
    lg: 'gap-6', // var(--space-lg)
    xl: 'gap-8', // var(--space-xl)
  };

  // Alignment classes
  const alignClasses: Record<StackAlign, string> = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  // Justify classes
  const justifyClasses: Record<StackJustify, string> = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };

  const directionClass = direction === 'row' ? 'flex-row' : 'flex-col';
  const wrapClass = wrap ? 'flex-wrap' : '';

  const classes = `
    flex
    ${directionClass}
    ${gapClasses[gap]}
    ${alignClasses[align]}
    ${justifyClasses[justify]}
    ${wrapClass}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div data-component="stack" className={classes}>
      {children}
    </div>
  );
};

