import React from 'react';

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type SpinnerVariant = 'default' | 'primary' | 'white' | 'gray';

export interface LoadingSpinnerProps {
  size?: SpinnerSize;
  variant?: SpinnerVariant;
  className?: string;
  label?: string;
}

/**
 * LoadingSpinner component - Animated loading spinner with size and color variants.
 * Uses design tokens for consistent sizing and animations.
 * 
 * @example
 * ```tsx
 * // Basic spinner
 * <LoadingSpinner />
 * 
 * // Large primary spinner with label
 * <LoadingSpinner size="lg" variant="primary" label="Loading..." />
 * 
 * // Small white spinner for dark backgrounds
 * <LoadingSpinner size="sm" variant="white" />
 * ```
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  variant = 'default',
  className = '',
  label,
}) => {
  // Size mapping using design tokens
  const sizeClasses: Record<SpinnerSize, string> = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  };

  // Variant color mapping
  const variantColors: Record<SpinnerVariant, string> = {
    default: 'text-gray-400',
    primary: 'text-[var(--primary)]',
    white: 'text-white',
    gray: 'text-gray-600',
  };

  const spinnerClass = `${sizeClasses[size]} ${variantColors[variant]} ${className}`;

  const [isReducedMotion, setIsReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <div 
      data-component="loading-spinner"
      className="flex flex-col items-center justify-center gap-2"
      role="status"
      aria-label={label || 'Loading'}
      aria-live="polite"
    >
      <svg
        className={`${isReducedMotion ? '' : 'animate-spin'} ${spinnerClass}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        style={{
          animationDuration: isReducedMotion ? '0.01ms' : 'var(--duration-slower)',
          animationTimingFunction: 'linear',
        }}
        aria-hidden="true"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      {label && (
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          {label}
        </span>
      )}
      <span className="sr-only">{label || 'Loading'}</span>
    </div>
  );
};

