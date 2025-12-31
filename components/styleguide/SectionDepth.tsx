import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

export const SectionDepth: React.FC = () => {
    const [level, setLevel] = useState(1);

    const levels = [
        { lvl: 0, label: 'Flat', shadow: 'shadow-none', y: 'translate-y-0', desc: 'Backgrounds, Base Layer' },
        { lvl: 1, label: 'Grounded', shadow: 'shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)]', y: 'translate-y-0', desc: 'Cards, Panels, Inputs' },
        { lvl: 2, label: 'Raised', shadow: 'shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)]', y: '-translate-y-2', desc: 'Hover States, Active Elements' },
        { lvl: 3, label: 'Floating', shadow: 'shadow-[0_35px_60px_-15px_rgba(0,0,0,0.15)]', y: '-translate-y-4', desc: 'Modals, Toasts, Sticky Nav' }
    ];

    const current = levels[level];

    return (
        <section>
            <StyleGuideHeader number="07" title="Depth System" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                 {/* 3D Visualizer */}
                 <div>
                    <SubsectionHeader title="Levitation Lab" icon="fa-layer-group" />
                    <div className="bg-gray-50 rounded-[2.5rem] h-[400px] flex flex-col items-center justify-center relative perspective-1000 overflow-hidden border border-gray-200 shadow-inner">
                        
                        {/* Controls */}
                        <div className="absolute bottom-8 flex gap-2 bg-white p-1.5 rounded-2xl shadow-sm z-20 border border-gray-100">
                            {levels.map((l, i) => (
                                <button
                                    key={i}
                                    onClick={() => setLevel(i)}
                                    className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${level === i ? 'bg-gray-900 text-white shadow-md' : 'text-gray-400 hover:bg-gray-50'}`}
                                >
                                    {l.label}
                                </button>
                            ))}
                        </div>

                        {/* The Floating Card */}
                        <div 
                            className={`w-48 h-48 bg-white rounded-[2rem] flex items-center justify-center transition-all duration-700 cubic-bezier(0.34, 1.56, 0.64, 1) relative z-10 transform-gpu ${current.shadow} ${current.y}`}
                        >
                            <div className="text-center">
                                <i className="fas fa-cube text-3xl text-[var(--primary)] mb-2 block"></i>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">Level {level}</span>
                            </div>
                            
                            {/* Simulated physical thickness (fake 3d extrusion) */}
                            {level > 0 && (
                                <div className="absolute -bottom-1 left-4 right-4 h-4 bg-gray-200 rounded-[2rem] -z-10 blur-md opacity-30 transition-opacity"></div>
                            )}
                        </div>
                        
                        {/* Ground Shadow - Adjusts based on height */}
                        <div 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-black rounded-full blur-3xl transition-all duration-700 pointer-events-none"
                            style={{ 
                                opacity: 0.1 - (level * 0.02),
                                transform: `translate(-50%, ${60 + (level * 10)}px) scale(${1 - (level * 0.1)})`
                            }}
                        ></div>

                        {/* Floor Grid */}
                        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.03))] transform-style-3d rotate-x-60 origin-bottom pointer-events-none"></div>
                    </div>
                 </div>
                 
                 {/* Documentation */}
                 <div className="space-y-8">
                     <SubsectionHeader title="Elevation Rules" icon="fa-sort-amount-up" />
                     <div className="space-y-6">
                        <UsageRule 
                            title="Shadow is Distance" 
                            rule="As an element lifts (interactive state), its shadow becomes larger, softer, and more distant. The element physically translates upward (-Y) to reinforce the metaphor."
                        />
                        
                        <div className="grid grid-cols-1 gap-3">
                            {levels.map((l, i) => (
                                <div 
                                    key={i} 
                                    onClick={() => setLevel(i)}
                                    className={`flex items-center gap-4 p-3 rounded-2xl transition-all cursor-pointer border ${level === i ? 'bg-pink-50 border-pink-200 scale-[1.02]' : 'bg-transparent border-transparent hover:bg-gray-50'}`}
                                >
                                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-bold transition-colors ${level === i ? 'bg-[var(--primary)] text-white shadow-md shadow-pink-200' : 'bg-gray-100 text-gray-400'}`}>L{i}</span>
                                    <div>
                                        <div className={`text-xs font-bold ${level === i ? 'text-gray-900' : 'text-gray-500'}`}>{l.label}</div>
                                        <div className="text-[10px] text-gray-400">{l.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                             <h4 className="font-bold text-blue-900 text-[10px] uppercase tracking-wider mb-1">Developer Note</h4>
                             <p className="text-[10px] text-blue-600 leading-relaxed">
                                 We use a custom Tailwind shadow scale that includes multiple drop shadows (ambient + key light) for realistic diffusion. Avoid default tailwind shadows.
                             </p>
                        </div>

                        {/* Token Reference */}
                        <div className="bg-[var(--overlay)] p-4 rounded-xl border border-gray-200">
                             <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-3 flex items-center gap-2">
                                 <i className="fas fa-code text-gray-400"></i>
                                 Shadow Tokens
                             </h4>
                             <div className="space-y-2">
                                 {[
                                     { name: '--shadow-1', value: 'var(--shadow-1)', desc: 'Level 1: Grounded' },
                                     { name: '--shadow-2', value: 'var(--shadow-2)', desc: 'Level 2: Interactive' },
                                     { name: '--shadow-3', value: 'var(--shadow-3)', desc: 'Level 3: Elevated' },
                                     { name: '--shadow-glass', value: 'var(--shadow-glass)', desc: 'Floating controls' },
                                 ].map((token, i) => (
                                     <div key={i} className="flex items-center justify-between text-[9px]">
                                         <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200">{token.name}</code>
                                         <span className="text-gray-400 ml-2">{token.desc}</span>
                                     </div>
                                 ))}
                             </div>
                        </div>
                     </div>
                 </div>
            </div>
        </section>
    );
};