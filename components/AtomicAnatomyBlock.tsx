
import React, { useState } from 'react';
import { HeadingS, Label, Mono } from './Typography';
import { RippleButton } from './RippleButton';
import { BlobSegmentedControl } from './BlobSegmentedControl';

export const AtomicAnatomyBlock: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'all' | 'padding' | 'radius' | 'type'>('all');
  const [isPressed, setIsPressed] = useState(false);

  const isVisible = (layer: string) => activeLayer === 'all' || activeLayer === layer;

  // Custom Labels for the Segmented Control
  const controlOptions = [
      { 
          value: 'padding', 
          label: (
              <div className="flex flex-col items-center">
                  <span className="text-[9px] font-bold uppercase tracking-widest opacity-60 mb-0.5">Padding</span>
                  <span className="font-mono text-[10px] font-bold">Auto</span>
              </div>
          )
      },
      { 
          value: 'radius', 
          label: (
              <div className="flex flex-col items-center">
                  <span className="text-[9px] font-bold uppercase tracking-widest opacity-60 mb-0.5">Radius</span>
                  <span className="font-mono text-[10px] font-bold">40px</span>
              </div>
          )
      },
      { 
          value: 'type', 
          label: (
              <div className="flex flex-col items-center">
                  <span className="text-[9px] font-bold uppercase tracking-widest opacity-60 mb-0.5">Type</span>
                  <span className="font-mono text-[10px] font-bold">Inter</span>
              </div>
          )
      },
      {
          value: 'all',
          label: (
              <div className="flex flex-col items-center">
                  <span className="text-[9px] font-bold uppercase tracking-widest opacity-60 mb-0.5">View</span>
                  <span className="font-mono text-[10px] font-bold">All</span>
              </div>
          )
      }
  ];

  return (
    <div className="w-full h-full bg-gray-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden flex flex-col justify-between min-h-[500px] animate-fadeInUp shadow-2xl">
      
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Header */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] flex items-center justify-center shadow-lg shadow-pink-500/20 shrink-0">
              <i className="fas fa-bezier-curve text-white text-lg"></i>
           </div>
           <div>
              <HeadingS className="text-white mb-0.5 tracking-widest text-sm md:text-base uppercase">Atomic Anatomy</HeadingS>
              <Label className="text-gray-500 normal-case tracking-normal">System Font Stack • Inter</Label>
           </div>
        </div>
        <Mono className="bg-gray-800 text-gray-400 border-gray-700 hidden sm:block px-3 py-1 text-[10px]">fig. 01</Mono>
      </div>

      {/* Diagram Area */}
      <div className="flex-1 flex items-center justify-center relative z-10 my-8">
          
          <div 
            className="relative group cursor-crosshair transition-transform duration-200 ease-out"
            style={{ transform: isPressed ? 'scale(0.95)' : 'scale(1)' }}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseLeave={() => setIsPressed(false)}
          >
              {/* The Subject: Sticker Button */}
              <RippleButton 
                className="relative z-10 bg-white text-gray-900 px-12 py-6 rounded-[2.5rem] font-black text-4xl shadow-[0_2px_20px_rgba(0,0,0,0.5)] select-none hover:shadow-[0_15px_40px_-10px_rgba(255,255,255,0.3)] transition-shadow duration-300"
                noBlobClass
                rippleColor="rgba(0,0,0,0.1)"
              >
                  Sticker
              </RippleButton>

              {/* Anatomy Annotations (SVG Overlay) */}
              <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] pointer-events-none overflow-visible z-20">
                  
                  {/* Padding Box (Dashed) */}
                  <g className={`transition-all duration-500 ${isVisible('padding') ? 'opacity-100' : 'opacity-5 blur-[1px]'}`}>
                    <rect 
                        x="50%" y="50%" 
                        width="230" height="100" 
                        rx="40" 
                        transform="translate(-115, -50)"
                        fill="none" 
                        stroke="white" 
                        strokeWidth="1.5" 
                        strokeDasharray="4 4" 
                        className="opacity-30"
                    />
                    <line x1="0" y1="-50" x2="0" y2="-70" stroke="white" strokeWidth="1" className="opacity-30" />
                    <text x="5" y="-60" fill="white" fontSize="10" fontFamily="monospace" className="opacity-50">padding-6</text>
                  </g>
                  
                  {/* Radius Arc Indicator */}
                  <g className={`transition-all duration-500 ${isVisible('radius') ? 'opacity-100' : 'opacity-5 blur-[1px]'}`}>
                    <path 
                        d="M 175 -50 Q 215 -50 215 -10" 
                        transform="translate(0, 0)"
                        fill="none" 
                        stroke="var(--cyan)" 
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]" 
                    />
                    <text x="225" y="-20" fill="var(--cyan)" fontSize="12" fontFamily="monospace" fontWeight="bold" className="drop-shadow-md">R.xl</text>
                  </g>

                  {/* Typography Baseline */}
                  <g className={`transition-all duration-500 ${isVisible('type') ? 'opacity-100' : 'opacity-5 blur-[1px]'}`}>
                     <line x1="-80" y1="5" x2="80" y2="5" stroke="var(--primary)" strokeWidth="1" strokeDasharray="2 2" className="opacity-60" />
                     <text x="-115" y="8" fill="var(--primary)" fontSize="10" fontFamily="monospace" className="opacity-80">Baseline</text>
                  </g>

              </svg>
          </div>
      </div>

      {/* Footer Metrics - Using Goopy Control */}
      <div className="relative z-10">
          <BlobSegmentedControl 
              variant="dark"
              options={controlOptions}
              value={activeLayer}
              onChange={(val) => setActiveLayer(val)}
              blobColor="bg-gray-700"
              hideSideBar
          />
      </div>
    </div>
  );
};
