import React, { useCallback } from 'react';
import { Card } from './ui/Card';
import { HeadingM, Body } from './ui/Typography';
import { Button } from './ui/Button';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  actionText: string;
  onAction: () => void;
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ 
  icon, 
  title, 
  description, 
  actionText, 
  onAction,
  className = ''
}) => {
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onAction();
    }
  }, [onAction]);

  return (
    <Card
      variant="default"
      texture="dots"
      textureOpacity={0.15}
      tilt={false}
      shadow="2"
      background="bg-gradient-to-br from-white to-gray-50"
      border="border border-gray-100"
      className={`group w-full h-full ${className}`}
      role="article"
      aria-labelledby={`feature-${title.replace(/\s+/g, '-').toLowerCase()}-title`}
    >
      <div className="flex flex-col items-center text-center justify-center p-8 h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/50 pointer-events-none rounded-[inherit]" />
        
        <div className="w-24 h-24 bg-white rounded-[var(--radius-lg)] shadow-sm flex items-center justify-center mb-6 relative group-hover:scale-110 transition-transform duration-[var(--duration-slower)] ease-[var(--ease-out)] border border-gray-50">
          <span className="text-4xl text-gray-400 group-hover:text-[var(--primary)] transition-colors">{icon}</span>
        </div>
        
        <div>
          <HeadingM 
            id={`feature-${title.replace(/\s+/g, '-').toLowerCase()}-title`}
            className="mb-2"
          >
            {title}
          </HeadingM>
          <Body className="mb-8 text-sm px-4 text-gray-500">{description}</Body>
        </div>
        
        <Button
          onClick={onAction}
          onKeyDown={handleKeyDown}
          variant="default"
          size="md"
          className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-[var(--primary)] shadow-lg hover:shadow-pink-200"
          aria-label={`${actionText}: ${title}`}
        >
          {actionText}
        </Button>
      </div>
    </Card>
  );
};

FeatureCard.displayName = 'FeatureCard';