import React, { useRef, useMemo, createRef } from 'react';
import { useVerticalMorph } from '../hooks/useVerticalMorph';
import { InputSideBar } from './InputSideBar';
import { useBlobAnimation } from '../hooks/useBlobAnimation';
import { Label } from './ui/Typography';
import { Toggle } from './ui/Toggle';

interface Option {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

interface ToggleGroupProps {
  label?: string;
  options: Option[];
  value: string;
  onChange: (value: any) => void;
  className?: string;
  hideSideBar?: boolean;
  variant?: 'light' | 'dark' | 'glass' | 'outline' | 'minimal' | 'branded';
  blobColor?: string;
  size?: 'xs' | 'sm' | 'md';
  blobStyle?: 'trail' | 'vertical' | 'simple' | 'advanced';
  enableBlob?: boolean;
  width?: 'fill' | 'hug';
}

export const ToggleGroup: React.FC<ToggleGroupProps> = ({
  label,
  options,
  value,
  onChange,
  className = '',
  hideSideBar = true,
  variant = 'light',
  blobColor,
  size = 'sm',
  blobStyle = 'trail',
  enableBlob = true,
  width = 'hug'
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
  // Calculate blob position based on active option (only when blob is enabled)
  const blobPosition = useBlobAnimation(containerRef, enableBlob ? activeRef : null);

  // Unique ID for filter
  const uniqueId = React.useId().replace(/:/g, '');
  const filterId = `goo-toggle-${uniqueId}`;

  // Style Configurations
  const styles = {
      light: {
          container: '',
          textActive: 'text-white font-black',
          textInactive: 'text-gray-500 font-medium',
          blob: blobColor || 'bg-[var(--primary)]'
      },
      dark: {
          container: 'bg-gray-200 border-gray-300',
          textActive: 'text-white font-black',
          textInactive: 'text-gray-600 hover:text-gray-700 font-medium',
          blob: blobColor || 'bg-gray-700'
      },
      glass: {
          container: 'bg-white/40 backdrop-blur-md border-white/50',
          textActive: 'text-gray-900 font-black',
          textInactive: 'text-gray-600 hover:text-gray-800 font-medium',
          blob: blobColor || 'bg-white/90'
      },
      outline: {
          container: 'bg-transparent border-2 border-[var(--primary)]',
          textActive: 'text-white font-black',
          textInactive: 'text-gray-500 hover:text-gray-700 font-medium',
          blob: blobColor || 'bg-[var(--primary)]'
      },
      minimal: {
          container: 'bg-gray-50 border-gray-200',
          textActive: 'text-gray-900 font-black',
          textInactive: 'text-gray-500 hover:text-gray-600 font-medium',
          blob: blobColor || 'bg-gray-300'
      },
      branded: {
          container: 'bg-[var(--primary)]/10 border-[var(--primary)]/30',
          textActive: 'text-white font-black',
          textInactive: 'text-gray-600 hover:text-gray-800 font-medium',
          blob: blobColor || 'bg-[var(--primary)]'
      }
  };

  const s = styles[variant];

  // Size Styles - Text size only (padding handled by Toggle component)
  const sizeClasses = size === 'xs'
    ? 'text-[9px] leading-normal'
    : size === 'sm' 
    ? 'text-[10px] leading-normal' 
    : 'text-[10px] leading-normal'; 

  const containerPadding = size === 'xs' ? 'p-0.5' : size === 'sm' ? 'p-1' : 'p-1.5';

  // Radius for container
  const borderRadius = '1.2rem';

  return (
    <>
      {label && (
        <Label className="block mb-2 pl-4 text-gray-400">
          {label}
        </Label>
      )}
      
      {/* SVG Filter for Gooey Effect - Tuned stdDeviation */}
      {enableBlob && (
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
      )}
      
      <div 
        data-component="toggle-group"
        ref={containerRef}
        className={`relative ${containerPadding} ${width === 'fill' ? 'flex w-full' : 'inline-flex'} gap-2 ${variant === 'light' ? 'bg-white shadow-sm' : s.container} ${className}`}
        style={{ 
            borderRadius,
            overflow: enableBlob ? 'hidden' : 'visible', 
            isolation: 'isolate',
            transform: 'translate3d(0,0,0)' // Fix Safari clipping
        }}
        onMouseEnter={bind.onMouseEnter}
        onMouseLeave={bind.onMouseLeave}
      >
        {/* Goo Blob Background Layer */}
        {enableBlob && (
          <div 
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{ 
                filter: `url(#${filterId})`,
            }}
          >
            {blobPosition.width > 0 && (
            <div className="w-full h-full relative">
              {blobStyle === 'simple' ? (
                /* Simple: Single blob, no trails */
                <div 
                  className={`absolute rounded-xl ${s.blob} shadow-md`}
                  style={{
                    top: `${blobPosition.top}px`,
                    left: `${blobPosition.left}px`,
                    width: `${blobPosition.width}px`,
                    height: `${blobPosition.height}px`,
                    transition: 'top 350ms cubic-bezier(0.2, 0.8, 0.2, 1), left 350ms cubic-bezier(0.2, 0.8, 0.2, 1), width 350ms cubic-bezier(0.2, 0.8, 0.2, 1), height 350ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                    willChange: 'top, left, width, height'
                  }}
                />
              ) : blobStyle === 'advanced' ? (
                /* Advanced: ShippingSelector-style blob with vertical drag effects */
                <>
                  {/* Main Blob */}
                  <div 
                    className={`absolute rounded-2xl ${s.blob} shadow-md`}
                    style={{
                      top: `${blobPosition.top}px`,
                      left: `${blobPosition.left}px`,
                      width: `${blobPosition.width}px`,
                      height: `${blobPosition.height}px`,
                      transition: 'top 400ms cubic-bezier(0.23, 1, 0.32, 1), left 400ms cubic-bezier(0.23, 1, 0.32, 1), width 400ms cubic-bezier(0.23, 1, 0.32, 1), height 400ms cubic-bezier(0.23, 1, 0.32, 1)'
                    }}
                  />
                  
                  {/* Trailing Blob 1 - Vertical Drag */}
                  <div 
                    className={`absolute rounded-2xl ${s.blob}`}
                    style={{
                      top: `${blobPosition.top + (blobPosition.height * 0.15)}px`,
                      left: `${blobPosition.left + 8}px`,
                      width: `${blobPosition.width - 16}px`,
                      height: `${blobPosition.height * 0.7}px`,
                      transition: 'top 550ms cubic-bezier(0.23, 1, 0.32, 1), left 550ms cubic-bezier(0.23, 1, 0.32, 1), width 550ms cubic-bezier(0.23, 1, 0.32, 1), height 550ms cubic-bezier(0.23, 1, 0.32, 1)'
                    }}
                  />
                  
                  {/* Trailing Blob 2 - Center Core (Lags most) */}
                  <div 
                    className={`absolute rounded-full ${s.blob}`}
                    style={{
                      top: `${blobPosition.top + (blobPosition.height / 2) - 10}px`,
                      left: `${blobPosition.left + (blobPosition.width / 2) - 10}px`,
                      width: '20px',
                      height: '20px',
                      transition: 'top 700ms cubic-bezier(0.23, 1, 0.32, 1), left 700ms cubic-bezier(0.23, 1, 0.32, 1)'
                    }}
                  />
                </>
              ) : blobStyle === 'vertical' ? (
                /* Vertical: Original motion blob with vertical drag effects - centered */
                <>
                  {/* Main Blob */}
                  <div 
                    className={`absolute rounded-2xl ${s.blob} shadow-md`}
                    style={{
                      top: `${blobPosition.top}px`,
                      left: `${blobPosition.left}px`,
                      width: `${blobPosition.width}px`,
                      height: `${blobPosition.height}px`,
                      transition: 'top 400ms cubic-bezier(0.23, 1, 0.32, 1), left 400ms cubic-bezier(0.23, 1, 0.32, 1), width 400ms cubic-bezier(0.23, 1, 0.32, 1), height 400ms cubic-bezier(0.23, 1, 0.32, 1)'
                    }}
                  />
                  
                  {/* Trailing Blob 1 - Vertical Drag (centered horizontally) */}
                  <div 
                    className={`absolute rounded-2xl ${s.blob}`}
                    style={{
                      top: `${blobPosition.top + (blobPosition.height * 0.15)}px`,
                      left: `${blobPosition.left}px`,
                      width: `${blobPosition.width}px`,
                      height: `${blobPosition.height * 0.7}px`,
                      transition: 'top 550ms cubic-bezier(0.23, 1, 0.32, 1), left 550ms cubic-bezier(0.23, 1, 0.32, 1), width 550ms cubic-bezier(0.23, 1, 0.32, 1), height 550ms cubic-bezier(0.23, 1, 0.32, 1)'
                    }}
                  />
                  
                  {/* Trailing Blob 2 - Center Core (perfectly centered, lags most) */}
                  <div 
                    className={`absolute rounded-full ${s.blob}`}
                    style={{
                      top: `${blobPosition.top + (blobPosition.height / 2) - 10}px`,
                      left: `${blobPosition.left + (blobPosition.width / 2) - 10}px`,
                      width: '20px',
                      height: '20px',
                      transition: 'top 700ms cubic-bezier(0.23, 1, 0.32, 1), left 700ms cubic-bezier(0.23, 1, 0.32, 1)'
                    }}
                  />
                </>
              ) : (
                /* Trail: Default multi-trail horizontal animation */
                <>
                  {/* Main Indicator Blob */}
                  <div 
                    className={`absolute rounded-xl ${s.blob} shadow-md`}
                    style={{
                      top: `${blobPosition.top}px`,
                      left: `${blobPosition.left}px`,
                      width: `${blobPosition.width}px`,
                      height: `${blobPosition.height}px`,
                      transition: 'top 350ms cubic-bezier(0.2, 0.8, 0.2, 1), left 350ms cubic-bezier(0.2, 0.8, 0.2, 1), width 350ms cubic-bezier(0.2, 0.8, 0.2, 1), height 350ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                      willChange: 'top, left, width, height'
                    }}
                  />
                  
                  {/* Trail 1 (Bridge) */}
                  <div 
                    className={`absolute rounded-xl ${s.blob}`}
                    style={{
                      top: `${blobPosition.top}px`,
                      left: `${blobPosition.left + (blobPosition.width * 0.05)}px`,
                      width: `${blobPosition.width * 0.9}px`,
                      height: `${blobPosition.height}px`,
                      transition: 'top 500ms cubic-bezier(0.4, 0, 0.2, 1), left 500ms cubic-bezier(0.4, 0, 0.2, 1), width 500ms ease, height 500ms ease',
                      willChange: 'top, left, width, height'
                    }}
                  />
                  
                  {/* Trail 2 (Body) */}
                  <div 
                    className={`absolute rounded-xl ${s.blob}`}
                    style={{
                      top: `${blobPosition.top}px`,
                      left: `${blobPosition.left + (blobPosition.width * 0.125)}px`,
                      width: `${blobPosition.width * 0.75}px`, 
                      height: `${blobPosition.height}px`,
                      transition: 'top 650ms cubic-bezier(0.4, 0, 0.2, 1), left 650ms cubic-bezier(0.4, 0, 0.2, 1), width 650ms ease, height 650ms ease',
                      willChange: 'top, left, width, height'
                    }}
                  />
                  
                  {/* Trail 3 (Tail) */}
                  <div 
                    className={`absolute rounded-xl ${s.blob}`}
                    style={{
                      top: `${blobPosition.top}px`,
                      left: `${blobPosition.left + (blobPosition.width * 0.25)}px`,
                      width: `${blobPosition.width * 0.5}px`, 
                      height: `${blobPosition.height}px`,
                      transition: 'top 800ms cubic-bezier(0.4, 0, 0.2, 1), left 800ms cubic-bezier(0.4, 0, 0.2, 1), width 800ms ease, height 800ms ease',
                      willChange: 'top, left, width, height'
                    }}
                  />
                </>
              )}
            </div>
            )}
          </div>
        )}

        {/* Buttons Layer - Uses Toggle primitive for base functionality */}
        {options.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <Toggle
              key={opt.value}
              ref={optionRefs[opt.value]}
              isActive={isSelected}
              activeVariant="primary"
              size={size === 'xs' ? 'sm' : size === 'sm' ? 'sm' : 'md'}
              onClick={() => !opt.disabled && onChange(opt.value)}
              disabled={opt.disabled}
              className={`
                ${sizeClasses} z-[2] relative whitespace-nowrap
                ${width === 'fill' ? 'flex-1' : ''}
                ${isSelected 
                  ? enableBlob
                    ? ''
                    : variant === 'dark'
                      ? '!bg-gray-700 !text-white shadow-inset-2'
                      : variant === 'light'
                        ? '!bg-[var(--primary)] !text-white shadow-l2'
                        : `!${s.blob} !text-white`
                  : '!bg-transparent !text-gray-500'}
                ${opt.disabled ? 'opacity-40 cursor-not-allowed' : ''}
              `}
            >
              {opt.label}
            </Toggle>
          );
        })}
        
        {/* Morph Bar */}
        {!hideSideBar && <InputSideBar state={isHovered ? 'hover' : 'idle'} color={variant === 'dark' ? 'rgba(255,255,255,0.2)' : undefined} />}
      </div>
    </>
  );
};

