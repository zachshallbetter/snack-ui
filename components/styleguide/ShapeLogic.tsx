import React, { useState } from 'react';
import { UsageRule, SubsectionHeader } from './StyleGuideUtils';
import { RippleButton } from '../RippleButton';

export const ShapeLogic: React.FC = () => {
  const [radius, setRadius] = useState<string>('rounded-[2.5rem]');
  const [label, setLabel] = useState<string>('Sticker (40px)');
  const [activePreset, setActivePreset] = useState(2);

  const radii = [
      { r: 'rounded-lg', l: 'Standard (8px)', desc: 'Too sharp', val: 8 },
      { r: 'rounded-3xl', l: 'Modern (24px)', desc: 'Generic', val: 24 },
      { r: 'rounded-[2.5rem]', l: 'Sticker (40px)', desc: 'Brand Correct', val: 40 }
  ];
  
  const currentVal = radii[activePreset].val;
  const padding = 20;
  const innerRadius = Math.max(12, currentVal - padding);

  const handleSetRadius = (index: number) => {
      setActivePreset(index);
      setRadius(radii[index].r);
      setLabel(radii[index].l);
  };

  return (
    <div className="h-full flex flex-col">
        <SubsectionHeader title="Shape & Border Logic" icon="fa-vector-square" />
        
        {/* Interactive Shape Demo */}
        <div className="bg-white h-64 flex flex-col items-center justify-center mb-8 relative shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] transition-all duration-500 overflow-hidden shrink-0 border-reaction" style={{ borderRadius: '2.5rem' }}>
            
            <div className={`w-40 h-40 mb-8 bg-gray-900 shadow-xl flex flex-col items-center justify-center text-white transition-all duration-500 transform-gpu ${radius}`}>
                <span className="text-3xl mb-1"><i className="fas fa-cube"></i></span>
                <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
            </div>

            <div className="absolute bottom-4 flex gap-2 bg-gray-100 p-1 rounded-full z-10">
                {radii.map((item, i) => (
                    <button
                        key={item.r}
                        onClick={() => handleSetRadius(i)}
                        className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all ${radius === item.r ? 'bg-white shadow-sm text-[var(--primary)]' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        {item.l.split(' ')[0]}
                    </button>
                ))}
            </div>
            
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        </div>
        
        <div className="space-y-6 flex-1">
            <UsageRule 
                title="Border Radius Strategy" 
                rule="All structural containers (Cards, Blocks, Modals) must use 40px radius (rounded-[2.5rem]) to mimic die-cut vinyl stickers. This extreme roundness defines the 'friendly' physics of the UI."
                code="rounded-[2.5rem]" 
            />

            {/* Token Reference */}
            <div className="bg-[var(--overlay)] p-4 rounded-xl border border-gray-200">
                 <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-3 flex items-center gap-2">
                     <i className="fas fa-code text-gray-400"></i>
                     Radius Tokens
                 </h4>
                 <div className="grid grid-cols-2 gap-2">
                     {[
                         { name: '--radius-xs', value: '0.5rem (8px)' },
                         { name: '--radius-sm', value: '1rem (16px)' },
                         { name: '--radius-md', value: '1.5rem (24px)' },
                         { name: '--radius-lg', value: '2rem (32px)' },
                         { name: '--radius-xl', value: '2.5rem (40px)' },
                         { name: '--radius-2xl', value: '3rem (48px)' },
                     ].map((token, i) => (
                         <div key={i} className="flex items-center justify-between text-[9px]">
                             <code className="font-mono text-gray-600 bg-[var(--surface)] px-1.5 py-0.5 rounded border border-gray-200">{token.name}</code>
                             <span className="text-gray-400 ml-1">{token.value}</span>
                         </div>
                     ))}
                 </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Inner Elements Visual */}
                <div className="bg-gray-50 rounded-[2rem] p-5 flex flex-col">
                     <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-3 pb-2 border-b border-gray-200">Nested Radii</h4>
                     
                     <div 
                        className="bg-white p-5 shadow-sm mb-3 relative flex items-center justify-center transition-all duration-500"
                        style={{ borderRadius: `${currentVal}px` }}
                     >
                        <div className="absolute top-0 left-0 border-t border-l border-pink-300 w-6 h-6 m-[-1px] pointer-events-none transition-all duration-500" style={{ borderTopLeftRadius: `${currentVal}px` }}></div>
                        
                        <div 
                            className="w-full py-3 bg-gray-900 text-white font-bold text-[10px] shadow-lg relative z-10 text-center transition-all duration-500 transform-gpu"
                            style={{ borderRadius: `${innerRadius}px` }}
                        >
                            Inner: {innerRadius}px
                        </div>
                     </div>
                     
                     <p className="text-[9px] text-gray-500 leading-relaxed mt-auto">
                        Inner radius = Outer - Padding. <br/>
                        <span className="font-mono text-gray-400">{currentVal}px - {padding}px = {innerRadius}px</span>
                     </p>
                </div>

                {/* Interaction Visual */}
                <div className="bg-gray-50 rounded-[2rem] p-5 flex flex-col">
                     <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-3 pb-2 border-b border-gray-200">Interaction Model</h4>
                     <div className="flex gap-2 mb-3">
                        <div className="flex-1 aspect-square bg-white rounded-2xl shadow-sm flex items-center justify-center group relative border-reaction transition-transform duration-300 hover:scale-105 transform-gpu">
                            <i className="fas fa-hand-pointer text-gray-400 text-sm group-hover:text-black transition-colors"></i>
                            <span className="absolute -bottom-4 text-[9px] font-mono text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">Lift & Scale</span>
                        </div>
                     </div>
                     <p className="text-[9px] text-gray-500 leading-relaxed mt-auto">
                        We prioritize <strong>material response</strong> over borders. Elements lift and deepen their shadow on interaction, rather than gaining an outline.
                     </p>
                </div>
            </div>
        </div>
    </div>
  );
};