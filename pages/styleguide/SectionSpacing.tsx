import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { Button } from '../../components/ui/Button';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

import { TextureOverlay } from '../../components/TextureOverlay';
import { ToggleGroup } from '../../components/ToggleGroup';

export const SectionSpacing: React.FC = () => {
    // Proximity Lab State
    const [activeGap, setActiveGap] = useState<string>('4');
    const gapOptions = [
        { token: 2, label: 'Tight', desc: 'Related (8px)' },
        { token: 4, label: 'Normal', desc: 'Grouped (16px)' },
        { token: 8, label: 'Loose', desc: 'Distinct (32px)' }
    ];
    const activeGapToken = Number(activeGap);

    // Grid System State
    const [baseUnit, setBaseUnit] = useState(4);
    const [fetching, setFetching] = useState(false);
    const [gridData, setGridData] = useState<any>(null);

    // Fetch Simulation
    const fetchGridData = () => {
        setFetching(true);
        setGridData(null);
        setTimeout(() => {
            setGridData({
                system: "Sticker Grid",
                baseUnit: `${baseUnit}px`,
                multipliers: [1, 2, 3, 4, 6, 8, 12, 16],
                generatedValues: [baseUnit, baseUnit*2, baseUnit*3, baseUnit*4, baseUnit*6, baseUnit*8, baseUnit*12, baseUnit*16]
            });
            setFetching(false);
        }, 1500);
    };

    // Scale Visuals Data
    const scaleTokens = [1, 2, 3, 4, 6, 8, 10, 12, 16].map(t => ({
        token: t,
        px: t * baseUnit
    }));

    // Three Tiers Data
    const tiers = [
        {
            name: "Tier 1: Atomic",
            desc: "Between icon & text",
            gap: baseUnit, 
            visual: (
                <div className="flex items-center bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
                    <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center text-[10px] font-bold text-pink-500">A</div>
                    <div style={{ width: baseUnit }} className="h-4 bg-pink-500/20 relative mx-0 flex items-center justify-center">
                        <div className="h-full w-px bg-pink-500"></div>
                    </div>
                    <div className="h-4 w-16 bg-gray-100 rounded"></div>
                </div>
            )
        },
        {
            name: "Tier 2: Component",
            desc: "Padding within containers",
            gap: baseUnit * 4,
            visual: (
                <div className="bg-white border border-gray-200 rounded-2xl relative overflow-hidden shadow-sm w-full max-w-[180px]" style={{ padding: baseUnit * 4 }}>
                    <div className="absolute top-0 left-0 right-0 h-full w-full border-[3px] border-pink-500/10 pointer-events-none"></div>
                    <div className="h-10 bg-gray-50 rounded-lg flex items-center justify-center text-[10px] text-gray-400 font-bold border border-gray-100">Content</div>
                </div>
            )
        },
        {
            name: "Tier 3: Layout",
            desc: "Between major sections",
            gap: baseUnit * 8,
            visual: (
                <div className="flex flex-col w-full max-w-[180px]">
                    <div className="h-8 bg-white rounded-lg border border-gray-200 mb-0 shadow-sm"></div>
                    <div style={{ height: baseUnit * 8 }} className="w-full bg-blue-500/10 border-y border-blue-500/20 flex items-center justify-center text-[9px] text-blue-600 font-mono my-0">
                        Margin
                    </div>
                    <div className="h-8 bg-white rounded-lg border border-gray-200 mt-0 shadow-sm"></div>
                </div>
            )
        }
    ];

    return (
        <section>
            <StyleGuideHeader number="05" title="Spacing Logic" />

            {/* 1. Grid Configuration & Live Scale */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
                <div>
                    <SubsectionHeader title="Grid Configuration" icon="fa-ruler-combined" />
                    
                    <div className="bg-gray-50 rounded-[var(--radius-xl)] p-8 border border-gray-200 relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500">Base Grid Unit</h4>
                            <div className="flex bg-white p-1 rounded-full shadow-sm border border-gray-100">
                                {[4, 8].map(u => (
                                    <button
                                        key={u}
                                        onClick={() => setBaseUnit(u)}
                                        className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] ${baseUnit === u ? 'bg-gray-900 text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
                                    >
                                        {u}px
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <UsageRule 
                                title="Dynamic Scale" 
                                rule={`The system is currently based on a ${baseUnit}px grid. All tokens are multipliers of this base value. Changing this base propagates to all atomic, component, and layout spacing.`}
                            />
                        </div>

                        <div className="flex flex-col gap-3">
                            <Button
                                onClick={fetchGridData}
                                disabled={fetching}
                                variant="default"
                                size="md"
                                icon={fetching ? 'fa-circle-notch' : 'fa-cloud-download-alt'}
                                iconPosition="left"
                                className={`w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold text-xs uppercase tracking-widest shadow-sm hover:shadow-md ${fetching ? 'cursor-wait opacity-80' : ''}`}
                            >
                                {fetching ? 'Fetching System...' : `Fetch ${baseUnit}pt Config`}
                            </Button>

                            {gridData && (
                                <div className="bg-gray-900 text-emerald-400 p-4 rounded-xl font-mono text-[10px] overflow-auto shadow-inner animate-fadeInUp border border-gray-800">
                                    <pre>{JSON.stringify(gridData, null, 2)}</pre>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div>
                    <SubsectionHeader title="Scale Tokens (Interactive)" icon="fa-ruler-horizontal" />
                    
                    {/* Visual Scale - Keyboard Accessible */}
                    <div className="flex flex-wrap items-end gap-2 mb-8 pb-8 border-b border-gray-100" role="list" aria-label="Spacing scale visualization">
                        {scaleTokens.map((s) => (
                            <div 
                                key={s.token} 
                                role="listitem"
                                tabIndex={0}
                                className="group relative flex flex-col items-center gap-2 w-8 focus:outline-none"
                                aria-label={`Spacing token ${s.token}, ${s.px} pixels`}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        // Acknowledge interaction if needed
                                    }
                                }}
                            >
                                <div 
                                    className="w-full bg-pink-100 rounded-t-sm group-hover:bg-[var(--primary)] group-focus:bg-[var(--primary)] transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] relative cursor-pointer"
                                    style={{ height: `${Math.max(4, s.px * 1.5)}px` }}
                                >
                                    <div className="opacity-0 group-hover:opacity-100 group-focus:opacity-100 absolute bottom-full mb-1 left-1/2 -translate-x-1/2 text-[9px] font-bold bg-gray-900 text-white px-1.5 py-0.5 rounded whitespace-nowrap z-10 shadow-lg transition-opacity duration-[var(--duration-base)] ease-[var(--ease-out)]">
                                        {s.px}px
                                    </div>
                                </div>
                                <div className="text-[9px] font-mono text-gray-300 rotate-[-90deg] origin-top translate-y-6 w-12 text-right group-hover:text-gray-900 group-focus:text-gray-900 group-hover:font-bold transition-colors duration-[var(--duration-slow)] ease-[var(--ease-out)]">
                                    sp-{s.token}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-6">
                         <UsageRule 
                            title="The Multiplier" 
                            rule={`Spacing tokens (sp-1, sp-2...) multiply the base unit (${baseUnit}px). This ensures consistent rhythm regardless of the base density setting.`}
                            code={`sp-4 = ${4 * baseUnit}px`}
                        />
                    </div>
                </div>
            </div>

            {/* 2. Three Tiers of Spacing (New) */}
            <div className="mb-20">
                <SubsectionHeader title="Three Tiers of Spacing" icon="fa-layer-group" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {tiers.map((tier, i) => (
                        <div key={i} className="flex flex-col gap-4">
                            <div className="bg-gray-50 rounded-[2rem] p-6 border border-gray-100 h-48 flex items-center justify-center relative overflow-hidden shadow-[inset_0_2px_6px_rgba(0,0,0,0.03)]">
                                <div className="w-full flex justify-center">
                                    {tier.visual}
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-1">
                                    <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider">{tier.name}</h4>
                                    <span className="inline-block bg-pink-50 text-pink-600 text-[9px] font-mono px-1.5 py-0.5 rounded border border-pink-100 font-bold">
                                        {tier.gap}px
                                    </span>
                                </div>
                                <p className="text-[10px] text-gray-500">{tier.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Proximity & Layout Labs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                     <SubsectionHeader title="Proximity & Grouping" icon="fa-magnet" />
                     <div className="bg-gray-100 rounded-[var(--radius-xl)] p-4 md:p-8 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden shadow-inner border border-gray-200">
                        <TextureOverlay type="dots" opacity={0.1} />
                        
                        {/* Control Panel */}
                        <div className="absolute top-6 z-20">
                            <ToggleGroup
                                options={gapOptions.map(opt => ({ value: String(opt.token), label: opt.label }))}
                                value={activeGap}
                                onChange={(val) => setActiveGap(val as string)}
                                variant="minimal"
                                size="sm"
                                className="bg-white/60 backdrop-blur p-1.5 rounded-full border border-gray-100 shadow-sm"
                            />
                        </div>

                        {/* The Component being tested */}
                        <div className="bg-white p-6 rounded-[2rem] shadow-xl w-64 transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)] relative z-10 border border-gray-100">
                            <div className="w-full aspect-video bg-gray-50 rounded-xl mb-4 relative overflow-hidden flex items-center justify-center border border-gray-100">
                                <span className="text-4xl animate-pulse">🥑</span>
                            </div>
                            
                            {/* Variable Gap Area */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: `${activeGapToken * baseUnit}px`, transition: `gap var(--duration-slower) var(--ease-bounce)` }}>
                                <div>
                                    <div className="h-4 w-3/4 bg-gray-900 rounded-full mb-2"></div>
                                    <div className="h-2 w-full bg-gray-100 rounded-full"></div>
                                    <div className="h-2 w-2/3 bg-gray-100 rounded-full mt-1"></div>
                                </div>
                                
                                <button className="w-full py-3 bg-gray-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-gray-200 hover:bg-black">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                        
                         {/* Gap Measurement Visualization */}
                         <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
                             <div className="h-px w-2 bg-gray-300"></div>
                             <div 
                                className="w-px bg-pink-400 relative transition-all duration-[var(--duration-slower)] ease-[var(--ease-bounce)]"
                                style={{ height: `${activeGapToken * baseUnit}px` }}
                             >
                                 <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-pink-500 font-bold whitespace-nowrap bg-pink-50 px-1 rounded shadow-sm border border-pink-100">
                                     {activeGapToken * baseUnit}px
                                 </span>
                             </div>
                             <div className="h-px w-2 bg-gray-300"></div>
                         </div>
                     </div>
                </div>

                <div>
                    <SubsectionHeader title="Layout & Components" icon="fa-th-large" />
                    
                    {/* Interactive Diagram for Layout */}
                    <div className="bg-white border border-gray-200 rounded-[var(--radius-xl)] p-8 mb-8 relative shadow-sm h-[400px] flex flex-col justify-center">
                        <div className="flex gap-4 h-48 w-full">
                            {/* Sidebar Sim */}
                            <div className="w-1/3 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center relative">
                                <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">Nav</span>
                                <div className="absolute -right-4 top-0 bottom-0 w-4 flex items-center justify-center">
                                    <div className="h-full w-px border-l border-dashed border-blue-300"></div>
                                </div>
                            </div>
                            
                            {/* Content Sim */}
                            <div className="flex-1 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col p-4 relative">
                                <div className="absolute top-4 left-4 right-4 h-4 border border-dashed border-pink-300 bg-pink-50/50 flex items-center justify-center rounded">
                                    <span className="text-[8px] text-pink-500 font-mono font-bold">Padding (Inset)</span>
                                </div>
                                <div className="mt-6 h-full bg-white rounded-xl border border-gray-200 shadow-sm relative"></div>
                            </div>
                        </div>
                        
                        <div className="flex justify-center mt-8 gap-8">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded-full"></div>
                                <span className="text-[10px] font-bold text-gray-500 uppercase">Layout Gap (Blue)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-pink-100 border border-pink-300 rounded-full"></div>
                                <span className="text-[10px] font-bold text-gray-500 uppercase">Component Padding (Pink)</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                         <UsageRule 
                            title="Component Encapsulation" 
                            rule="Components define their own internal padding (Pink) but never their external margins. Spacing between components is handled by the parent layout grid or flex gap (Blue)."
                            variant="blue"
                        />
                        <UsageRule 
                            title="Proximity Principle" 
                            rule="Items related by context (Label + Input) use 'Atomic' spacing. Items distinct in function (Form + Submit Button) use 'Component' spacing."
                        />
                    </div>
                </div>
            </div>

            {/* Spacing Token Reference */}
            <div className="mt-12">
                <div className="bg-[var(--overlay)] p-6 rounded-[2rem] border border-gray-200">
                    <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Icon name="fa-code" size="sm" className="text-gray-400" aria-hidden="true" />
                        Spacing Tokens
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { name: '--space-xs', value: '0.25rem (4px)' },
                            { name: '--space-sm', value: '0.5rem (8px)' },
                            { name: '--space-md', value: '1rem (16px)' },
                            { name: '--space-lg', value: '1.5rem (24px)' },
                            { name: '--space-xl', value: '2rem (32px)' },
                            { name: '--space-2xl', value: '3rem (48px)' },
                            { name: '--space-3xl', value: '4rem (64px)' },
                        ].map((token, i) => (
                            <div key={i} className="bg-[var(--surface)] p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                                <code className="font-mono text-[9px] text-gray-600">{token.name}</code>
                                <span className="text-[9px] text-gray-400 ml-2">{token.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
