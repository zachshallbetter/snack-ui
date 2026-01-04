import React, { useEffect, useState } from 'react';

interface ConfettiProps {
  trigger: boolean;
  duration?: number;
  colors?: string[];
  onComplete?: () => void;
}

/**
 * Confetti component - Celebration animation with falling particles.
 * Perfect for success states, achievements, and celebrations.
 * 
 * @example
 * ```tsx
 * <Confetti trigger={showConfetti} duration={3000} />
 * ```
 */
export const Confetti: React.FC<ConfettiProps> = ({
  trigger,
  duration = 3000,
  colors = ['#E91E63', '#00BCD4', '#4CAF50', '#FFC107', '#9C27B0'],
  onComplete,
}) => {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    color: string;
    angle: number;
    velocity: number;
    size: number;
  }>>([]);

  useEffect(() => {
    if (!trigger) {
      setParticles([]);
      return;
    }

    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: Math.random() * 360,
      velocity: 2 + Math.random() * 3,
      size: 4 + Math.random() * 4,
    }));

    setParticles(newParticles);

    const timer = setTimeout(() => {
      setParticles([]);
      onComplete?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [trigger, duration, colors, onComplete]);

  if (particles.length === 0) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[200] overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            transform: `rotate(${particle.angle}deg)`,
            animation: `confettiFall ${duration}ms ease-out forwards`,
            animationDelay: `${particle.id * 10}ms`,
            boxShadow: `0 0 ${particle.size}px ${particle.color}`,
          }}
        />
      ))}
      <style>{`
        @keyframes confettiFall {
          to {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes confettiFall {
            to {
              opacity: 0;
            }
          }
        }
      `}</style>
    </div>
  );
};

