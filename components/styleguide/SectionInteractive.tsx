
import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { RippleButton } from '../RippleButton';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { TextureOverlay } from '../TextureOverlay';
import { ToggleButton } from '../ToggleButton';
import { IconButton } from '../IconButton';

// Morph Button Demo Component
const MorphButtonDemo = () => {
    const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle');

    const handleClick = () => {
        if(state === 'idle') {
            setState('loading');
            setTimeout(() => {
                setState('success');
                setTimeout(() => setState('idle'), 2000);
            }, 2000);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <button 
                onClick={handleClick}
                className={`
                    relative h-14 rounded-2xl font-black uppercase tracking-widest text-xs transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xl overflow-hidden
                    ${state === 'idle' ? 'w-48 bg-gray-900 text-white hover:bg-black hover:scale-105' : ''}
                    ${state === 'loading' ? 'w-14 bg-gray-50 text-gray-400 cursor-wait' : ''}
                    ${state === 'success' ? 'w-14 bg-emerald-500 text-white shadow-emerald-200 scale-110' : ''}
                `}
            >
                <span className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${state === 'idle' ? 'opacity-100' : 'opacity-0'}`}>
                    Add to Cart
                </span>

                <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${state === 'loading' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
                    <i className="fas fa-circle-notch fa-spin text-xl"></i>
                </span>

                <span className={`absolute inset-0 flex items-center justify-center transition-all duration-500 delay-100 ${state === 'success' ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 -rotate-180'}`}>
                    <i className="fas fa-check text-xl"></i>
                </span>
            </button>
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">
                State: <span className={state === 'success' ? 'text-emerald-500' : state === 'loading' ? 'text-amber-500' : 'text-gray-900'}>{state}</span>
            </span>
        </div>
    );
}

// Loading Button Demo
const LoadingButtonDemo = () => {
    const [loading, setLoading] = useState(false);
    return (
        <RippleButton 
            onClick={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 2000);
            }}
            disabled={loading}
            className={`
                px-8 py-4 rounded-xl font-bold tracking-wide transition-all min-w-[160px] flex items-center justify-center gap-3 text-sm
                ${loading 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none scale-95' 
                    : 'bg-white border border-gray-200 text-gray-900 shadow-sm hover:shadow-md hover:border-gray-300'}
            `}
        >
            {loading ? (
                <>
                    <i className="fas fa-circle-notch fa-spin text-gray-400"></i>
                    <span>Processing...</span>
                </>
            ) : (
                <>
                    <i className="fas fa-bolt text-yellow-400"></i>
                    <span>Simulate Load</span>
                </>
            )}
        </RippleButton>
    )
}

export const SectionInteractive: React.FC = () => {
  const [physicsDebug, setPhysicsDebug] = useState(false);

  return (
  <section>
    <StyleGuideHeader number="09" title="Interactive States" />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-16">
        
        {/* LEFT COLUMN: PHYSICS */}
        <div className="space-y-12">
            <div>
                <SubsectionHeader title="Button Physics Lab" icon="fa-atom" />
                
                <div className="bg-gray-100 rounded-[2.5rem] p-10 min-h-[320px] flex flex-col items-center justify-center relative overflow-hidden border border-gray-200 mb-8">
                     <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                     <div className="relative z-10">
                         <RippleButton 
                            pressScale={0.85}
                            className="px-10 py-5 bg-[var(--primary)] text-white rounded-2xl font-black text-lg tracking-widest shadow-2xl shadow-pink-300 transform transition-all duration-150 hover:scale-105 active:scale-90 active:brightness-110"
                         >
                             PRESS ME
                         </RippleButton>
                         
                         {physicsDebug && (
                             <>
                                <div className="absolute -inset-4 border-2 border-dashed border-blue-400 rounded-[2rem] pointer-events-none opacity-50 flex items-start justify-center">
                                    <span className="bg-blue-400 text-white text-[9px] px-1 font-bold -mt-2.5">Hit Area (Pad-4)</span>
                                </div>
                                <div className="absolute inset-0 border border-pink-300 rounded-2xl pointer-events-none"></div>
                             </>
                         )}
                     </div>

                     <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
                         <ToggleButton 
                            isActive={physicsDebug}
                            activeVariant="info"
                            onClick={() => setPhysicsDebug(!physicsDebug)}
                         >
                            Toggle X-Ray
                         </ToggleButton>
                     </div>
                </div>

                <div className="space-y-4">
                     <UsageRule 
                        title="Jelly Physics" 
                        rule="Buttons use a spring-based scale transform. Hover = scale(1.05), Active/Press = scale(0.85). This mimics a tactile rubber button."
                    />
                    <UsageRule 
                        title="Touch Targets" 
                        rule="Interactive elements must have a hit area of at least 44x44px. We achieve this with padding or invisible pseudo-elements."
                        variant="blue"
                    />
                </div>
            </div>

            <div>
                <SubsectionHeader title="State Simulation" icon="fa-toggle-on" />
                <div className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100 flex flex-col items-center gap-6">
                    <LoadingButtonDemo />
                    <div className="text-center max-w-xs">
                        <p className="text-[10px] text-gray-400 leading-relaxed">
                            Disabled states should maintain layout stability (no width jumps) and provide clear visual feedback (reduced opacity, grayscale, cursor change).
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* RIGHT COLUMN: MORPHOLOGY */}
        <div className="space-y-12">
            
            {/* MORPH LAB */}
            <div>
                <SubsectionHeader title="The Morph Lab" icon="fa-shapes" />
                
                <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center gap-8 min-h-[320px]">
                    <TextureOverlay type="dots" opacity={0.1} />
                    
                    <div className="relative z-10 w-full flex flex-col items-center">
                        <MorphButtonDemo />
                    </div>

                    <div className="relative z-10 bg-gray-50 p-4 rounded-xl border border-gray-100 text-center max-w-xs">
                        <p className="text-[10px] text-gray-500 leading-relaxed">
                            <strong>Conservation of Mass:</strong> Elements don't disappear; they squash, stretch, and transform into new states. The button becomes the loader, which becomes the success badge.
                        </p>
                    </div>
                </div>
            </div>

            <div>
                <SubsectionHeader title="Iconography" icon="fa-icons" />
                
                <div className="grid grid-cols-2 gap-6 bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100">
                    {/* Rounded Square Column */}
                    <div className="flex flex-col items-center gap-4">
                        <span className="text-[9px] font-bold uppercase text-gray-400 tracking-widest mb-2">Rounded</span>
                        <IconButton icon="fa-plus" size="sm" />
                        <IconButton icon="fa-heart" size="lg" />
                        <IconButton icon="fa-camera" size="xl" />
                    </div>

                    {/* Circle Column */}
                    <div className="flex flex-col items-center gap-4">
                        <span className="text-[9px] font-bold uppercase text-gray-400 tracking-widest mb-2">Circle</span>
                        <RippleButton className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center hover:bg-gray-300">
                            <i className="fas fa-times text-[10px]"></i>
                        </RippleButton>
                        <RippleButton className="w-12 h-12 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-100 shadow-sm">
                            <i className="fas fa-comment text-sm"></i>
                        </RippleButton>
                        <RippleButton className="w-16 h-16 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-lg hover:shadow-pink-200 hover:-translate-y-1 transition-transform transform-gpu">
                            <i className="fas fa-play text-xl ml-1"></i>
                        </RippleButton>
                    </div>
                </div>
            </div>

        </div>

    </div>
  </section>
  );
};
