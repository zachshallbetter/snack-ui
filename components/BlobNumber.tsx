import React from 'react';
import { useVerticalMorph, MorphState } from '../hooks/useVerticalMorph';
import { InputSideBar } from './InputSideBar';
import { Input } from './ui/Input';

interface BlobNumberProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: number | string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  containerClassName?: string;
  min?: number;
  max?: number;
  validationStatus?: 'success' | 'error' | 'loading';
}

export const BlobNumber: React.FC<BlobNumberProps> = ({
  value,
  onChange,
  className = '',
  containerClassName = '',
  min,
  max,
  validationStatus,
  ...props
}) => {
  const { isFocused, isHovered, isActive, bind } = useVerticalMorph();

  // Determine state for visual bar
  let state: MorphState = 'idle';
  if (validationStatus) state = validationStatus;
  else if (isFocused) state = 'focus';
  else if (isActive) state = 'active';
  else if (isHovered) state = 'hover';

  const isError = validationStatus === 'error';
  const isSuccess = validationStatus === 'success';

  return (
    <div className={`relative ${containerClassName}`}>
      <div 
        data-component="blob-number"
        className={`
            relative flex items-center justify-between
            bg-white rounded-2xl transition-all duration-300
            ${isError ? 'bg-red-50/30' : isSuccess ? 'bg-emerald-50/30' : ''}
            ${isFocused ? 'shadow-md translate-y-[-2px]' : 'shadow-sm hover:translate-y-[-1px]'}
            p-2 pr-6 border border-transparent /* Remove border-subtle conflict */
        `}
        style={{
            boxShadow: isFocused ? '0 10px 30px -10px rgba(0,0,0,0.1)' : '0 2px 5px rgba(0,0,0,0.02)'
        }}
        {...bind}
      >
        {/* Boxed Value Area */}
        <div className="relative">
            {/* The Pink Filled Box */}
            <div className={`absolute inset-0 rounded-lg pointer-events-none transition-colors ${isError ? 'bg-red-100' : isSuccess ? 'bg-emerald-100' : 'bg-pink-100'}`}></div>
            
            {/* Use Input primitive for base input functionality, with custom styling for blob number */}
            <Input
                type="number"
                value={value}
                onChange={onChange}
                min={min}
                max={max}
                variant={validationStatus === 'error' ? 'error' : validationStatus === 'success' ? 'success' : 'default'}
                size="sm"
                className={`
                    relative z-10 w-12 h-10 text-center bg-transparent
                    font-black text-sm no-spinner
                    ${isError ? 'text-red-900' : isSuccess ? 'text-emerald-900' : 'text-pink-900'}
                    ${className}
                    focus:shadow-none focus-visible:shadow-none
                    border-0 p-0
                `}
                containerClassName="w-auto"
                {...props}
            />
        </div>

        {/* Decorator */}
        <div className="text-gray-300 text-xl font-black italic select-none opacity-50 pl-4">
            #
        </div>

        {/* Sidebar */}
        <InputSideBar state={state} color="var(--primary)" />
      </div>
      
      {/* Hide Spinners CSS */}
      <style>{`
        .no-spinner::-webkit-inner-spin-button, 
        .no-spinner::-webkit-outer-spin-button { 
            -webkit-appearance: none; 
            margin: 0; 
        }
        .no-spinner {
            -moz-appearance: textfield;
        }
      `}</style>
    </div>
  );
};
