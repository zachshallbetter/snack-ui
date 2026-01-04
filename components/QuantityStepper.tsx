import React, { useState, useEffect, useCallback } from 'react';
import { Button } from './ui/Button';

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'compact';
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({ 
  value, 
  min = 1, 
  max = 99, 
  onChange, 
  className = '',
  size = 'md'
}) => {
  const [direction, setDirection] = useState<'up' | 'down'>('up');
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
      setAnimating(true);
      const timer = setTimeout(() => setAnimating(false), 200);
      return () => clearTimeout(timer);
  }, [value]);

  const handleDecrease = useCallback(() => {
    if (value > min) {
        setDirection('down');
        onChange(value - 1);
    }
  }, [value, min, onChange]);

  const handleIncrease = useCallback(() => {
    if (value < max) {
        setDirection('up');
        onChange(value + 1);
    }
  }, [value, max, onChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      handleIncrease();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      handleDecrease();
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChange(min);
    } else if (e.key === 'End') {
      e.preventDefault();
      onChange(max);
    }
  }, [handleIncrease, handleDecrease, onChange, min, max]);

  const sizes = {
    sm: { container: 'p-0.5', btn: 'min-w-[32px] min-h-[32px] w-6 h-6', text: 'w-6 text-xs', icon: 'text-[8px]' },
    md: { container: 'p-1', btn: 'min-w-[36px] min-h-[36px] w-8 h-8', text: 'w-8 text-sm', icon: 'text-[10px]' },
    lg: { container: 'p-1.5', btn: 'min-w-[44px] min-h-[44px] w-10 h-10', text: 'w-10 text-base', icon: 'text-xs' },
    compact: { container: 'p-1 gap-0.5', btn: 'min-w-[32px] min-h-[32px] w-7 h-7', text: 'w-6 text-xs', icon: 'text-[9px]' },
  };

  const s = sizes[size];

  // Animation Utilities
  const animClass = animating 
    ? (direction === 'up' ? 'animate-slideUp' : 'animate-slideDown') 
    : '';

  return (
    <>
    <style>{`
        @keyframes slideUp {
            0% { transform: translateY(50%) scale(0.8); opacity: 0; filter: blur(2px); }
            100% { transform: translateY(0) scale(1); opacity: 1; filter: blur(0); }
        }
        @keyframes slideDown {
            0% { transform: translateY(-50%) scale(0.8); opacity: 0; filter: blur(2px); }
            100% { transform: translateY(0) scale(1); opacity: 1; filter: blur(0); }
        }
        .animate-slideUp { animation: slideUp 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .animate-slideDown { animation: slideDown 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
    `}</style>
    
    <div 
      data-component="quantity-stepper" 
      className={`flex items-center gap-1 bg-gray-50 rounded-xl border border-gray-100 ${s.container} ${className}`}
      role="group"
      aria-label="Quantity stepper"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <Button
        icon="fa-minus"
        size="sm"
        variant="default"
        onClick={handleDecrease}
        disabled={value <= min}
        className={`${s.btn} rounded-lg bg-white text-gray-400 hover:text-gray-900 hover:bg-white border border-transparent shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 touch-manipulation focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-1`}
        aria-label="Decrease quantity"
      />
      
      <div 
        className={`${s.text} h-full relative overflow-hidden flex items-center justify-center`}
        aria-live="polite"
        aria-atomic="true"
      >
          <span key={value} className={`font-black text-gray-900 select-none block ${animClass}`}>
            {value}
          </span>
      </div>
      
      <Button
        icon="fa-plus"
        size="sm"
        variant="default"
        onClick={handleIncrease}
        disabled={value >= max}
        className={`${s.btn} rounded-lg bg-white text-gray-400 hover:text-gray-900 hover:bg-white border border-transparent shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 touch-manipulation focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-1`}
        aria-label="Increase quantity"
      />
    </div>
    </>
  );
};