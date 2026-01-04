import React, { ReactNode } from 'react';

export type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 12 | 'auto';
export type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface GridProps {
  children: ReactNode;
  cols?: GridCols | { base?: GridCols; sm?: GridCols; md?: GridCols; lg?: GridCols; xl?: GridCols };
  gap?: GridGap;
  className?: string;
}

/**
 * Grid component - Flexible grid layout with responsive columns and spacing.
 * Uses design tokens for consistent gaps.
 * 
 * @example
 * ```tsx
 * // Basic 3-column grid
 * <Grid cols={3} gap="md">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 *   <div>Item 3</div>
 * </Grid>
 * 
 * // Responsive grid
 * <Grid cols={{ base: 1, md: 2, lg: 3 }} gap="lg">
 *   {items.map(item => <Card key={item.id}>{item.content}</Card>)}
 * </Grid>
 * ```
 */
export const Grid: React.FC<GridProps> = ({
  children,
  cols = 3,
  gap = 'md',
  className = '',
}) => {
  // Gap mapping using spacing tokens with responsive design
  const gapClasses: Record<GridGap, string> = {
    none: 'gap-0',
    xs: 'gap-2 sm:gap-3', // Responsive gap
    sm: 'gap-3 sm:gap-4', // Responsive gap
    md: 'gap-4 sm:gap-6 md:gap-8', // Responsive gap
    lg: 'gap-6 sm:gap-8 md:gap-10', // Responsive gap
    xl: 'gap-8 sm:gap-10 md:gap-12', // Responsive gap
  };

  // Column classes
  const getColClasses = (colsValue: GridCols): string => {
    if (colsValue === 'auto') return 'grid-cols-auto';
    return `grid-cols-${colsValue}`;
  };

  // Handle responsive columns
  if (typeof cols === 'object' && cols !== null) {
    const responsiveCols = cols as { base?: GridCols; sm?: GridCols; md?: GridCols; lg?: GridCols; xl?: GridCols };
    const baseCols = responsiveCols.base || 1;
    const classes = [
      'grid',
      getColClasses(baseCols),
      responsiveCols.sm !== undefined ? `sm:${getColClasses(responsiveCols.sm)}` : '',
      responsiveCols.md !== undefined ? `md:${getColClasses(responsiveCols.md)}` : '',
      responsiveCols.lg !== undefined ? `lg:${getColClasses(responsiveCols.lg)}` : '',
      responsiveCols.xl !== undefined ? `xl:${getColClasses(responsiveCols.xl)}` : '',
      gapClasses[gap],
      className,
    ].filter(Boolean).join(' ');

    return (
      <div data-component="grid" className={classes}>
        {children}
      </div>
    );
  }

  // Simple columns
  const classes = `grid ${getColClasses(cols as GridCols)} ${gapClasses[gap]} ${className}`;

  return (
    <div data-component="grid" className={classes}>
      {children}
    </div>
  );
};

