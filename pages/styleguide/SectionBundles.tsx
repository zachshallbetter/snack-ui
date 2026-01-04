import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { StickerBundle, BundleItem } from '../../components/StickerBundle';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { TextureOverlay } from '../../components/TextureOverlay';

export const SectionBundles: React.FC = () => {
  
  const MYSTERY_PACK: BundleItem[] = [
      { id: '1', image: '👾', color: 'bg-purple-100', rotate: -2 },
      { id: '2', image: '🎮', color: 'bg-blue-100', rotate: 3 },
      { id: '3', image: '🕹️', color: 'bg-indigo-100', rotate: -4 },
      { id: '4', image: '💾', color: 'bg-pink-100', rotate: 2 },
      { id: '5', image: '📼', color: 'bg-yellow-100', rotate: 5 },
  ];

  const FRUIT_PACK: BundleItem[] = [
      { id: '1', image: '🍑', color: 'bg-orange-100', rotate: 4 },
      { id: '2', image: '🍌', color: 'bg-yellow-100', rotate: -3 },
      { id: '3', image: '🍒', color: 'bg-red-100', rotate: 2 },
      { id: '4', image: '🥝', color: 'bg-green-100', rotate: -5 },
  ];

  return (
    <section>
        <StyleGuideHeader number="13B" title="Stacks & Bundles" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* LEFT: THE SHOWCASE */}
            <div className="space-y-16">
                <div>
                    <SubsectionHeader title="Interactive Stack" icon="fa-layer-group" />
                    <div className="bg-gray-50 rounded-[var(--radius-2xl)] p-12 border border-gray-100 flex justify-center items-center min-h-[500px] relative overflow-hidden">
                        <TextureOverlay type="dots" opacity={0.1} />
                        
                        <div className="w-64 relative z-10">
                            <StickerBundle 
                                title="Retro Gaming Pack" 
                                price="$18.00" 
                                count={5} 
                                items={MYSTERY_PACK} 
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT: VARIATIONS & RULES */}
            <div className="space-y-12">
                <div>
                    <SubsectionHeader title="Compact Variations" />
                    <div className="bg-white border border-gray-100 rounded-[var(--radius-xl)] p-8 shadow-sm flex flex-col items-center justify-center mb-8">
                        <div className="w-48">
                            <StickerBundle 
                                title="Tutti Frutti" 
                                price="$12.00" 
                                count={4} 
                                items={FRUIT_PACK} 
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <UsageRule 
                        title="The 'Dealer' Interaction"
                        rule="Unlike the 'Explosion' used in Collections, Bundles use a 'Fan' interaction. Hovering simulates fanning a hand of playing cards to peek at the contents."
                    />
                    <UsageRule 
                        title="Cycle Logic"
                        rule="Clicking the stack triggers a 'deal' animation where the top card flies off and tucks under the bottom. This allows infinite cycling without leaving the view."
                        variant="blue"
                    />
                    <UsageRule 
                        title="Performance Note"
                        rule="The stack is limited to rendering the top 5 items for DOM performance. CSS transforms are used exclusively for the fan animation to ensure 60fps on mobile."
                        code="transform-style: preserve-3d"
                    />
                </div>
            </div>
        </div>
    </section>
  );
};
