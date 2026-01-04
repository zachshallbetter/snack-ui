import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

import { Skeleton } from '../../components/Skeleton';
import { ProductCard } from '../../components/ProductCard';
import { Product } from '../../types';
import { BlobCheckbox } from '../../components/BlobCheckbox';

// Mock Product for Demo
const DEMO_PRODUCT: Product = { 
    id: 'opt1', name: 'Magic Star', type: 'Holographic', price: 5.00, image: '🌟', isSaved: false, color: 'bg-indigo-100' 
};

export const SectionLoading: React.FC = () => {
  // Skeleton State
  const [loading, setLoading] = useState(false);
  
  // Optimistic Lab State
  const [isOptimistic, setIsOptimistic] = useState(false);
  const [likeState, setLikeState] = useState<'idle' | 'loading' | 'liked'>('idle');
  
  const handleReload = () => {
      setLoading(true);
      setTimeout(() => setLoading(false), 2000);
  };

  const handleLike = () => {
      if (likeState === 'liked') {
          setLikeState('idle');
          return;
      }

      if (isOptimistic) {
          // Optimistic: Update immediately, then simulate request
          setLikeState('liked');
          // In a real app, we would revert if this promise failed
          // setTimeout(() => {}, 1000); 
      } else {
          // Pessimistic: Show loader, then update
          setLikeState('loading');
          setTimeout(() => {
              setLikeState('liked');
          }, 1000);
      }
  };

  return (
  <section>
    <StyleGuideHeader number="15" title="Feedback & Perception" />
    
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
        
        {/* LEFT: OPTIMISTIC UI LAB */}
        <div>
            <SubsectionHeader title="Latency Lab (Optimistic UI)" icon="fa-bolt" />
            
            <div className="bg-gray-900 text-white rounded-[var(--radius-xl)] p-8 min-h-[400px] border border-gray-800 shadow-2xl relative overflow-hidden flex flex-col items-center">
                 
                 {/* Lab Controls */}
                 <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
                     <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Experiment</span>
                     <div className="bg-white/10 backdrop-blur rounded-xl p-1 border border-white/10">
                         <BlobCheckbox 
                            type="switch" 
                            label="Enable Optimistic Mode" 
                            checked={isOptimistic} 
                            onChange={setIsOptimistic}
                            className="text-white hover:bg-white/5 pr-4"
                         />
                     </div>
                 </div>

                 {/* The Experiment Subject */}
                 <div className="flex-1 flex flex-col items-center justify-center relative z-10 mt-12">
                     <div className="relative group">
                         {/* Particle Burst Effect (Only on Optimistic Like) */}
                         <div className={`absolute inset-0 pointer-events-none transition-all duration-500 ${likeState === 'liked' && isOptimistic ? 'scale-150 opacity-100' : 'scale-50 opacity-0'}`}>
                             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full text-yellow-400 text-xl animate-bounce">✨</div>
                             <div className="absolute top-1/2 right-0 translate-x-full -translate-y-1/2 text-pink-400 text-xl animate-pulse">💖</div>
                             <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 text-blue-400 text-xl">🎉</div>
                         </div>

                         <button 
                            onClick={handleLike}
                            className={`w-24 h-24 rounded-[2rem] flex items-center justify-center text-5xl shadow-2xl transition-all duration-300
                                ${likeState === 'liked' 
                                    ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-pink-500/50 scale-110 rotate-12' 
                                    : 'bg-white text-gray-200 hover:text-gray-300 hover:scale-105'}
                            `}
                         >
                            {likeState === 'loading' ? (
                                <Icon name="fa-circle-notch" size="xl" className="animate-spin text-gray-400" aria-hidden="true" />
                            ) : (
                                <Icon name="fa-heart" size="xl" aria-hidden="true" />
                            )}
                         </button>
                     </div>
                     
                     <div className="mt-8 text-center space-y-2">
                         <div className={`text-xs font-bold uppercase tracking-widest transition-colors ${likeState === 'loading' ? 'text-blue-400' : likeState === 'liked' ? 'text-pink-400' : 'text-gray-600'}`}>
                             Status: {likeState.toUpperCase()}
                         </div>
                         <div className="text-[10px] text-gray-500 max-w-[200px]">
                             {isOptimistic 
                                ? "Feedback is instant. Network request happens in background." 
                                : "Feedback waits for network simulation (1000ms)."}
                         </div>
                     </div>
                 </div>

                 {/* Background Grid */}
                 <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
            </div>
        </div>

        {/* RIGHT: LOADING SKELETONS */}
        <div>
            <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-2">
                <SubsectionHeader title="Content Mapping (Skeletons)" icon="fa-shapes" className="mb-0 border-none pb-0" />
                <button 
                    onClick={handleReload} 
                    disabled={loading}
                    className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-gray-50 active:scale-95 disabled:opacity-50"
                >
                    {loading ? 'Simulating...' : 'Reload Content'}
                </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* 1. Actual Card */}
                <div className={`transition-opacity duration-500 ${loading ? 'opacity-50 grayscale blur-[1px]' : 'opacity-100'}`}>
                     <div className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-2 text-center">Loaded State</div>
                     <ProductCard product={DEMO_PRODUCT} />
                </div>

                {/* 2. Skeleton Card */}
                <div className={`transition-opacity duration-500 ${loading ? 'opacity-100' : 'opacity-40'}`}>
                    <div className="text-[9px] font-bold uppercase tracking-widest text-[var(--primary)] mb-2 text-center">Loading State</div>
                    <div className="w-full bg-white rounded-[var(--radius-xl)] p-[4px] shadow-sm flex flex-col h-full aspect-[4/5]">
                         <div className="w-full h-full rounded-[2.25rem] overflow-hidden bg-white border border-gray-50 relative p-4 flex flex-col">
                             {/* Image Area Skeleton */}
                             <Skeleton className="w-full aspect-[1/1] rounded-[var(--radius-md)] mb-4" />
                             
                             {/* Content Skeleton */}
                             <div className="px-2 space-y-3 mt-auto">
                                 <Skeleton width="40%" height="10px" />
                                 <Skeleton width="70%" height="20px" className="mb-4" />
                                 
                                 <div className="flex justify-between items-end mt-4">
                                     <div className="space-y-1">
                                         <Skeleton width="60px" height="16px" />
                                     </div>
                                     <Skeleton width="48px" height="48px" className="rounded-2xl" />
                                 </div>
                             </div>
                         </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 space-y-4">
                 <UsageRule 
                    title="Layout Matching" 
                    rule="Skeletons must perfectly match the dimensions and border-radius of the loaded component (40px radius) to prevent layout shift."
                    variant="pink"
                 />
                 <UsageRule 
                    title="Shimmer Direction" 
                    rule="The shimmer animation moves left-to-right to mimic reading direction, indicating activity."
                 />
            </div>
        </div>

    </div>
  </section>
  );
};