import React, { useState, useRef, ReactNode, useEffect } from 'react';
import { Surface } from './Surface';
import { useClickOutside } from '../../hooks/useClickOutside';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  children: ReactNode;
  content: ReactNode;
  position?: TooltipPosition;
  delay?: number;
  disabled?: boolean;
  className?: string;
  contentClassName?: string;
}

/**
 * Tooltip component - Contextual information tooltip with positioning and delay.
 * Uses Surface component for styling and design tokens.
 * 
 * @example
 * ```tsx
 * <Tooltip content="This is a tooltip" position="top">
 *   <button>Hover me</button>
 * </Tooltip>
 * 
 * <Tooltip content={<span>Rich <strong>content</strong></span>} delay={500}>
 *   <IconButton icon="fa-info" />
 * </Tooltip>
 * ```
 */
export const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  position = 'top',
  delay = 200,
  disabled = false,
  className = '',
  contentClassName = '',
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Close tooltip when clicking outside (for accessibility)
  useClickOutside(tooltipRef, () => {
    if (isVisible) setIsVisible(false);
  }, isVisible);

  const handleMouseEnter = () => {
    if (disabled) return;
    const actualDelay = isReducedMotion ? 0 : delay;
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, actualDelay);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsVisible(false);
  };

  const handleFocus = () => {
    if (disabled) return;
    setIsVisible(true);
  };

  const handleBlur = () => {
    setIsVisible(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && isVisible) {
      setIsVisible(false);
    }
  };

  // Position classes
  const positionClasses: Record<TooltipPosition, string> = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  // Arrow classes
  const arrowClasses: Record<TooltipPosition, string> = {
    top: 'top-full left-1/2 -translate-x-1/2 border-t-gray-900 border-l-transparent border-r-transparent border-b-transparent',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-gray-900 border-l-transparent border-r-transparent border-t-transparent',
    left: 'left-full top-1/2 -translate-y-1/2 border-l-gray-900 border-t-transparent border-b-transparent border-r-transparent',
    right: 'right-full top-1/2 -translate-y-1/2 border-r-gray-900 border-t-transparent border-b-transparent border-l-transparent',
  };

  return (
    <div
      ref={tooltipRef}
      data-component="tooltip"
      className={`relative inline-block ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      tabIndex={disabled ? -1 : 0}
    >
      {children}
      
      {isVisible && !disabled && (
        <div
          className={`
            absolute z-[var(--z-tooltip)]
            ${positionClasses[position]}
            pointer-events-none
            ${!isReducedMotion ? 'animate-fadeInUp' : ''}
            transition-opacity ease-[var(--ease-out)]
          `}
          style={{
            transitionDuration: isReducedMotion ? '0ms' : 'var(--duration-fast)',
            animationDuration: isReducedMotion ? '0ms' : 'var(--duration-fast)',
          }}
          role="tooltip"
          aria-live="polite"
        >
          <Surface
            variant="default"
            shadow="2"
            background="bg-gray-900"
            className={`text-white ${contentClassName}`}
            padding="px-3 py-2"
          >
            <div className="text-xs font-medium whitespace-nowrap">
              {content}
            </div>
            
            {/* Arrow */}
            <div
              className={`
                absolute w-0 h-0 border-4
                ${arrowClasses[position]}
              `}
            />
          </Surface>
        </div>
      )}
    </div>
  );
};

