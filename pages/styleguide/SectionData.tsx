import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { Button } from '../../components/ui/Button';
import { OrderCard } from '../../components/OrderCard';
import { Order } from '../../types';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { TextureOverlay } from '../../components/TextureOverlay';
import { ToggleGroup } from '../../components/ToggleGroup';

export const SectionData: React.FC = () => {
  const [status, setStatus] = useState<'shipped' | 'delivered' | 'processing'>('shipped');
  const [items, setItems] = useState(4);

  const DEMO_ORDER: Order = { 
      id: 'ORD-8821', 
      status: status, 
      date: 'Oct 24, 2024', 
      items: items, 
      total: items * 12.50 
  };

  return (
    <section>
      <StyleGuideHeader number="17" title="Data Display (Row Ecology)" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
         {/* --- LEFT: LAB --- */}
         <div>
             <SubsectionHeader title="Row Lab" icon="fa-list-ul" />
             
             <div className="bg-white border border-gray-100 rounded-[var(--radius-xl)] p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden mb-6">
                 <TextureOverlay type="grid" opacity={0.05} />
                 
                 {/* Controls */}
                 <div className="flex gap-4 mb-8 relative z-10 justify-center">
                    <ToggleGroup
                        options={[
                            { value: 'processing', label: 'Processing' },
                            { value: 'shipped', label: 'Shipped' },
                            { value: 'delivered', label: 'Delivered' }
                        ]}
                        value={status}
                        onChange={(val) => setStatus(val as 'shipped' | 'delivered' | 'processing')}
                        variant="light"
                        size="sm"
                        className="bg-gray-100 p-1 rounded-full"
                    />
                    <div className="flex bg-gray-100 p-1 rounded-full items-center">
                         <Button onClick={() => setItems(Math.max(1, items - 1))} icon="fa-minus" size="xs" variant="ghost" className="w-6 h-6 text-gray-500 hover:bg-white rounded-full" aria-label="Decrease items" />
                         <span className="text-[9px] font-mono w-6 text-center">{items}</span>
                         <Button onClick={() => setItems(items + 1)} icon="fa-plus" size="xs" variant="ghost" className="w-6 h-6 text-gray-500 hover:bg-white rounded-full" aria-label="Increase items" />
                    </div>
                 </div>

                 <div className="relative z-10 transform transition-all duration-300">
                    <OrderCard order={DEMO_ORDER} />
                 </div>
             </div>
         </div>

         {/* --- RIGHT: RULES --- */}
         <div>
             <SubsectionHeader title="Data Principles" />
             <div className="space-y-6">
                 <UsageRule 
                    title="Status Coloring" 
                    rule="The status badge drives the semantic color of the row. The leading icon container shares the background color (e.g., Emerald-50 for Delivered) to create a visual anchor."
                 />
                 <UsageRule 
                    title="Texture" 
                    rule="Data cards use the 'Dots' texture at 10% opacity to denote structure and organization, differentiating them from interactive product cards."
                 />
                 <UsageRule 
                    title="Density" 
                    rule="Maintain spacious padding (32px). Data should feel like a physical ticket or receipt, not a spreadsheet row. Avoid dense lists."
                    variant="blue"
                 />
             </div>
         </div>
      </div>
    </section>
  );
};