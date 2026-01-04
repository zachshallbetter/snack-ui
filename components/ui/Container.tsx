import React, { ReactNode } from 'react';

export type ContainerMaxWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
export type ContainerPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export interface ContainerProps {
  children: ReactNode;
  maxWidth?: ContainerMaxWidth;
  padding?: ContainerPadding;
  className?: string;
}

/**
 * Container component for consistent layout and spacing.
 * Provides max-width constraints and responsive padding using design tokens.
 * 
 * @example
 * ```tsx
 * <Container maxWidth="xl" padding="lg">
 *   <h1>Content</h1>
 * </Container>
 * ```
 */
export const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = 'xl',
  padding = 'md',
  className = '',
}) => {
  // Max width mapping
  const maxWidthClasses: Record<ContainerMaxWidth, string> = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-7xl',
    '2xl': 'max-w-screen-2xl',
    full: 'max-w-full',
  };

  // Padding mapping using spacing tokens with responsive design
  const paddingClasses: Record<ContainerPadding, string> = {
    none: 'px-0 py-0',
    sm: 'px-4 py-4 sm:px-6 sm:py-6', // Responsive padding
    md: 'px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8', // Responsive padding
    lg: 'px-6 py-6 sm:px-8 sm:py-8 md:px-12 md:py-12', // Responsive padding
    xl: 'px-6 py-6 sm:px-8 sm:py-8 md:px-12 md:py-12 lg:px-16 lg:py-16', // Responsive padding
  };

  return (
    <div
      data-component="container"
      className={`
        w-full
        mx-auto
        ${maxWidthClasses[maxWidth]}
        ${paddingClasses[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

