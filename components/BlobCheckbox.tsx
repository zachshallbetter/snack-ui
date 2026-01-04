import React, { useState, useEffect } from 'react';
import { useVerticalMorph } from '../hooks/useVerticalMorph';
import { InputSideBar } from './InputSideBar';
import { Checkbox } from './ui/Checkbox';
import { Icon } from './ui/Icon';

interface BlobCheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  type?: 'checkbox' | 'switch';
  className?: string;
}

/**
 * BlobCheckbox component - Checkbox with blob animations and morphing sidebar.
 * Uses Checkbox primitive for checkbox type, adds blob animations and switch support on top.
 * 
 * @example
 * ```tsx
 * <BlobCheckbox 
 *   label="Enable notifications" 
 *   checked={enabled}
 *   onChange={setEnabled}
 * />
 * 
 * <BlobCheckbox 
 *   label="Dark mode"
 *   checked={darkMode}
 *   onChange={setDarkMode}
 *   type="switch"
 * />
 * ```
 */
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
        {type === 'switch' ? (
          // Switch Style - custom implementation (not in primitive)
          <>
            <input 
              type="checkbox" 
              className="sr-only" 
              checked={checked} 
              onChange={(e) => onChange(e.target.checked)}
              role="switch"
              aria-checked={checked}
            />
            <div className={`w-12 h-7 rounded-full p-1 transition-all duration-300 ease-in-out ${checked ? 'bg-[var(--primary)] shadow-inner' : 'bg-gray-200'}`}>
              <div 
                  className={`
                      w-5 h-5 bg-white rounded-full shadow-md transform transition-all duration-300 cubic-bezier(0.175, 0.885, 0.32, 1.275)
                      ${checked ? 'translate-x-5' : 'translate-x-0'}
                      ${isAnimating ? 'w-6' : 'w-5'} /* Elastic Stretch during movement */
                  `} 
              />
            </div>
          </>
        ) : (
          // Checkbox Style - use Checkbox primitive but with custom styling for blob animations
          <div className="relative">
            <Checkbox
              checked={checked}
              onChange={(e) => onChange(e.target.checked)}
              variant="primary"
              size="md"
              className="sr-only"
            />
            {/* Custom checkbox visual with blob animations */}
            <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 
              ${checked ? 'bg-[var(--primary)] border-[var(--primary)] shadow-sm scale-110' : 'bg-white border-gray-200 group-hover:border-gray-300 scale-100'}
              ${isAnimating ? 'rotate-12' : 'rotate-0'}
            `}>
              {checked && (
                <Icon name="fa-check" size="sm" className="text-white transform transition-transform duration-200 scale-100" aria-hidden="true" />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Persistent Morph Bar */}
      <InputSideBar state={barState} color={barColor} />
    </label>
  );
};