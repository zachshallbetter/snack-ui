
import React, { useEffect, useRef } from 'react';

export const InteractiveBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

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

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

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
        */}
        <div 
            className="absolute inset-0 transition-opacity duration-1000 ease-out"
            style={{
                background: `radial-gradient(circle 800px at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)`,
                opacity: 0.6,
                mixBlendMode: 'overlay'
            }}
        />

        {/* Subtle Vignette to focus center */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.03)_100%)]"></div>
    </div>
  );
};
