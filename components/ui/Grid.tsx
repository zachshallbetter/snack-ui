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
  // Gap mapping using spacing tokens
  const gapClasses: Record<GridGap, string> = {
    none: 'gap-0',
    xs: 'gap-1', // var(--space-xs)
    sm: 'gap-2', // var(--space-sm)
    md: 'gap-4', // var(--space-md)
    lg: 'gap-6', // var(--space-lg)
    xl: 'gap-8', // var(--space-xl)
  };

  // Column classes
  const getColClasses = (colsValue: GridCols): string => {
    if (colsValue === 'auto') return 'grid-cols-auto';
    return `grid-cols-${colsValue}`;
  };

  // Handle responsive columns
  if (typeof cols === 'object') {
    const baseCols = cols.base || 1;
    const classes = [
      'grid',
      getColClasses(baseCols),
      cols.sm ? `sm:${getColClasses(cols.sm)}` : '',
      cols.md ? `md:${getColClasses(cols.md)}` : '',
      cols.lg ? `lg:${getColClasses(cols.lg)}` : '',
      cols.xl ? `xl:${getColClasses(cols.xl)}` : '',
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
  const classes = `grid ${getColClasses(cols)} ${gapClasses[gap]} ${className}`;

  return (
    <div data-component="grid" className={classes}>
      {children}
    </div>
  );
};

