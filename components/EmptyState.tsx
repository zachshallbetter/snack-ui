import React from 'react';
import { HeadingM, Body } from './Typography';
import { TextureOverlay } from './TextureOverlay';

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  colorTheme?: 'pink' | 'orange' | 'blue' | 'purple';
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  colorTheme = 'pink',
  action
}) => {
  const themeStyles = {
    pink: 'bg-pink-50 text-pink-400',
    orange: 'bg-orange-50 text-orange-400',
    blue: 'bg-blue-50 text-blue-500',
    purple: 'bg-violet-50 text-violet-500',
  };

  return (
    <div data-component="empty-state" className="flex flex-col items-center justify-center text-center py-20 px-4 animate-fadeInUp">
        <div className={`w-32 h-32 rounded-[var(--radius-xl)] flex items-center justify-center text-5xl mb-8 relative overflow-hidden shadow-sm ${themeStyles[colorTheme]}`}>
            <TextureOverlay type="dots" opacity={0.1} />
            <i className={`fas ${icon}`}></i>
        </div>
        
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