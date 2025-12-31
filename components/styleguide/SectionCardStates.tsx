import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { CardBack } from '../CardBack';
import { ProductCard } from '../ProductCard';
import { Product } from '../../types';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { RippleButton } from '../RippleButton';

export const SectionCardStates: React.FC = () => {
  const [flipped, setFlipped] = useState(false);
  const [backVariant, setBackVariant] = useState<'details' | 'delete'>('details');

  const DEMO_PRODUCT: Product = { id: 'demo2', name: 'Pizza Slice', type: 'Toy • Kiss-Cut', price: 8.00, image: '🍕', isSaved: true, color: 'bg-transparent' };

  return (
    <section>
      <StyleGuideHeader number="14" title="Card States & Backsides" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
              <SubsectionHeader title="Utility Views" icon="fa-sync-alt" />
              
              <div className="bg-gray-50 rounded-[2.5rem] p-10 min-h-[500px] flex flex-col items-center justify-center relative perspective-1000 border border-gray-100 mb-6">
                   
                   {/* Flip Controls */}
                   <div className="absolute top-6 flex gap-2 z-20">
                       <RippleButton onClick={() => setFlipped(!flipped)} className="bg-white px-4 py-2 rounded-full text-[10px] font-bold uppercase shadow-sm border border-gray-100 text-gray-600 hover:text-[var(--primary)]">
                           {flipped ? 'Flip Front' : 'Flip Back'}
                       </RippleButton>
                       <div className="w-px h-8 bg-gray-200 mx-2"></div>
                       <RippleButton onClick={() => { setBackVariant('details'); if(!flipped) setFlipped(true); }} className={`px-3 py-2 rounded-full text-[10px] font-bold uppercase transition-colors ${backVariant === 'details' && flipped ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-white'}`}>
                           Details
                       </RippleButton>
                       <RippleButton onClick={() => { setBackVariant('delete'); if(!flipped) setFlipped(true); }} className={`px-3 py-2 rounded-full text-[10px] font-bold uppercase transition-colors ${backVariant === 'delete' && flipped ? 'bg-red-500 text-white' : 'text-gray-400 hover:bg-white'}`}>
                           Delete
                       </RippleButton>
                   </div>

                   {/* 3D Flip Container */}
                   <div className={`relative w-full max-w-[300px] aspect-[4/5] transition-all duration-700 transform-style-3d ${flipped ? 'rotate-y-180' : ''}`}>
                        
                        {/* Front */}
                        <div className="absolute inset-0 backface-hidden">
                             <ProductCard product={DEMO_PRODUCT} className="h-full w-full" />
                        </div>

                        {/* Back */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180">
                             <CardBack 
                                variant={backVariant} 
                                product={DEMO_PRODUCT} 
                                onClose={() => setFlipped(false)} 
                                onAction={() => console.log('Action')} 
                                className="h-full w-full"
                            />
                        </div>
                   </div>
              </div>
          </div>

          <div className="space-y-8">
               <SubsectionHeader title="Transition Mechanics" />
               <div className="space-y-6">
                   <UsageRule 
                        title="Preserve 3D" 
                        rule="The parent container uses 'transform-style: preserve-3d' to allow children to exist in 3D space. The flip is driven by a 180deg Y-axis rotation."
                   />
                   <UsageRule 
                        title="Backface Visibility" 
                        rule="Both front and back faces have 'backface-visibility: hidden'. This ensures crisp rendering during the rotation animation."
                        variant="pink"
                   />
                   <UsageRule 
                        title="Contextual Backsides" 
                        rule="The backside is a utility layer. It shares the same dimensions and border-radius as the front but strips away the marketing layer (image) to focus on data or confirmation."
                   />
               </div>
          </div>

      </div>
    </section>
  );
};