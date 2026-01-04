import React, { useRef, useMemo, createRef } from 'react';
import { Label } from './ui/Typography';
import { Icon } from './ui/Icon';
import { useBlobAnimation } from '../hooks/useBlobAnimation';

export interface ShippingOption {
  id: string;
  label: string;
  price: string;
  time: string;
  icon?: string;
}

interface ShippingSelectorProps {
  options: ShippingOption[];
  selectedId: string;
  onChange: (id: string) => void;
  label?: string;
  className?: string;
}

export const ShippingSelector: React.FC<ShippingSelectorProps> = ({
  options,
  selectedId,
  onChange,
  label,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Create refs for each option to track position
  const optionRefs = useMemo(() => {
    return options.reduce((acc, opt) => {
      acc[opt.id] = createRef<HTMLButtonElement>();
      return acc;
    }, {} as Record<string, React.RefObject<HTMLButtonElement>>);
  }, [options]);

  const activeRef = optionRefs[selectedId];
  // Calculate blob position based on active option
  const blobStyle = useBlobAnimation(containerRef, activeRef);

  // Unique ID for filter
  const uniqueId = React.useId().replace(/:/g, '');
  const filterId = `goo-shipping-${uniqueId}`;

  return (
    <div data-component="shipping-selector" className={`space-y-2 ${className}`}>
      {label && (
        <Label className="block pl-4 mb-2">
            {label}
        </Label>
      )}
      
      {/* Container for the list + blob */}
      <div className="relative isolate" ref={containerRef}>
          
          {/* SVG Filter for Gooey Effect */}
          <svg style={{ position: 'absolute', width: 0, height: 0 }}>
            <defs>
              <filter id={filterId}>
                <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
                <feColorMatrix 
                  in="blur" 
                  mode="matrix" 
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" 
                  result="goo" 
                />
                <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
              </filter>
            </defs>
          </svg>

          {/* Goopy Blob Layer */}
          <div 
            className="absolute inset-0 pointer-events-none z-0"
            style={{ filter: `url(#${filterId})` }}
          >
             {blobStyle.height > 0 && (
                <>
                    {/* Main Blob */}
                    <div 
                        className="absolute rounded-2xl bg-pink-50"
                        style={{
                            top: blobStyle.top,
                            left: blobStyle.left,
                            width: blobStyle.width,
                            height: blobStyle.height,
                            transition: 'top 400ms cubic-bezier(0.23, 1, 0.32, 1), height 400ms cubic-bezier(0.23, 1, 0.32, 1)'
                        }}
                    />
                    
                    {/* Trailing Blob 1 - Vertical Drag */}
                    <div 
                        className="absolute rounded-2xl bg-pink-50"
                        style={{
                            top: blobStyle.top + (blobStyle.height * 0.15),
                            left: blobStyle.left + 8,
                            width: blobStyle.width - 16,
                            height: blobStyle.height * 0.7,
                            transition: 'top 550ms cubic-bezier(0.23, 1, 0.32, 1)'
                        }}
                    />
                    
                    {/* Trailing Blob 2 - Center Core (Lags most) */}
                    <div 
                        className="absolute rounded-full bg-pink-50"
                        style={{
                            top: blobStyle.top + (blobStyle.height / 2) - 10,
                            left: blobStyle.left + (blobStyle.width / 2) - 10,
                            width: 20,
                            height: 20,
                            transition: 'top 700ms cubic-bezier(0.23, 1, 0.32, 1)'
                        }}
                    />
                </>
             )}
          </div>

          {/* Buttons Layer */}
          <div className="relative z-10 flex flex-col gap-2">
              {options.map((opt) => {
                const isSelected = selectedId === opt.id;
                return (
                    <button
                        key={opt.id}
                        ref={optionRefs[opt.id]}
                        onClick={() => onChange(opt.id)}
                       
                        className={`
                            relative w-full p-3 px-4 rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-between group text-left
                            ${isSelected 
                                ? 'scale-[1.02]' 
                                : 'hover:translate-y-[-1px]'}
                        `}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 ${isSelected ? 'bg-[var(--primary)] scale-110' : 'bg-gray-200 group-hover:bg-gray-300'}`}>
                                <Icon name="fa-check" size="xs" className={`text-white transition-transform duration-300 ${isSelected ? 'scale-100' : 'scale-0'}`} aria-hidden="true" />
                            </div>
                            <div>
                                <div className={`text-xs font-bold transition-colors ${isSelected ? 'text-pink-900' : 'text-gray-600'}`}>
                                    {opt.label}
                                </div>
                                <div className={`text-[9px] font-mono mt-0.5 flex items-center gap-2 ${isSelected ? 'text-pink-400' : 'text-gray-400'}`}>
                                    {opt.icon && <Icon name={opt.icon} size="xs" aria-hidden="true" />}
                                    {opt.time}
                                </div>
                            </div>
                        </div>
                        <span className={`text-xs font-black transition-colors ${isSelected ? 'text-[var(--primary)]' : 'text-gray-900'}`}>
                            {opt.price}
                        </span>
                    </button>
                );
              })}
          </div>
      </div>
    </div>
  );
};