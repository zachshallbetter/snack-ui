import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { TextureOverlay } from '../../components/TextureOverlay';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

import { LabelBadge } from '../../components/LabelBadge';

export const SectionMedia: React.FC = () => {
  const [aspect, setAspect] = useState<'video' | 'square' | 'portrait'>('video');
  const [showOverlay, setShowOverlay] = useState(true);

  const aspectClass = aspect === 'video' ? 'aspect-video max-w-2xl' : aspect === 'square' ? 'aspect-square max-w-sm' : 'aspect-[3/4] max-w-sm';

  return (
  <section>
    <StyleGuideHeader number="19" title="Media Wrapper" />
    
    <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
             <SubsectionHeader title="Media Container Lab" icon="fa-play-circle" className="mb-0 border-none pb-0" />
             <div className="flex gap-2">
                 {(['video', 'square', 'portrait'] as const).map(a => (
                     <button key={a} onClick={() => setAspect(a)} className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase transition-colors ${aspect === a ? 'bg-[var(--primary)] text-white' : 'bg-gray-100 text-gray-500'}`}>
                         {a}
                     </button>
                 ))}
                 <div className="w-px h-6 bg-gray-200 mx-2"></div>
                 <button onClick={() => setShowOverlay(!showOverlay)} className={`w-8 h-6 rounded-full flex items-center justify-center transition-colors ${showOverlay ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-400'}`}>
                     <Icon name="fa-layer-group" size="xs" aria-hidden="true" />
                 </button>
             </div>
        </div>
        
        <div className="flex justify-center bg-gray-50 p-8 rounded-[var(--radius-2xl)] border border-gray-100 min-h-[500px] items-center transition-all duration-500">
            <div className={`w-full bg-black rounded-[var(--radius-xl)] relative shadow-2xl group cursor-pointer border-4 border-white outline outline-1 outline-gray-200 overflow-hidden transition-all duration-500 ${aspectClass}`}>
                
                {/* Overlay Layer */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 flex flex-col justify-end p-8 transition-opacity duration-500 ${showOverlay ? 'opacity-100' : 'opacity-0'}`}>
                    <LabelBadge variant="primary" className="mb-3">Tutorial</LabelBadge>
                    <h3 className="text-white font-black text-3xl tracking-tight leading-none mb-2">How to Peel Perfectly</h3>
                    <div className="w-16 h-1 bg-white/20 rounded-full mt-4 overflow-hidden">
                        <div className="w-1/2 h-full bg-[var(--primary)]"></div>
                    </div>
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-90 group-hover:scale-100">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-2xl">
                        <Icon name="fa-play" size="xl" className="text-white pl-1" aria-hidden="true" />
                    </div>
                </div>
                
                {/* Texture */}
                <TextureOverlay type="grain" opacity={0.3} />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pt-4">
            <UsageRule 
                title="Aspect Ratios" 
                rule="Standard media uses 16:9. Feature cards often use 4:5 or 1:1. All media containers must respect the global 40px border radius."
            />
            <UsageRule 
                title="Cinematic Overlay" 
                rule="Video thumbnails always have a gradient overlay for text legibility and a 'Grain' texture to simulate film stock. Toggle the overlay above to see the difference."
                variant="pink"
            />
        </div>
    </div>
  </section>
  );
};