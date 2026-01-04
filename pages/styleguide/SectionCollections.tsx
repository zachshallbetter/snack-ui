import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { CollectionCard } from '../../components/CollectionCard';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

export const SectionCollections: React.FC = () => {
  // Sample Data for Variety
  const SPACE_PACK = ['🪐', '🚀', '☄️', '👨‍🚀', '🌌'];
  const SUMMER_FIT = ['🧢', '👕', '🩳', '👟', '🕶️'];
  const RETRO_TECH = ['💾', '🕹️', '📺', '📻', '📼'];
  const SNACK_ATTACK = ['🍕', '🍟', '🥤', '🌭', '🍩'];
  const NATURE_WALK = ['🌿', '🍄', '🦋', '🌲', '🐞'];

  return (
    <section>
       <StyleGuideHeader number="13" title="Collections & Bundles" />
       
       <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
           
           {/* LEFT: GRID PREVIEW */}
           <div className="xl:col-span-2">
               <SubsectionHeader title="Collection Preview" icon="fa-th" className="mb-6" />

               {/* The Grid Container - Simulating a real layout */}
               <div className="bg-gray-50 rounded-[var(--radius-2xl)] p-6 md:p-8 border border-gray-200">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-min grid-flow-dense">
                        
                        {/* 1. Huge Feature - Dark Mode */}
                        <CollectionCard 
                            size="wide"
                            title="Cyber Week Bundle"
                            description="The ultimate sticker haul for tech enthusiasts. Limited edition holographic vinyls included."
                            items={RETRO_TECH}
                            theme="dark"
                        />

                        {/* 2. Tall - Space */}
                        <CollectionCard 
                            size="tall"
                            title="Galaxy Quest"
                            description="Explore the cosmos with these glow-in-the-dark celestial stickers."
                            items={SPACE_PACK}
                            theme="purple"
                        />

                        {/* 3. Standard - Mint */}
                        <CollectionCard 
                            size="standard"
                            title="Nature Walk"
                            items={NATURE_WALK}
                            theme="mint"
                            actionLabel="Go Wild"
                        />

                         {/* 4. Standard - Snacks */}
                        <CollectionCard 
                            size="standard"
                            title="Snack Attack"
                            items={SNACK_ATTACK}
                            theme="orange"
                        />
                        
                        {/* 5. Standard - Summer */}
                        <CollectionCard 
                            size="standard"
                            title="Summer fit"
                            items={SUMMER_FIT}
                            theme="blue"
                        />

                   </div>
               </div>
           </div>

           {/* RIGHT: RULES & ANATOMY */}
           <div className="space-y-12">
               
               <div>
                   <SubsectionHeader title="Depth & Physics" />
                   <div className="relative h-64 bg-white border border-gray-100 rounded-[var(--radius-xl)] overflow-hidden group mb-6 shadow-sm">
                        {/* Mini Anatomy View */}
                         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                             <div className="text-6xl filter drop-shadow-2xl grayscale opacity-30 group-hover:scale-110 transition-transform duration-700">📦</div>
                         </div>
                         <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur border border-gray-100 p-4 rounded-2xl shadow-sm">
                             <div className="flex gap-2 mb-2">
                                <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                                <span className="text-[10px] font-bold text-gray-400 uppercase">Glass Panel (Z-30)</span>
                             </div>
                             <div className="flex gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                <span className="text-[10px] font-bold text-gray-400 uppercase">Floating Items (Z-10)</span>
                             </div>
                         </div>
                   </div>
                   <UsageRule 
                        title="The 'Explosion' Effect"
                        rule="Items within a collection are stacked in the center. On hover, they disperse outward using a custom bezier curve to simulate a physical 'unpacking' motion."
                   />
               </div>

               <div className="space-y-6">
                   <SubsectionHeader title="Thematic Variations" />
                   
                   <div className="grid grid-cols-1 gap-4">
                       <div className="flex items-center gap-4 p-3 bg-gray-900 rounded-2xl text-white">
                           <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">🌑</div>
                           <div>
                               <div className="text-xs font-bold">Dark Theme</div>
                               <div className="text-[10px] text-gray-400">High contrast, grid texture</div>
                           </div>
                       </div>
                       <div className="flex items-center gap-4 p-3 bg-purple-50 rounded-2xl text-purple-900">
                           <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">🔮</div>
                           <div>
                               <div className="text-xs font-bold">Purple Theme</div>
                               <div className="text-[10px] text-purple-400">Gradient + Dots texture</div>
                           </div>
                       </div>
                        <div className="flex items-center gap-4 p-3 bg-orange-50 rounded-2xl text-orange-900">
                           <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">☀️</div>
                           <div>
                               <div className="text-xs font-bold">Orange Theme</div>
                               <div className="text-[10px] text-orange-400">Warm gradient + Paper texture</div>
                           </div>
                       </div>
                   </div>
               </div>

           </div>
       </div>
    </section>
  );
};