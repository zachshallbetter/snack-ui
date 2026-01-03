import React from 'react';
import { Surface } from './ui/Surface';

interface BlockProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  texture?: 'none' | 'grain' | 'paper' | 'dots' | 'grid';
  textureOpacity?: number;
  interactive?: boolean;
}

/**
 * Block component - A surface container with optional texture and interactive states.
 * Built on top of Surface component for consistency.
 * 
 * @example
 * ```tsx
 * <Block padding="p-8" texture="grain" interactive>
 *   <p>Content here</p>
 * </Block>
 * ```
 */
export const Block: React.FC<BlockProps> = ({ 
  children, 
  className = '', 
  padding = 'p-6',
  texture = 'none',
  textureOpacity = 0.1,
  interactive = false,
  onClick,
  ...props
}) => {
  // Handle interactive state - adds blob-btn class and hover shadow
  const interactiveClasses = interactive 
    ? 'blob-btn hover:shadow-[var(--shadow-2)]' 
    : '';

  return (
    <Surface
      variant="default"
      texture={texture}
      textureOpacity={textureOpacity}
      shadow="1"
      padding={padding}
      border="border-subtle"
      onClick={interactive ? onClick : undefined}
      className={`flex flex-col ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </Surface>
  );
};