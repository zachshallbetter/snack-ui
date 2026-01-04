import React from 'react';
import { Icon } from '../../components/ui/Icon';
import { TextureOverlay } from '../../components/TextureOverlay';
import { UsageRule, SubsectionHeader } from './StyleGuideUtils';

export const TextureOverview: React.FC = () => (
    <div>
        <SubsectionHeader title="Texture Library" icon="fa-layer-group" />
        
        {/* Full Library Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
                { t: 'dots', n: 'Dots', desc: 'Structure', color: 'bg-slate-50' },
                { t: 'grain', n: 'Grain', desc: 'Tactile', color: 'bg-orange-50' },
                { t: 'grid', n: 'Grid', desc: 'Technical', color: 'bg-blue-50' },
                { t: 'paper', n: 'Paper', desc: 'Craft', color: 'bg-yellow-50' },
                { t: 'waves', n: 'Waves', desc: 'Flow', color: 'bg-cyan-50' },
                { t: 'heavy', n: 'Heavy', desc: 'Bold', color: 'bg-violet-50' },
                { t: 'glitter', n: 'Glitter', desc: 'Sparkle', color: 'bg-pink-50' },
                { t: 'glossy', n: 'Gloss', desc: 'Shine', color: 'bg-gray-100' }
            ].map((x: any) => (
                <div key={x.t} className={`aspect-square rounded-[2rem] ${x.color} relative overflow-hidden border border-transparent flex flex-col items-center justify-center group shadow-sm hover:shadow-md transition-all cursor-crosshair will-change-transform transform-gpu`}>
                    <TextureOverlay type={x.t} opacity={0.3} />
                    <div className="relative z-10 text-center transform group-hover:scale-110 transition-transform">
                        <span className="font-black text-xs text-gray-900 block mb-1 uppercase tracking-wider">{x.n}</span>
                        <span className="text-[9px] text-gray-500 font-mono block bg-white/60 backdrop-blur px-2 py-1 rounded-lg">{x.desc}</span>
                    </div>
                </div>
            ))}
        </div>

        <SubsectionHeader title="Context & Interaction" icon="fa-adjust" />
        <p className="text-xs text-gray-500 mb-6 max-w-2xl leading-relaxed">
            Textures behave differently depending on the background color (Luminance) and the intended hierarchy of the element. Use opacity to control the "loudness" of the surface.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
             
             {/* 1. Low Opacity / Dark Mode */}
             <div className="bg-gray-900 rounded-[2rem] p-6 relative overflow-hidden flex items-center gap-4 shadow-lg">
                <TextureOverlay type="grid" opacity={0.1} />
                <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center text-white relative z-10 shadow-inner">
                    <Icon name="fa-moon" size="lg" aria-hidden="true" />
                </div>
                <div className="relative z-10">
                     <span className="text-white text-xs font-bold uppercase tracking-wider block mb-1">Dark Surface</span>
                     <span className="text-gray-500 text-[10px] font-mono block">Grid @ 10% Opacity</span>
                </div>
             </div>

             {/* 2. Brand Color / Medium Opacity */}
             <div className="bg-[var(--primary)] rounded-[2rem] p-6 relative overflow-hidden flex items-center gap-4 shadow-lg shadow-pink-200">
                <TextureOverlay type="waves" opacity={0.2} />
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white relative z-10 border border-white/20">
                    <Icon name="fa-heart" size="lg" aria-hidden="true" />
                </div>
                <div className="relative z-10">
                     <span className="text-white text-xs font-bold uppercase tracking-wider block mb-1">Brand Accent</span>
                     <span className="text-pink-100 text-[10px] font-mono block">Waves @ 20% Opacity</span>
                </div>
             </div>

             {/* 3. Paper / High Opacity */}
             <div className="bg-yellow-50 rounded-[2rem] p-6 relative overflow-hidden flex items-center gap-4 border border-yellow-100">
                <TextureOverlay type="paper" opacity={0.5} />
                <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-yellow-600 relative z-10">
                    <Icon name="fa-scroll" size="lg" aria-hidden="true" />
                </div>
                <div className="relative z-10">
                     <span className="text-yellow-900 text-xs font-bold uppercase tracking-wider block mb-1">Paper Stock</span>
                     <span className="text-yellow-600/70 text-[10px] font-mono block">Paper @ 50% Opacity</span>
                </div>
             </div>

             {/* 4. Heavy / Low Opacity */}
             <div className="bg-white rounded-[2rem] p-6 relative overflow-hidden flex items-center gap-4 border border-gray-100 shadow-sm">
                <TextureOverlay type="heavy" opacity={0.08} />
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 relative z-10">
                    <Icon name="fa-th-large" size="lg" aria-hidden="true" />
                </div>
                <div className="relative z-10">
                     <span className="text-gray-900 text-xs font-bold uppercase tracking-wider block mb-1">Subtle Base</span>
                     <span className="text-gray-400 text-[10px] font-mono block">Heavy Dots @ 8% Opacity</span>
                </div>
             </div>
        </div>

        <div className="space-y-6">
            <UsageRule 
                title="Materiality" 
                rule="Surfaces are never purely flat white. We use subtle patterns to evoke paper stock and print materials. Hover over textures above to see them on tinted backgrounds."
                code="<TextureOverlay />" 
            />
            
            <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0">
                    <Icon name="fa-ban" size="md" aria-hidden="true" />
                </div>
                <div>
                    <h4 className="font-bold text-red-900 text-[10px] uppercase tracking-wider mb-2">Constraint: No Textures on Text</h4>
                    <p className="text-xs text-red-700 leading-relaxed mb-4">
                        Texture overlays rely on <code>mix-blend-mode: multiply</code> or <code>overlay</code>. Applying this directly over text nodes destroys contrast and anti-aliasing. Always place textures in a parent container behind content.
                    </p>
                    
                    {/* Visual Bad/Good */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-3 rounded-xl border border-red-100 relative overflow-hidden">
                            <TextureOverlay type="dots" opacity={0.8} />
                            <span className="relative z-0 font-bold text-xs text-gray-900">Bad Legibility</span>
                            <div className="absolute top-0 right-0 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-bl-lg">NO</div>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-green-100 relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20"><TextureOverlay type="dots" /></div>
                            <span className="relative z-10 font-bold text-xs text-gray-900">Good Legibility</span>
                            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-bl-lg">YES</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export const TextureDeepDive: React.FC = () => (
    <div className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Visual Layer Stack */}
            <div className="bg-gray-100 rounded-[var(--radius-xl)] p-8 border border-gray-200 relative overflow-hidden h-full flex flex-col justify-center perspective-1000 group min-h-[300px] !shadow-none">
                 <div className="text-center mb-8 relative z-10">
                    <h3 className="font-black text-gray-400 text-xs uppercase tracking-widest mb-1">The Sticker Stack</h3>
                    <p className="text-[10px] text-gray-400">Hover to expand layers</p>
                 </div>
                 
                 {/* 3D Stack Container - Fixed Transforms */}
                 <div className="relative h-48 w-48 mx-auto transform-style-3d group-hover:[transform:rotateX(12deg)] transition-transform duration-700 z-0">
                    
                    {/* Layer 1: Base (Moves Back & Down) */}
                    <div className="absolute inset-0 bg-white rounded-2xl shadow-lg border border-gray-100 flex items-center justify-center transition-all duration-500 opacity-80 transform-style-3d transform-gpu [transform:translateZ(0px)] group-hover:[transform:translateZ(-40px)_translateY(1rem)]">
                         <span className="text-[9px] font-mono text-gray-300">1. Base (White)</span>
                    </div>
                    
                    {/* Layer 2: Texture (Stays Middle) */}
                    <div className="absolute inset-0 bg-transparent rounded-2xl flex items-center justify-center transition-all duration-500 transform-style-3d transform-gpu [transform:translateZ(10px)] group-hover:[transform:translateZ(0px)]">
                         <TextureOverlay type="dots" opacity={0.5} />
                         <span className="text-[9px] font-mono text-pink-400 bg-white/80 px-1 shadow-sm rounded-md">2. Texture (Dots)</span>
                    </div>
                    
                    {/* Layer 3: Content (Moves Forward & Up) */}
                    <div className="absolute inset-0 flex items-center justify-center transition-all duration-500 transform-style-3d transform-gpu [transform:translateZ(20px)] group-hover:[transform:translateZ(40px)_translateY(-1rem)]">
                         <div className="text-center">
                             <span className="text-4xl">✨</span>
                             <span className="block text-[10px] font-black text-gray-900 uppercase mt-1">3. Content</span>
                         </div>
                    </div>
                 </div>
            </div>

            <div>
                <SubsectionHeader title="Implementation Rules" icon="fa-code" iconColor="text-gray-400" />
                
                <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[10px] font-bold text-gray-400 shrink-0">1</div>
                        <div>
                             <h4 className="font-bold text-xs text-gray-900 mb-1">Subordinate to Form</h4>
                             <p className="text-[10px] text-gray-500 leading-relaxed">Texture is applied at low opacity (10-20%) to provide tactility without reducing readability. Patterns are secondary to content.</p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-[10px] font-bold text-gray-400 shrink-0">2</div>
                        <div>
                             <h4 className="font-bold text-xs text-gray-900 mb-1">Layered Depth</h4>
                             <p className="text-[10px] text-gray-500 leading-relaxed">We layer geometric patterns (dots/grid) with subtle organic noise to ground them in reality and avoid a flat vector look.</p>
                        </div>
                    </div>

                    <div className="bg-gray-900 rounded-xl p-5 text-[10px] font-mono text-gray-300 leading-relaxed overflow-x-auto shadow-lg border border-gray-800 mt-4">
                        <p className="text-purple-400 mb-2">// Usage Example</p>
                        <p className="mb-1"><span className="text-yellow-400">&lt;TextureOverlay</span></p>
                        <p className="mb-1 ml-4"><span className="text-blue-400">type</span>="dots" <span className="text-gray-500">// 'grain' | 'grid' | 'waves'</span></p>
                        <p className="mb-1 ml-4"><span className="text-blue-400">opacity</span>={0.25}</p>
                        <p className="mb-1 ml-4"><span className="text-blue-400">intensity</span>="medium"</p>
                        <p className="mb-1"><span className="text-yellow-400">/&gt;</span></p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);
