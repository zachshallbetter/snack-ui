
import React, { useEffect, useRef, useState } from 'react';

export const InteractiveBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || isReducedMotion) return;

    let rafId: number;
    
    const handleMouseMove = (e: MouseEvent) => {
        // Optimize by using requestAnimationFrame to avoid thrashing layout
        if (rafId) return;
        
        rafId = requestAnimationFrame(() => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            
            el.style.setProperty('--mouse-x', `${x}%`);
            el.style.setProperty('--mouse-y', `${y}%`);
            rafId = 0;
        });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion]);

  return (
    <div 
        ref={containerRef}
        data-component="interactive-background"
        className="fixed inset-0 w-full h-full pointer-events-none z-[-1] overflow-hidden bg-gray-100"
        style={{
            '--mouse-x': '50%',
            '--mouse-y': '50%'
        } as React.CSSProperties}
    >
        {/* 
            Dynamic Spotlight 
            Follows mouse position to create subtle lighting depth.
            Disabled when reduced motion is preferred.
        */}
        <div 
            className="absolute inset-0 transition-opacity duration-1000 ease-out"
            style={{
                background: `radial-gradient(circle 800px at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)`,
                opacity: isReducedMotion ? 0.3 : 0.6,
                mixBlendMode: 'overlay',
                transition: isReducedMotion ? 'none' : 'opacity 1s ease-out',
            }}
        />

        {/* Subtle Vignette to focus center */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.03)_100%)]"></div>
    </div>
  );
};
