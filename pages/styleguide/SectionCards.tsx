import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { ProductCard } from '../../components/ProductCard';
import { Product } from '../../types';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { TextureOverlay } from '../../components/TextureOverlay';
import { ToggleGroup } from '../../components/ToggleGroup';
import { InteractionItem } from '../../components/InteractionItem';
import { ResetButton } from '../../components/ResetButton';
import { InfoCard } from '../../components/InfoCard';

export const SectionCards: React.FC = () => {
  const [mode, setMode] = useState('standard'); // 'standard', 'saved', 'added', 'shipped', 'sale'
  const [demoCount, setDemoCount] = useState(0); // Local state for the lab demo

  // Map modes to vibrant background colors and states
  // Using globally defined CSS variables for strict consistency
  const getProductState = (mode: string) => {
      switch(mode) {
          case 'saved': return { color: 'bg-[var(--banana)]', isSaved: true }; // Banana
          case 'added': return { color: 'bg-[var(--cyan)]', isSaved: false }; // Cyan
          case 'shipped': return { color: 'bg-[var(--lime)]', isSaved: false }; // Lime
          case 'sale': return { color: 'bg-gray-50', isSaved: false, salePrice: 9.50 };
          default: return { color: 'bg-gray-50', isSaved: false };
      }
  };

  const stateConfig = getProductState(mode);
  
  const DEMO_PRODUCT: Product = { 
      id: 'demo1', 
      name: 'Cosmic Donut', 
      type: 'Holographic • Die-Cut', 
      price: 12.00, 
      salePrice: stateConfig.salePrice,
      image: '🍩', 
      isSaved: stateConfig.isSaved, 
      color: stateConfig.color
  };

  return (
    <section>
       <StyleGuideHeader number="12" title="Components & Cards" />
       
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* --- LEFT: INTERACTIVE LAB --- */}
          <div>
              <SubsectionHeader title="Product Card Lab" icon="fa-box-open" />
              
              <div className="rounded-[var(--radius-xl)] p-10 min-h-[500px] flex flex-col items-center mb-8 relative overflow-visible">
                   
                   {/* Goopy Controls - Now positioned with flex for safety */}
                   <div className="z-20 w-auto max-w-full mb-12 overflow-x-auto no-scrollbar px-4">
                       <ToggleGroup 
                           options={[
                               { label: 'Standard', value: 'standard' },
                               { label: 'Saved', value: 'saved' },
                               { label: 'Added', value: 'added' },
                               { label: 'Shipped', value: 'shipped' },
                               { label: 'Sale', value: 'sale' }
                           ]}
                           value={mode}
                           onChange={setMode}
                           className="bg-white/80 backdrop-blur shadow-sm rounded-full min-w-[320px]"
                           hideSideBar={true}
                       />
                   </div>

                   {/* The Subject */}
                   <div className="w-full max-w-[400px] aspect-[4/5] relative z-10 transition-all duration-500 overflow-visible" style={{ padding: '30px', margin: '-30px' }}>
                        <ProductCard 
                            product={DEMO_PRODUCT} 
                            displayMode={mode === 'sale' ? 'sale' : 'standard'}
                            className="h-full"
                            onToggleSave={() => setMode(mode === 'saved' ? 'standard' : 'saved')}
                            onAddToCart={() => setDemoCount(prev => prev + 1)}
                            cartQuantity={demoCount}
                        />
                   </div>
                   
                   <div className="mt-8 text-center">
                       <ResetButton onClick={() => setDemoCount(0)}>Reset Cart Count</ResetButton>
                   </div>
              </div>
          </div>

          {/* --- RIGHT: ANATOMY & RULES --- */}
          <div className="space-y-8">
              <SubsectionHeader title="Anatomy & Behavior" />
              
              <div className="space-y-6">
                  <UsageRule 
                    title="Accessible Actions" 
                    rule="Primary actions (Add to Cart) and secondary actions (Save) are always visible. We avoid hiding core functionality behind hover interactions."
                    variant="emerald"
                  />
                  <UsageRule 
                    title="Multi-Add Feedback" 
                    rule="Clicking the Add button triggers a physical 'punch' animation and emits a floating particle (+1). The card itself updates a quantity indicator badge instantly."
                  />
                  
                  <InfoCard title="Interaction Model" className="mt-4">
                      <div className="space-y-3">
                           <InteractionItem icon="fa-hand-pointer" label="Hover" description="Slight lift (-Y) and rotation" />
                           <InteractionItem icon="fa-mouse-pointer" label="Click Image" description="Toggle size (S/M/L)" />
                           <InteractionItem icon="fa-shopping-bag" label="Add" description="Adds selected size variant" />
                      </div>
                  </InfoCard>
              </div>
          </div>

       </div>
    </section>
  );
};
