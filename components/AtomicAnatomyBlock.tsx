
import React, { useState } from 'react';
import { HeadingS, Label, Mono, Caption } from './ui/Typography';
import { Icon } from './ui/Icon';
import { ToggleGroup } from './ToggleGroup';

export const AtomicAnatomyBlock: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'all' | 'padding' | 'radius' | 'type'>('all');
  const [isPressed, setIsPressed] = useState(false);

  const isVisible = (layer: string) => activeLayer === 'all' || activeLayer === layer;


  return (
    <div className="w-full h-full bg-gray-900 rounded-[var(--radius-xl)] p-8 md:p-12 text-white relative overflow-hidden flex flex-col justify-between min-h-[500px] animate-fadeInUp shadow-2xl">
      
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Header */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="flex items-center gap-4">
           <div className="w-12 h-12 rounded-2xl bg-[var(--primary)] flex items-center justify-center shadow-lg shadow-pink-500/20 shrink-0">
              <Icon name="fa-bezier-curve" size="lg" className="text-white" aria-hidden="true" />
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
              {/* The Subject: Sticker Button - Display element, not interactive */}
              <button 
                type="button"
                className="relative z-10 bg-white text-gray-900 px-12 py-6 rounded-[var(--radius-xl)] font-black text-4xl shadow-[0_2px_20px_rgba(0,0,0,0.5)] select-none hover:shadow-[0_15px_40px_-10px_rgba(255,255,255,0.3)] transition-shadow duration-300 cursor-pointer border-0 outline-none"
                aria-label="Sticker button example"
                id="sticker-button"
              >
                  Sticker
              </button>

              {/* Anatomy Annotations (SVG Overlay) - Centered to match button */}
              <svg 
                className="absolute pointer-events-none overflow-visible z-20" 
                style={{
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '400px',
                  height: '200px'
                }}
                viewBox="0 0 400 200"
              >
                  
                  {/* Padding Box (Dashed) - 24px padding around button (px-12/2 = 24px, py-6/2 = 24px) */}
                  <g className={`transition-all duration-500 ${isVisible('padding') ? 'opacity-100' : 'opacity-5 blur-[1px]'}`}>
                    <rect 
                        x="24" y="24" 
                        width="352" height="152" 
                        rx="40" 
                        fill="none" 
                        stroke="white" 
                        strokeWidth="1.5" 
                        strokeDasharray="4 4" 
                        className="opacity-30"
                    />
                    <line x1="200" y1="24" x2="200" y2="8" stroke="white" strokeWidth="1" className="opacity-30" />
                    <text x="200" y="4" fill="white" fontSize="10" fontFamily="monospace" className="opacity-50" textAnchor="middle">padding-6</text>
                  </g>
                  
                  {/* Radius Arc Indicator - Top right corner, 40px radius */}
                  <g className={`transition-all duration-500 ${isVisible('radius') ? 'opacity-100' : 'opacity-5 blur-[1px]'}`}>
                    <path 
                        d="M 336 24 Q 376 24 376 64" 
                        fill="none" 
                        stroke="var(--cyan)" 
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]" 
                    />
                    <text x="390" y="50" fill="var(--cyan)" fontSize="12" fontFamily="monospace" fontWeight="bold" className="drop-shadow-md">R.xl</text>
                  </g>

                  {/* Typography Baseline - Centered vertically in button (100px from top of 200px viewBox) */}
                  <g className={`transition-all duration-500 ${isVisible('type') ? 'opacity-100' : 'opacity-5 blur-[1px]'}`}>
                     <line x1="80" y1="100" x2="320" y2="100" stroke="var(--primary)" strokeWidth="1" strokeDasharray="2 2" className="opacity-60" />
                     <text x="60" y="103" fill="var(--primary)" fontSize="10" fontFamily="monospace" className="opacity-80">Baseline</text>
                  </g>

              </svg>
          </div>
      </div>

      {/* Footer Metrics - Segmented Control */}
      <div className="relative z-10 mt-8">
          <ToggleGroup
              variant="dark"
              size="sm"
              enableBlob={false}
              width="fill"
              options={[
                  {
                      value: 'padding',
                      label: (
                          <div className="flex flex-col items-center gap-1">
                              <Caption className="font-bold uppercase tracking-widest">Padding</Caption>
                              <Mono className="text-[10px] font-bold bg-purple-200 px-2 py-0.5 rounded-lg">Auto</Mono>
                          </div>
                      ),
                  },
                  {
                      value: 'radius',
                      label: (
                          <div className="flex flex-col items-center gap-1">
                              <Caption className="font-bold uppercase tracking-widest">Radius</Caption>
                              <Mono className="text-[10px] font-bold bg-purple-200 px-2 py-0.5 rounded-lg">40px</Mono>
                          </div>
                      ),
                  },
                  {
                      value: 'type',
                      label: (
                          <div className="flex flex-col items-center gap-1">
                              <Caption className="font-bold uppercase tracking-widest">Type</Caption>
                              <Mono className="text-[10px] font-bold bg-purple-200 px-2 py-0.5 rounded-lg">Inter</Mono>
                          </div>
                      ),
                  },
                  {
                      value: 'all',
                      label: (
                          <div className="flex flex-col items-center gap-1">
                              <Caption className="font-bold uppercase tracking-widest">View</Caption>
                              <Mono className="text-[10px] font-bold bg-purple-200 px-2 py-0.5 rounded-lg">All</Mono>
                          </div>
                      ),
                  },
              ]}
              value={activeLayer}
              onChange={(val) => setActiveLayer(val as 'all' | 'padding' | 'radius' | 'type')}
          />
      </div>
    </div>
  );
};
