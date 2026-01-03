import { useState, useEffect, useRef, RefObject } from 'react';

export interface MagneticConfig {
  threshold?: number; // Distance to trigger pull
  strength?: number;  // Multiplier for movement (0-1 usually, but here pixels)
}

/**
 * useMagnetic hook - Creates a magnetic pull effect when cursor is near an element.
 * Element moves slightly toward the cursor when within threshold distance.
 * 
 * @param ref - Ref to the element that should have magnetic effect
 * @param config - Configuration object
 * @param config.threshold - Distance in pixels to trigger pull (default: 100)
 * @param config.strength - Multiplier for movement strength (default: 0.2)
 * 
 * @returns Object containing x and y position offsets
 * 
 * @example
 * ```tsx
 * const dockRef = useRef<HTMLDivElement>(null);
 * const { x, y } = useMagnetic(dockRef, { threshold: 150, strength: 0.3 });
 * 
 * <div ref={dockRef} style={{ transform: `translate(${x}px, ${y}px)` }}>
 *   Magnetic Element
 * </div>
 * ```
 */
export const useMagnetic = (ref: RefObject<HTMLElement>, config: MagneticConfig = {}) => {
  const { threshold = 100, strength = 0.2 } = config;
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;

      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));

      if (dist < threshold) {
        // Calculate pull
        const pullX = (e.clientX - centerX) * strength;
        const pullY = (e.clientY - centerY) * strength;
        setPosition({ x: pullX, y: pullY });
      } else {
        // Reset if out of threshold and not already 0
        setPosition((prev) => (prev.x === 0 && prev.y === 0 ? prev : { x: 0, y: 0 }));
      }
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    // Safety reset
    ref.current?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      ref.current?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [threshold, strength, ref]);

  return { x: position.x, y: position.y };
};