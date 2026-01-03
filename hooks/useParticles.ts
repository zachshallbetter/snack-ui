import { useState, useCallback } from 'react';

interface Particle {
  id: number;
  text: string;
}

/**
 * useParticles hook - Manages a collection of temporary particles with auto-cleanup.
 * Useful for visual feedback effects like emoji reactions or floating text.
 * 
 * @param duration - Duration in milliseconds before particles are automatically removed (default: 1000)
 * 
 * @returns Object containing particles array and spawn function
 * 
 * @example
 * ```tsx
 * const { particles, spawn } = useParticles(2000);
 * 
 * <button onClick={() => spawn('+1')}>
 *   Like
 * </button>
 * 
 * {particles.map(p => (
 *   <div key={p.id}>{p.text}</div>
 * ))}
 * ```
 */
export const useParticles = (duration = 1000) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  const spawn = useCallback((text: string) => {
    const id = Date.now();
    setParticles(prev => [...prev, { id, text }]);
    
    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id !== id));
    }, duration);
  }, [duration]);

  return { particles, spawn };
};