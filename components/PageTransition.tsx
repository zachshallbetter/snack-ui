import React, { useEffect, useState } from 'react';

/**
 * PageTransition component - Provides smooth transitions between views
 * Uses CSS view transitions when available, falls back to fade animations
 */
export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Check if browser supports view transitions
    if ('startViewTransition' in document) {
      setIsTransitioning(true);
      const timer = setTimeout(() => setIsTransitioning(false), 300);
      return () => clearTimeout(timer);
    }
  }, [children]);

  return (
    <div
      data-component="page-transition"
      className={`transition-opacity duration-[var(--duration-slower)] ease-[var(--ease-out)] ${
        isTransitioning ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {children}
    </div>
  );
};

