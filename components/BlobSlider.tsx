import React from 'react';
import { useVerticalMorph, MorphState } from '../hooks/useVerticalMorph';
import { InputSideBar } from './InputSideBar';

interface BlobSliderProps {
  min?: number;
  max?: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  label?: string;
  className?: string;
  validationStatus?: 'success' | 'error' | 'loading';
}

export const BlobSlider: React.FC<BlobSliderProps> = ({
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  label,
  className = '',
  validationStatus
}) => {
  const { isHovered, isActive, bind } = useVerticalMorph();
  const percentage = ((value - min) / (max - min)) * 100;

  // Determine rail state
  let sidebarState: MorphState = 'idle';
  if (validationStatus) sidebarState = validationStatus;
  else if (isActive) sidebarState = 'active';
  else if (isHovered) sidebarState = 'hover';

  return (
    <div data-component="blob-slider" className={`relative pr-6 ${className}`} {...bind}>
        <div className="flex items-center gap-4">
            
            {/* Label */}
            {label && (
                <div className="flex items-center gap-3 text-gray-600 text-sm font-medium min-w-[100px]">
                    {label}
                </div>
            )}
            
            {/* The Track & Thumb */}
            <div className="relative flex-1 h-8 flex items-center cursor-pointer group">
                {/* Track Background */}
                <div className="absolute left-0 right-0 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="w-full h-full opacity-0"></div>
                </div>
                
                {/* Active Track (Black) */}
                <div 
                    className={`absolute left-0 h-1.5 rounded-full transition-colors duration-300 ${validationStatus === 'error' ? 'bg-red-500' : validationStatus === 'success' ? 'bg-emerald-500' : 'bg-gray-900'}`} 
                    style={{ width: `${percentage}%` }}
                />

                {/* Remaining Track (Gray) */}
                <div 
                    className="absolute right-0 h-1.5 bg-gray-200 rounded-full" 
                    style={{ left: `${percentage}%` }}
                />
                
                {/* Invisible Input for interaction */}
                <input 
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
                />
                
                {/* The Thumb (Visual) */}
                <div 
                    className={`absolute w-6 h-6 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.3)] border-[3px] pointer-events-none transition-transform z-20 flex items-center justify-center
                        ${validationStatus === 'error' ? 'border-red-500' : validationStatus === 'success' ? 'border-emerald-500' : 'border-gray-900'}
                    `}
                    style={{ 
                        left: `calc(${percentage}% - 12px)`,
                        transform: isActive ? 'scale(1.2)' : isHovered ? 'scale(1.1)' : 'scale(1)'
                    }}
                >
                </div>
            </div>

            {/* Value Badge */}
            <div className="bg-white border border-gray-200 px-3 py-1.5 rounded-xl min-w-[3rem] text-center shadow-sm">
                <span className="text-xs font-bold font-mono text-gray-900">{value}</span>
            </div>
        </div>

        {/* Unified Status Rail */}
        <InputSideBar state={sidebarState} />
    </div>
  );
};
