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
  // Gap mapping using spacing tokens with responsive design
  const gapClasses: Record<StackGap, string> = {
    none: 'gap-0',
    xs: 'gap-1 sm:gap-2', // Responsive gap
    sm: 'gap-2 sm:gap-3', // Responsive gap
    md: 'gap-3 sm:gap-4 md:gap-6', // Responsive gap
    lg: 'gap-4 sm:gap-6 md:gap-8', // Responsive gap
    xl: 'gap-6 sm:gap-8 md:gap-10', // Responsive gap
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

