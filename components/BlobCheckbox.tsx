import React, { useState, useEffect } from 'react';
import { useVerticalMorph } from '../hooks/useVerticalMorph';
import { InputSideBar } from './InputSideBar';

interface BlobCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  type?: 'checkbox' | 'switch';
  className?: string;
}

export const BlobCheckbox: React.FC<BlobCheckboxProps> = ({ 
  label, 
  checked, 
  onChange, 
  type = 'checkbox',
  className = ''
}) => {
  const { isHovered, bind } = useVerticalMorph();
  const [isAnimating, setIsAnimating] = useState(false);

  // Trigger animation state on change to play the stretch effect
  useEffect(() => {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
  }, [checked]);

  // Determine bar state
  const barState = checked ? 'active' : (isHovered ? 'hover' : 'idle');
  const barColor = checked ? 'var(--primary)' : undefined;

  return (
    <label 
        data-component="blob-checkbox"
        className={`relative flex items-center justify-between cursor-pointer group select-none py-3 pl-4 pr-6 bg-transparent hover:bg-white/50 rounded-xl transition-colors ${className}`}
        {...bind}
    >
      <span className={`text-xs font-bold transition-colors ${checked ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'}`}>
        {label}
      </span>
      
      <div className="relative z-10">
        <input 
          type="checkbox" 
          className="sr-only" 
          checked={checked} 
          onChange={(e) => onChange(e.target.checked)}
          role={type === 'switch' ? 'switch' : 'checkbox'}
          aria-checked={checked}
        />
        
        {type === 'switch' ? (
          // Switch Style
          <div className={`w-12 h-7 rounded-full p-1 transition-all duration-300 ease-in-out ${checked ? 'bg-[var(--primary)] shadow-inner' : 'bg-gray-200'}`}>
            <div 
                className={`
                    w-5 h-5 bg-white rounded-full shadow-md transform transition-all duration-300 cubic-bezier(0.175, 0.885, 0.32, 1.275)
                    ${checked ? 'translate-x-5' : 'translate-x-0'}
                    ${isAnimating ? 'w-6' : 'w-5'} /* Elastic Stretch during movement */
                `} 
            />
          </div>
        ) : (
          // Checkbox Style
          <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 
            ${checked ? 'bg-[var(--primary)] border-[var(--primary)] shadow-sm scale-110' : 'bg-white border-gray-200 group-hover:border-gray-300 scale-100'}
            ${isAnimating ? 'rotate-12' : 'rotate-0'}
          `}>
             <i className={`fas fa-check text-white text-xs transform transition-transform duration-200 ${checked ? 'scale-100' : 'scale-0'}`}></i>
          </div>
        )}
      </div>

      {/* Persistent Morph Bar */}
      <InputSideBar state={barState} color={barColor} />
    </label>
  );
};