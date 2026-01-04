import React from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { Block } from '../../components/Block';

import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

export const SectionBranding: React.FC = () => (
  <section className="block">
      <StyleGuideHeader number="03" title="Logo & Branding" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* LOGOMARK */}
          <div>
            <SubsectionHeader title="Logomark & Motion" icon="fa-shapes" />
            
            {/* Main Interactive Logo */}
            <Block className="items-center justify-center min-h-[320px] mb-8 relative overflow-hidden group !shadow-none" padding="p-0">
                {/* Motion Pattern Background */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="relative z-10 flex flex-col items-center gap-6">
                    <div className="relative group/logo cursor-pointer">
                        <div className="absolute inset-0 bg-pink-300 rounded-[2rem] blur-xl opacity-20 group-hover/logo:opacity-40 transition-opacity duration-500 animate-pulse"></div>
                        <button 
                           
                            className="w-32 h-32 bg-[var(--primary)] rounded-[2rem] flex items-center justify-center text-white text-6xl shadow-[0_20px_50px_-12px_rgba(255,71,133,0.4)] border-0 border-transparent ring-0 outline-none hover:scale-110 hover:rotate-6 active:scale-95 active:rotate-0 transition-all duration-500 ease-out transform-gpu backface-hidden"
                        >
                            <Icon name="fa-cookie-bite" size="3xl" aria-hidden="true" />
                        </button>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest bg-white/50 px-2 py-1 rounded backdrop-blur-sm">Hover for Motion</span>
                </div>
            </Block>

            <div className="grid grid-cols-3 gap-4">
                <div className="aspect-square bg-gray-900 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg hover:shadow-xl transition-shadow transform-gpu">
                    <Icon name="fa-cookie-bite" size="xl" aria-hidden="true" />
                </div>
                <div className="aspect-square bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-[var(--primary)] text-3xl shadow-sm hover:shadow-md transition-shadow transform-gpu">
                    <Icon name="fa-cookie-bite" size="xl" aria-hidden="true" />
                </div>
                <div className="aspect-square bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg hover:shadow-xl transition-shadow transform-gpu">
                    <Icon name="fa-cookie-bite" size="xl" aria-hidden="true" />
                </div>
            </div>
            <div className="mt-4 flex justify-between text-[9px] font-mono text-gray-400 px-1">
                <span>Dark Mode</span>
                <span>Standard</span>
                <span>Gradient</span>
            </div>
          </div>

          {/* WORDMARK */}
          <div>
            <SubsectionHeader title="Wordmark" icon="fa-font" />
            
            {/* Detailed Lockup Visualization */}
            <Block className="justify-center min-h-[220px] mb-8 relative" padding="p-12">
                 <div className="absolute top-4 right-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                    <span className="text-[9px] font-mono text-gray-400 uppercase">Clearspace</span>
                 </div>

                 <div className="relative flex items-center gap-6 p-4 border border-dashed border-blue-200 rounded-xl bg-blue-50/30">
                    {/* Clearspace Indicators */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-blue-400 bg-white px-1">x</div>
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-blue-400 bg-white px-1">x</div>
                    <div className="absolute top-1/2 -left-3 -translate-y-1/2 text-[9px] font-mono text-blue-400 bg-white px-1">x</div>
                    <div className="absolute top-1/2 -right-3 -translate-y-1/2 text-[9px] font-mono text-blue-400 bg-white px-1">x</div>

                    {/* Logo */}
                    <div className="w-12 h-12 bg-[var(--primary)] rounded-xl flex items-center justify-center text-white text-2xl shadow-sm relative z-10">
                         <Icon name="fa-cookie-bite" size="lg" aria-hidden="true" />
                    </div>
                    {/* Wordmark */}
                    <div className="flex flex-col relative z-10">
                        <span className="font-black text-3xl tracking-tight text-gray-900 leading-none">Sticker Snack</span>
                    </div>
                </div>
                
                <div className="mt-6 text-center">
                    <p className="text-[10px] font-mono text-gray-400">x = height of 'S'</p>
                </div>
            </Block>
            
            <div className="space-y-6">
                <UsageRule 
                    title="Lockup Configuration" 
                    rule="The logomark sits to the left. The gap between mark and type is fixed at space-6 (24px). Vertical alignment is centered."
                />
                
                <div className="grid grid-cols-2 gap-6">
                    <UsageRule 
                        title="Clearspace" 
                        rule="Maintain 1x height clearspace on all sides. No elements should breach this dashed boundary."
                        variant="blue"
                    />
                     <UsageRule 
                        title="Typeface" 
                        rule="The wordmark uses the System Font Stack in 'Black' weight with tight tracking (-0.025em) to bond the characters."
                        variant="default"
                    />
                </div>
            </div>
          </div>
      </div>
  </section>
);