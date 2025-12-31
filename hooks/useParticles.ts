import { useState, useCallback } from 'react';

interface Particle {
  id: number;
  text: string;
}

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