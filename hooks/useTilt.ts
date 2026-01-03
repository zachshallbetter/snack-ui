import React, { useState, useCallback, useRef, RefObject } from 'react';

export interface TiltConfig {
  maxRotation?: number;
  scaleOnHover?: number;
  perspective?: number;
}

/**
 * useTilt hook - Provides 3D tilt effect for interactive elements.
 * Uses requestAnimationFrame for smooth performance and CSS custom properties for glare effects.
 * 
 * @param config - Configuration object for tilt behavior
 * @param config.maxRotation - Maximum rotation angle in degrees (default: 5)
 * @param config.scaleOnHover - Scale factor when hovering (default: 1.02)
 * @param config.perspective - CSS perspective value (default: 1000px)
 * 
 * @returns Object containing refs and event handlers for tilt effect
 * 
 * @example
 * ```tsx
 * const { containerRef, rotateRef, glareRef, handleMouseMove, handleMouseEnter, handleMouseLeave } = useTilt({
 *   maxRotation: 10,
 *   scaleOnHover: 1.05
 * });
 * 
 * <div ref={containerRef} onMouseMove={handleMouseMove} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
 *   <div ref={rotateRef}>Content</div>
 *   <div ref={glareRef}>Glare overlay</div>
 * </div>
 * ```
 */
export const useTilt = (config: TiltConfig = {}) => {
  const { maxRotation = 5, scaleOnHover = 1.02 } = config;
  
  // Refs for direct DOM manipulation (bypassing React render cycle)
  const containerRef = useRef<HTMLDivElement>(null); // The element receiving mouse events
  const rotateRef = useRef<HTMLDivElement>(null);    // The element being rotated
  const glareRef = useRef<HTMLDivElement>(null);     // The glare gradient element

  // State only for semantic changes (hovering), not frame updates
  const [isHovering, setIsHovering] = useState(false);
  
  // Animation frame reference
  const rafId = useRef<number | null>(null);

  const updateTransform = (x: number, y: number, rect: DOMRect) => {
    if (!rotateRef.current) return;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxRotation;
    const rotateY = ((x - centerX) / centerX) * maxRotation;

    rotateRef.current.style.transform = `
        perspective(1000px) 
        rotateX(${rotateX.toFixed(2)}deg) 
        rotateY(${rotateY.toFixed(2)}deg) 
        scale3d(${scaleOnHover}, ${scaleOnHover}, ${scaleOnHover})
    `;

    if (glareRef.current) {
        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        
        glareRef.current.style.opacity = '1';
        // We use a CSS variable or direct background update. 
        // Assuming the component sets the specific gradient type, we just update position if possible, 
        // OR we just expose the percentage for the component to use via CSS vars?
        // For simplicity and compatibility with existing code which does complex gradients:
        // We will stick to the previous pattern but allow the component to read values via a callback?
        // Actually, updating custom properties is cleaner.
        
        rotateRef.current.style.setProperty('--glare-x', `${glareX.toFixed(1)}%`);
        rotateRef.current.style.setProperty('--glare-y', `${glareY.toFixed(1)}%`);
        rotateRef.current.style.setProperty('--glare-opacity', '1');
    }
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    
    // Throttle via RAF
    if (rafId.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    rafId.current = requestAnimationFrame(() => {
        updateTransform(x, y, rect);
        rafId.current = null;
    });
  }, [maxRotation, scaleOnHover]);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);
  
  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    if (rafId.current) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
    }
    
    // Reset transform
    if (rotateRef.current) {
        rotateRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        rotateRef.current.style.removeProperty('--glare-x');
        rotateRef.current.style.removeProperty('--glare-y');
        rotateRef.current.style.setProperty('--glare-opacity', '0');
    }
    if (glareRef.current) {
        glareRef.current.style.opacity = '0';
    }
  }, []);

  return { 
    containerRef,
    rotateRef,
    glareRef,
    isHovering, 
    handleMouseMove, 
    handleMouseEnter, 
    handleMouseLeave
  };
};