import React, { useRef, useMemo, createRef } from 'react';
import { useVerticalMorph } from '../hooks/useVerticalMorph';
import { InputSideBar } from './InputSideBar';
import { RippleButton } from './RippleButton';
import { useBlobAnimation } from '../hooks/useBlobAnimation';
import { Label } from './Typography';

interface Option {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

interface BlobSegmentedControlProps {
  label?: string;
  options: Option[];
  value: string;
  onChange: (value: any) => void;
  className?: string;
  hideSideBar?: boolean;
  variant?: 'light' | 'dark' | 'glass';
  blobColor?: string;
  size?: 'sm' | 'md';
}

export const BlobSegmentedControl: React.FC<BlobSegmentedControlProps> = ({
  label,
  options,
  value,
  onChange,
  className = '',
  hideSideBar = false,
  variant = 'light',
  blobColor,
  size = 'md'
}) => {
  const { isHovered, bind } = useVerticalMorph();
  const containerRef = useRef<HTMLDivElement>(null);

  // Create refs for each option to track position
  const optionRefs = useMemo(() => {
    return options.reduce((acc, opt) => {
      acc[opt.value] = createRef<HTMLButtonElement>();
      return acc;
    }, {} as Record<string, React.RefObject<HTMLButtonElement>>);
  }, [options]);

  const activeRef = optionRefs[value];
  // Calculate blob position based on active option
  const blobStyle = useBlobAnimation(containerRef, activeRef);

  // Unique ID for filter
  const uniqueId = React.useId().replace(/:/g, '');
  const filterId = `goo-segmented-${uniqueId}`;

  // Style Configurations
  const styles = {
      light: {
          container: 'bg-white border-gray-100',
          textActive: 'text-white',
          textInactive: 'text-gray-400 hover:text-gray-600',
          blob: blobColor || 'bg-[var(--primary)]'
      },
      dark: {
          container: 'bg-gray-800/50 border-gray-700 backdrop-blur-md',
          textActive: 'text-white',
          textInactive: 'text-gray-400 hover:text-gray-200',
          blob: blobColor || 'bg-gray-600'
      },
      glass: {
          container: 'bg-white/30 backdrop-blur-md border-white/40',
          textActive: 'text-gray-900',
          textInactive: 'text-gray-500 hover:text-gray-800',
          blob: blobColor || 'bg-white'
      }
  };

  const s = styles[variant];

  // Size Styles - Increased padding to prevent blur clipping
  const sizeClasses = size === 'sm' 
    ? 'py-2 px-3 text-[9px]' 
    : 'py-3 px-5 text-[10px]'; 

  const containerPadding = size === 'sm' ? 'p-1' : 'p-1.5';

  // Radius for container
  const borderRadius = '1.2rem';

  return (
    <div data-component="blob-segmented-control" className={`relative ${className}`}>
      {label && (
        <Label className="block mb-2 pl-4 text-gray-400">
          {label}
        </Label>
      )}
      
      {/* SVG Filter for Gooey Effect - Tuned stdDeviation */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix 
              in="blur" 
              mode="matrix" 
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12" 
              result="goo" 
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
        </defs>
      </svg>
      
      <div 
        ref={containerRef}
        className={`relative ${containerPadding} shadow-sm w-full flex border ${s.container}`}
        style={{ 
            borderRadius,
            overflow: 'hidden', 
            isolation: 'isolate',
            transform: 'translate3d(0,0,0)' // Fix Safari clipping
        }}
        {...bind}
      >
        {/* Goo Blob Background Layer */}
        <div 
          className="absolute inset-0 pointer-events-none z-0"
          style={{ 
              filter: `url(#${filterId})`,
          }}
        >
          {blobStyle.width > 0 && (
            <div className="w-full h-full relative">
                {/* Main Indicator Blob */}
                <div 
                    className={`absolute top-1 bottom-1 rounded-xl ${s.blob}`}
                    style={{
                        width: `${blobStyle.width}px`,
                        left: `${blobStyle.left}px`,
                        // Faster snap for responsiveness
                        transition: 'left 350ms cubic-bezier(0.2, 0.8, 0.2, 1), width 350ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                        willChange: 'left, width'
                    }}
                />
                
                {/* Trail 1 (Bridge) */}
                <div 
                    className={`absolute top-1 bottom-1 rounded-xl ${s.blob}`}
                    style={{
                        width: `${blobStyle.width * 0.9}px`,
                        left: `${blobStyle.left + (blobStyle.width * 0.05)}px`,
                        transition: 'left 500ms cubic-bezier(0.4, 0, 0.2, 1), width 500ms ease',
                        willChange: 'left, width'
                    }}
                />
                
                {/* Trail 2 (Body) */}
                <div 
                    className={`absolute top-1 bottom-1 rounded-xl ${s.blob}`}
                    style={{
                        width: `${blobStyle.width * 0.75}px`, 
                        left: `${blobStyle.left + (blobStyle.width * 0.125)}px`,
                        transition: 'left 650ms cubic-bezier(0.4, 0, 0.2, 1), width 650ms ease',
                        willChange: 'left, width'
                    }}
                />
                
                {/* Trail 3 (Tail) */}
                <div 
                    className={`absolute top-1 bottom-1 rounded-xl ${s.blob}`}
                    style={{
                        width: `${blobStyle.width * 0.5}px`, 
                        left: `${blobStyle.left + (blobStyle.width * 0.25)}px`,
                        transition: 'left 800ms cubic-bezier(0.4, 0, 0.2, 1), width 800ms ease',
                        willChange: 'left, width'
                    }}
                />
            </div>
          )}
        </div>

        {/* Buttons Layer */}
        {options.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <RippleButton
              key={opt.value}
              ref={optionRefs[opt.value]}
              onClick={() => !opt.disabled && onChange(opt.value)}
              noBlobClass
              disabled={opt.disabled}
              className={`flex-1 ${sizeClasses} rounded-xl transition-colors duration-500 z-10 flex items-center justify-center text-center outline-none
                ${isSelected 
                  ? s.textActive 
                  : s.textInactive}
                ${opt.disabled ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {opt.label}
            </RippleButton>
          );
        })}
        
        {/* Morph Bar */}
        {!hideSideBar && <InputSideBar state={isHovered ? 'hover' : 'idle'} color={variant === 'dark' ? 'rgba(255,255,255,0.2)' : undefined} />}
      </div>
    </div>
  );
};