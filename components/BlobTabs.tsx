import React, { useRef, useMemo, createRef, memo, useCallback } from 'react';
import { useBlobAnimation } from '../hooks/useBlobAnimation';

export interface BlobTabOption {
  id: string;
  label: string;
  ariaLabel?: string;
}

interface BlobTabsProps {
  options: BlobTabOption[];
  value: string;
  onChange: (value: any) => void;
  className?: string;
  blobColor?: string; // e.g. "bg-pink-500"
  ariaLabel?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const BlobTabs: React.FC<BlobTabsProps> = memo(({
  options,
  value,
  onChange,
  className = '',
  blobColor = 'bg-[var(--primary)]',
  ariaLabel,
  orientation = 'horizontal'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Create refs for each option to calculate blob position
  const optionRefs = useMemo(() => {
    return options.reduce((acc, opt) => {
      acc[opt.id] = createRef<HTMLButtonElement>();
      return acc;
    }, {} as Record<string, React.RefObject<HTMLButtonElement>>);
  }, [options]);

  const activeRef = optionRefs[value] || null;
  const blobStyle = useBlobAnimation(containerRef, activeRef);

  // Unique ID for the filter to allow multiple instances on page
  const uniqueId = React.useId().replace(/:/g, '');
  const filterId = `goo-tabs-${uniqueId}`;

  // Memoized change handler
  const handleTabChange = useCallback((id: string) => {
    onChange(id);
    // Focus the newly selected tab for better keyboard navigation
    optionRefs[id]?.current?.focus();
  }, [onChange, optionRefs]);

  // Enhanced Keyboard Navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
      const currentIndex = options.findIndex(o => o.id === value);
      if (currentIndex === -1) return;

      let nextIndex = currentIndex;
      const isHorizontal = orientation === 'horizontal';
      
      if (isHorizontal) {
          if (e.key === 'ArrowRight') {
              nextIndex = (currentIndex + 1) % options.length;
              e.preventDefault();
          } else if (e.key === 'ArrowLeft') {
              nextIndex = (currentIndex - 1 + options.length) % options.length;
              e.preventDefault();
          } else if (e.key === 'Home') {
              nextIndex = 0;
              e.preventDefault();
          } else if (e.key === 'End') {
              nextIndex = options.length - 1;
              e.preventDefault();
          }
      } else {
          if (e.key === 'ArrowDown') {
              nextIndex = (currentIndex + 1) % options.length;
              e.preventDefault();
          } else if (e.key === 'ArrowUp') {
              nextIndex = (currentIndex - 1 + options.length) % options.length;
              e.preventDefault();
          } else if (e.key === 'Home') {
              nextIndex = 0;
              e.preventDefault();
          } else if (e.key === 'End') {
              nextIndex = options.length - 1;
              e.preventDefault();
          }
      }

      if (nextIndex !== currentIndex) {
          const nextId = options[nextIndex].id;
          handleTabChange(nextId);
      }
  }, [options, value, orientation, handleTabChange]);

  return (
    <div data-component="blob-tabs" className={`relative isolate ${className}`}>
        {/* SVG Filter Definition - Tuned for high contrast goo */}
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
            <defs>
            <filter id={filterId}>
                <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12" result="goo" />
                <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
            </filter>
            </defs>
        </svg>

        <div 
            ref={containerRef}
            className={`relative flex items-center h-full p-1 z-0 gap-0 outline-none ${orientation === 'vertical' ? 'flex-col' : ''}`}
            role="tablist"
            aria-label={ariaLabel || 'Tabs'}
            aria-orientation={orientation}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            style={{ transform: 'translate3d(0,0,0)' }} // Fix Safari clipping/rendering
        >
             {/* 
               LAYER 1: THE GOO (Filtered)
               This layer contains only the blobs. It gets the SVG filter.
               We put it behind the text.
             */}
            <div 
                className="absolute inset-0 pointer-events-none rounded-full overflow-hidden"
                style={{ filter: `url(#${filterId})` }}
                aria-hidden="true"
            >
                {blobStyle.width > 0 && (
                    <div className="w-full h-full relative">
                        {/* Main Blob - The Leader */}
                        <div 
                            className={`absolute top-1 bottom-1 rounded-full ${blobColor}`}
                            style={{ 
                                width: `${blobStyle.width}px`, 
                                left: `${blobStyle.left}px`, 
                                transition: 'left 400ms cubic-bezier(0.2, 0.8, 0.2, 1), width 400ms cubic-bezier(0.2, 0.8, 0.2, 1)' 
                            }} 
                        />
                         {/* Trail 1 - Bridge (Stretches the longest) */}
                        <div 
                            className={`absolute top-1 bottom-1 rounded-full ${blobColor}`}
                            style={{ 
                                width: `${blobStyle.width * 0.8}px`, 
                                left: `${blobStyle.left + (blobStyle.width * 0.1)}px`, 
                                transition: 'left 500ms cubic-bezier(0.4, 0, 0.2, 1), width 500ms ease' 
                            }} 
                        />
                        {/* Trail 2 - Tail (Lags behind) */}
                        <div 
                            className={`absolute top-1 bottom-1 rounded-full ${blobColor}`}
                            style={{ 
                                width: `${blobStyle.width * 0.6}px`, 
                                left: `${blobStyle.left + (blobStyle.width * 0.2)}px`, 
                                transition: 'left 650ms cubic-bezier(0.4, 0, 0.2, 1), width 650ms ease' 
                            }} 
                        />
                         {/* Trail 3 - Anchor (Last to leave) */}
                         <div 
                            className={`absolute top-1 bottom-1 rounded-full ${blobColor}`}
                            style={{ 
                                width: `${blobStyle.width * 0.4}px`, 
                                left: `${blobStyle.left + (blobStyle.width * 0.3)}px`, 
                                transition: 'left 800ms cubic-bezier(0.4, 0, 0.2, 1), width 800ms ease' 
                            }} 
                        />
                    </div>
                )}
            </div>

            {/* 
              LAYER 2: THE TEXT (Unfiltered)
              This layer sits exactly on top but is not affected by the goo filter.
            */}
            {options.map((opt) => (
                <button
                    key={opt.id}
                    ref={optionRefs[opt.id]}
                    onClick={() => handleTabChange(opt.id)}
                    tabIndex={value === opt.id ? 0 : -1} // Only active tab is focusable
                    className={`
                        relative z-10 px-4 md:px-6 h-full rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-colors duration-500 outline-none flex-1 md:flex-none whitespace-nowrap cursor-pointer
                        focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2
                        ${value === opt.id ? 'text-white' : 'text-gray-400 hover:text-gray-600'}
                    `}
                    role="tab"
                    aria-selected={value === opt.id}
                    aria-controls={`tabpanel-${opt.id}`}
                    aria-label={opt.ariaLabel || opt.label}
                    id={`tab-${opt.id}`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    </div>
  );
});

BlobTabs.displayName = 'BlobTabs';