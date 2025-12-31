import React, { useState, useEffect } from 'react';
import { RippleButton } from './RippleButton';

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

  const handleDecrease = () => {
    if (value > min) {
        setDirection('down');
        onChange(value - 1);
    }
  };

  const handleIncrease = () => {
    if (value < max) {
        setDirection('up');
        onChange(value + 1);
    }
  };

  const sizes = {
    sm: { container: 'p-0.5', btn: 'w-6 h-6', text: 'w-6 text-xs', icon: 'text-[8px]' },
    md: { container: 'p-1', btn: 'w-8 h-8', text: 'w-8 text-sm', icon: 'text-[10px]' },
    lg: { container: 'p-1.5', btn: 'w-10 h-10', text: 'w-10 text-base', icon: 'text-xs' },
    compact: { container: 'p-1 gap-0.5', btn: 'w-7 h-7', text: 'w-6 text-xs', icon: 'text-[9px]' },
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
    
    <div data-component="quantity-stepper" className={`flex items-center gap-1 bg-gray-50 rounded-xl border border-gray-100 ${s.container} ${className}`}>
      <RippleButton 
        onClick={handleDecrease}
        disabled={value <= min}
        className={`${s.btn} rounded-lg bg-white text-gray-400 hover:text-gray-900 hover:bg-white border border-transparent shadow-sm hover:shadow-md flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-90 hover:scale-105`}
      >
        <i className={`fas fa-minus ${s.icon}`}></i>
      </RippleButton>
      
      <div className={`${s.text} h-full relative overflow-hidden flex items-center justify-center`}>
          <span key={value} className={`font-black text-gray-900 select-none block ${animClass}`}>
            {value}
          </span>
      </div>
      
      <RippleButton 
        onClick={handleIncrease}
        disabled={value >= max}
        className={`${s.btn} rounded-lg bg-white text-gray-400 hover:text-gray-900 hover:bg-white border border-transparent shadow-sm hover:shadow-md flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-90 hover:scale-105`}
      >
        <i className={`fas fa-plus ${s.icon}`}></i>
      </RippleButton>
    </div>
    </>
  );
};