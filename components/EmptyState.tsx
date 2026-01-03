import React from 'react';
import { HeadingM, Body } from './Typography';
import { Surface } from './ui/Surface';

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  colorTheme?: 'pink' | 'orange' | 'blue' | 'purple';
  action?: React.ReactNode;
}

/**
 * EmptyState component - Displays an empty state with icon, title, and description.
 * Uses Surface component for consistent styling and theme tokens.
 * 
 * @example
 * ```tsx
 * <EmptyState 
 *   icon="fa-shopping-cart"
 *   title="Your cart is empty"
 *   description="Add some items to get started"
 *   colorTheme="pink"
 * />
 * ```
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  colorTheme = 'pink',
  action
}) => {
  // Theme styles using consistent color tokens
  const themeStyles = {
    pink: {
      bg: 'bg-pink-50',
      text: 'text-pink-400',
    },
    orange: {
      bg: 'bg-orange-50',
      text: 'text-orange-400',
    },
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-500',
    },
    purple: {
      bg: 'bg-violet-50',
      text: 'text-violet-500',
    },
  };

  const theme = themeStyles[colorTheme];

  return (
    <div 
      data-component="empty-state" 
      className="flex flex-col items-center justify-center text-center py-20 px-4 animate-fadeInUp"
    >
      <Surface
        variant="default"
        texture="dots"
        textureOpacity={0.1}
        shadow="1"
        className={`w-32 h-32 flex items-center justify-center text-5xl mb-8 ${theme.bg} ${theme.text}`}
        padding="p-0"
      >
        <i className={`fas ${icon}`}></i>
      </Surface>
      
      <HeadingM className="mb-2 text-gray-800">{title}</HeadingM>
      <Body className="text-gray-400 max-w-xs mx-auto mb-8 text-sm">{description}</Body>
      
      {action && (
        <div className="mt-2">
          {action}
        </div>
      )}
    </div>
  );
};