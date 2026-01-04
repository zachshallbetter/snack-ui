import React, { useState, useEffect } from 'react';

export type SkeletonVariant = 'rect' | 'circle' | 'text' | 'card' | 'avatar' | 'line';
export type SkeletonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
  variant?: SkeletonVariant;
  size?: SkeletonSize;
}

/**
 * Skeleton component - Loading placeholder with shimmer effect.
 * Uses design tokens for consistent sizing and animations.
 * 
 * @example
 * ```tsx
 * <Skeleton variant="card" size="lg" />
 * <Skeleton variant="text" width="200px" />
 * <Skeleton variant="avatar" size="md" />
 * ```
 */
export const Skeleton: React.FC<SkeletonProps> = ({ 
  width, 
  height, 
  className = '',
  variant = 'rect',
  size = 'md'
}) => {
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  // Size presets
  const sizePresets: Record<SkeletonVariant, Record<SkeletonSize, { width: string; height: string }>> = {
    rect: {
      xs: { width: '4rem', height: '4rem' },
      sm: { width: '6rem', height: '6rem' },
      md: { width: '8rem', height: '8rem' },
      lg: { width: '12rem', height: '12rem' },
      xl: { width: '16rem', height: '16rem' },
    },
    circle: {
      xs: { width: '1.5rem', height: '1.5rem' },
      sm: { width: '2rem', height: '2rem' },
      md: { width: '3rem', height: '3rem' },
      lg: { width: '4rem', height: '4rem' },
      xl: { width: '6rem', height: '6rem' },
    },
    text: {
      xs: { width: '4rem', height: '0.75rem' },
      sm: { width: '6rem', height: '0.875rem' },
      md: { width: '8rem', height: '1rem' },
      lg: { width: '12rem', height: '1.25rem' },
      xl: { width: '16rem', height: '1.5rem' },
    },
    card: {
      xs: { width: '100%', height: '8rem' },
      sm: { width: '100%', height: '12rem' },
      md: { width: '100%', height: '16rem' },
      lg: { width: '100%', height: '20rem' },
      xl: { width: '100%', height: '24rem' },
    },
    avatar: {
      xs: { width: '2rem', height: '2rem' },
      sm: { width: '2.5rem', height: '2.5rem' },
      md: { width: '3rem', height: '3rem' },
      lg: { width: '4rem', height: '4rem' },
      xl: { width: '6rem', height: '6rem' },
    },
    line: {
      xs: { width: '100%', height: '0.5rem' },
      sm: { width: '100%', height: '0.75rem' },
      md: { width: '100%', height: '1rem' },
      lg: { width: '100%', height: '1.25rem' },
      xl: { width: '100%', height: '1.5rem' },
    },
  };

  // Get dimensions
  const preset = sizePresets[variant][size];
  const finalWidth = width || preset.width;
  const finalHeight = height || preset.height;

  // Border radius based on variant and tokens
  const radiusClasses: Record<SkeletonVariant, string> = {
    circle: 'rounded-full',
    text: 'rounded-[var(--radius-xs)]',
    rect: 'rounded-[var(--radius-md)]',
    card: 'rounded-[var(--radius-xl)]',
    avatar: 'rounded-full',
    line: 'rounded-[var(--radius-xs)]',
  };

  const baseClasses = `bg-gray-100 relative overflow-hidden ${isReducedMotion ? '' : 'animate-pulse'}`;
  const roundedClass = radiusClasses[variant];
  
  return (
    <div 
      data-component="skeleton"
      className={`${baseClasses} ${roundedClass} ${className}`} 
      style={{ 
        width: finalWidth, 
        height: finalHeight,
        animationDuration: isReducedMotion ? '0.01ms' : 'var(--duration-slower)',
      }}
      aria-label="Loading"
      aria-live="polite"
    >
      {/* Shimmer Effect - using token-based duration, disabled for reduced motion */}
      {!isReducedMotion && (
        <div 
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
          style={{
            animation: `shimmer var(--duration-slower) ease-in-out infinite`,
          }}
          aria-hidden="true"
        />
      )}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes shimmer {
            0%, 100% { transform: translateX(0); }
          }
        }
      `}</style>
    </div>
  );
};