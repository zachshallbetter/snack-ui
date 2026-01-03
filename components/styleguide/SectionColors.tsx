import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { ColorSwatch } from '../ColorSwatch';
import { ColorSwatchButton } from '../ColorSwatchButton';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { TextureOverlay } from '../TextureOverlay';

export const SectionColors: React.FC = () => {
  const [activeHue, setActiveHue] = useState<'pink' | 'blue' | 'lime' | 'violet' | 'yellow'>('pink');
  
  // New Vibrant Palette - Referencing Global CSS Variables for display
  const hues = {
    pink: { name: 'Punch', hex: '#FF4785', bg: 'bg-[var(--primary)]', text: 'text-[var(--primary)]', light: 'bg-pink-50', border: 'border-pink-200', ramp: ['#FFE4F0', '#FFB3D3', '#FF80B5', '#FF4785', '#D90059', '#8C0038'] },
    blue: { name: 'Electric Cyan', hex: '#00E5FF', bg: 'bg-[var(--cyan)]', text: 'text-[#00B8D4]', light: 'bg-cyan-50', border: 'border-cyan-200', ramp: ['#E0F7FA', '#B2EBF2', '#4DD0E1', '#00E5FF', '#00B8D4', '#006064'] },
    lime: { name: 'Neon Lime', hex: '#00FF94', bg: 'bg-[var(--lime)]', text: 'text-[#00C853]', light: 'bg-green-50', border: 'border-green-200', ramp: ['#E8F5E9', '#C8E6C9', '#69F0AE', '#00FF94', '#00C853', '#1B5E20'] },
    violet: { name: 'Ultraviolet', hex: '#D500F9', bg: 'bg-[var(--ultra)]', text: 'text-[#AA00FF]', light: 'bg-purple-50', border: 'border-purple-200', ramp: ['#F3E5F5', '#E1BEE7', '#EA80FC', '#D500F9', '#AA00FF', '#4A148C'] },
    yellow: { name: 'Banana', hex: '#FFD600', bg: 'bg-[var(--banana)]', text: 'text-[#FFAB00]', light: 'bg-yellow-50', border: 'border-yellow-200', ramp: ['#FFFDE7', '#FFF9C4', '#FFF59D', '#FFD600', '#FFAB00', '#FF6D00'] },
  };

  const current = hues[activeHue];

  return (
  <section>
    <StyleGuideHeader number="02" title="Color Palette" />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* LEFT: COLOR ALCHEMY LAB */}
        <div>
            <SubsectionHeader title="Color Alchemy Lab" icon="fa-flask" />
            
            <div className="bg-white rounded-[var(--radius-2xl)] p-8 border border-gray-100 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] relative overflow-hidden mb-8 min-h-[400px] flex flex-col">
                 <TextureOverlay type="dots" opacity={0.1} />

                 {/* Controls */}
                 <div className="flex gap-3 mb-8 relative z-10 justify-center bg-gray-50 p-2 rounded-full w-fit mx-auto border border-gray-100">
                    {(Object.keys(hues) as Array<keyof typeof hues>).map((key) => (
                        <ColorSwatchButton 
                            key={key}
                            color={hues[key].hex}
                            isActive={activeHue === key}
                            size="md"
                            onClick={() => setActiveHue(key)}
                        />
                    ))}
                 </div>

                 {/* The Resulting System */}
                 <div className="flex-1 space-y-6 relative z-10">
                     
                     {/* 1. Surface */}
                     <div className={`p-6 rounded-3xl ${current.light} flex items-center justify-between transition-all duration-500`}>
                         <div>
                             <span className={`text-xs font-black uppercase tracking-widest ${current.text} block mb-1`}>Surface (50)</span>
                             <span className="text-[10px] text-gray-500 font-mono">Backgrounds & Cards</span>
                         </div>
                         <div className={`w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center ${current.text} text-xl`}>
                             <i className="fas fa-layer-group"></i>
                         </div>
                     </div>

                     {/* 2. Interactive */}
                     <div className={`p-6 rounded-3xl ${current.bg} shadow-lg flex items-center justify-between transition-all duration-500 ${activeHue === 'yellow' || activeHue === 'lime' || activeHue === 'blue' ? 'text-black' : 'text-white'}`}>
                         <div>
                             <span className="text-xs font-black uppercase tracking-widest block mb-1">Interactive (500)</span>
                             <span className={`text-[10px] font-mono ${activeHue === 'yellow' || activeHue === 'lime' || activeHue === 'blue' ? 'text-black/60' : 'text-white/80'}`}>Buttons & Actions</span>
                         </div>
                         <div className={`w-10 h-10 backdrop-blur rounded-xl flex items-center justify-center text-xl ${activeHue === 'yellow' || activeHue === 'lime' || activeHue === 'blue' ? 'bg-black/10' : 'bg-white/20'}`}>
                             <i className="fas fa-mouse-pointer"></i>
                         </div>
                     </div>

                     {/* 3. Ramp Visualization */}
                     <div className="flex h-12 rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                         {current.ramp.map((hex, i) => (
                             <div key={hex} className="flex-1 flex items-end justify-center pb-2 text-[8px] font-mono hover:flex-[2] transition-all duration-300 group relative" style={{ backgroundColor: hex }}>
                                 <span className="opacity-0 group-hover:opacity-100 bg-black/50 backdrop-blur text-white px-1 rounded absolute bottom-2 transition-opacity">{hex}</span>
                             </div>
                         ))}
                     </div>
                 </div>
            </div>

            <UsageRule 
                title="Vibrancy Strategy" 
                rule="We prioritize high-saturation colors to evoke the feeling of fresh ink and glossy vinyl. These are defined globally as CSS variables (e.g. var(--banana))."
            />
        </div>

        {/* RIGHT: STATIC PALETTE */}
        <div>
             <SubsectionHeader title="Core Constants" />
             <div className="space-y-8">
                <div>
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Neutrals & Base</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <ColorSwatch name="Blackberry" hex="#111827" className="bg-[var(--blackberry)]" />
                        <ColorSwatch name="Surface" hex="#FFFFFF" className="bg-[var(--surface)] border border-gray-100" />
                        <ColorSwatch name="Canvas" hex="#FAFAFA" className="bg-[var(--canvas)] border border-gray-200" />
                        <ColorSwatch name="Overlay" hex="#F3F4F6" className="bg-[var(--overlay)] border border-gray-200" />
                    </div>
                    <UsageRule 
                        title="Utility Variables" 
                        rule="Neutral colors are defined as CSS variables for consistency. Use var(--blackberry) for dark text, var(--surface) for white surfaces, var(--canvas) for page backgrounds, and var(--overlay) for overlay layers."
                    />
                </div>

                <div>
                   <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Vibrant Accents</h3>
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <ColorSwatch name="Punch" hex="#FF4785" className="bg-[var(--primary)]" shadow="shadow-pink-200" />
                    <ColorSwatch name="Cyan" hex="#00E5FF" className="bg-[var(--cyan)]" shadow="shadow-cyan-200" />
                    <ColorSwatch name="Lime" hex="#00FF94" className="bg-[var(--lime)]" shadow="shadow-green-200" />
                    <ColorSwatch name="Banana" hex="#FFD600" className="bg-[var(--banana)]" shadow="shadow-yellow-200" />
                    <ColorSwatch name="Ultra" hex="#D500F9" className="bg-[var(--ultra)]" shadow="shadow-purple-200" />
                    <ColorSwatch name="Orange" hex="#FF6D00" className="bg-[var(--orange)]" shadow="shadow-orange-200" />
                  </div>
                </div>

                {/* Status Color Tokens */}
                <div className="mt-8">
                   <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Status Colors</h3>
                   <div className="bg-[var(--overlay)] p-4 rounded-xl border border-gray-200">
                        <div className="grid grid-cols-2 gap-2 mb-3">
                            {[
                                { name: '--status-error', desc: 'Error states' },
                                { name: '--status-success', desc: 'Success states' },
                                { name: '--status-warning', desc: 'Warning states' },
                                { name: '--status-loading', desc: 'Loading states' },
                                { name: '--status-info', desc: 'Info states' },
                            ].map((token, i) => (
                                <div key={i} className="flex items-center justify-between text-[9px]">
                                    <code className="font-mono text-gray-600 bg-[var(--surface)] px-1.5 py-0.5 rounded border border-gray-200">{token.name}</code>
                                    <span className="text-gray-400 ml-1">{token.desc}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-[9px] text-gray-500 leading-relaxed">Each status color also has a <code className="text-gray-600 bg-[var(--surface)] px-1 rounded border border-gray-200">-light</code> variant for backgrounds.</p>
                   </div>
                </div>
             </div>
        </div>
    </div>
  </section>
  );
};