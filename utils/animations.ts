/**
 * Animation utility functions for consistent animation patterns.
 * Uses design tokens for durations and easings.
 */

/**
 * Get animation duration class using design tokens
 */
export const getDuration = (speed: 'fast' | 'base' | 'slow' | 'slower' | 'slowest' = 'base'): string => {
  const durations = {
    fast: 'var(--duration-fast)',
    base: 'var(--duration-base)',
    slow: 'var(--duration-slow)',
    slower: 'var(--duration-slower)',
    slowest: 'var(--duration-slowest)',
  };
  return durations[speed];
};

/**
 * Get easing function using design tokens
 */
export const getEasing = (type: 'out' | 'spring' | 'bounce' = 'out'): string => {
  const easings = {
    out: 'var(--ease-out)',
    spring: 'var(--ease-spring)',
    bounce: 'var(--ease-bounce)',
  };
  return easings[type];
};

/**
 * Create transition string using design tokens
 */
export const createTransition = (
  properties: string | string[],
  speed: 'fast' | 'base' | 'slow' | 'slower' | 'slowest' = 'base',
  easing: 'out' | 'spring' | 'bounce' = 'out'
): string => {
  const duration = getDuration(speed);
  const ease = getEasing(easing);
  const props = Array.isArray(properties) ? properties.join(', ') : properties;
  return `${props} ${duration} ${ease}`;
};

/**
 * Animation keyframes for common effects
 */
export const keyframes = {
  fadeIn: `
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `,
  fadeInUp: `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
  fadeInDown: `
    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
  scaleIn: `
    @keyframes scaleIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `,
  shimmer: `
    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
  `,
  ripple: `
    @keyframes ripple {
      0% {
        transform: scale(0);
        opacity: 1;
      }
      100% {
        transform: scale(4);
        opacity: 0;
      }
    }
  `,
  shake: `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
      20%, 40%, 60%, 80% { transform: translateX(4px); }
    }
  `,
};

/**
 * Get animation class name for common animations
 */
export const getAnimation = (
  name: 'fadeIn' | 'fadeInUp' | 'fadeInDown' | 'scaleIn' | 'shimmer' | 'ripple' | 'shake',
  duration?: string,
  easing?: string
): string => {
  const baseClasses = {
    fadeIn: 'animate-fadeIn',
    fadeInUp: 'animate-fadeInUp',
    fadeInDown: 'animate-fadeInDown',
    scaleIn: 'animate-scaleIn',
    shimmer: 'animate-shimmer',
    ripple: 'animate-ripple',
    shake: 'animate-shake',
  };

  let className = baseClasses[name];
  
  if (duration) {
    className += ` duration-[${duration}]`;
  }
  
  if (easing) {
    className += ` ease-[${easing}]`;
  }

  return className;
};

/**
 * Get stagger delay for list animations
 */
export const getStaggerDelay = (index: number, baseDelay: number = 50): number => {
  return index * baseDelay;
};

/**
 * Create staggered animation styles
 */
export const createStaggeredAnimation = (
  count: number,
  baseDelay: number = 50,
  animationName: string = 'fadeInUp'
): string => {
  return Array.from({ length: count })
    .map((_, i) => {
      const delay = getStaggerDelay(i, baseDelay);
      return `.stagger-${i} {
        animation: ${animationName} 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        animation-delay: ${delay}ms;
        opacity: 0;
      }`;
    })
    .join('\n');
};

/**
 * Common animation presets
 */
export const animations = {
  fadeIn: {
    className: 'animate-fadeIn',
    style: { animationDuration: 'var(--duration-base)', animationTimingFunction: 'var(--ease-out)' },
  },
  fadeInUp: {
    className: 'animate-fadeInUp',
    style: { animationDuration: 'var(--duration-slow)', animationTimingFunction: 'var(--ease-out)' },
  },
  scaleIn: {
    className: 'animate-scaleIn',
    style: { animationDuration: 'var(--duration-base)', animationTimingFunction: 'var(--ease-spring)' },
  },
  shimmer: {
    className: 'animate-shimmer',
    style: { animationDuration: 'var(--duration-slower)', animationTimingFunction: 'linear', animationIterationCount: 'infinite' },
  },
};

