
import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { Button } from '../../components/ui/Button';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { TextureOverlay } from '../../components/TextureOverlay';
import { ToggleGroup } from '../../components/ToggleGroup';

export const SectionBentoGrid: React.FC = () => {
  const [device, setDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [isDense, setIsDense] = useState(true);

  // Configuration for the visualizer
  const config = {
    mobile: { width: 'w-[320px]', cols: 'grid-cols-1', label: 'Mobile (1 Col)' },
    tablet: { width: 'w-[500px]', cols: 'grid-cols-2', label: 'Tablet (2 Col)' },
    desktop: { width: 'w-full', cols: 'grid-cols-4', label: 'Desktop (4 Col)' }
  };

  const current = config[device];

  // Abstract Bento Blocks
  // We use different span classes based on the device to simulate the responsive behavior
  const INITIAL_BLOCKS = [
      { id: 1, type: 'huge', label: 'Hero (2x2)', color: 'bg-pink-400', spans: 'col-span-1 md:col-span-2 row-span-1 md:row-span-2' },
      { id: 2, type: 'std', label: 'Item', color: 'bg-gray-800', spans: 'col-span-1 row-span-1' },
      { id: 3, type: 'tall', label: 'Tall (1x2)', color: 'bg-blue-400', spans: 'col-span-1 row-span-1 md:row-span-2' },
      { id: 4, type: 'wide', label: 'Wide (2x1)', color: 'bg-orange-400', spans: 'col-span-1 md:col-span-2 row-span-1' },
      { id: 5, type: 'std', label: 'Item', color: 'bg-gray-200 text-gray-500', spans: 'col-span-1 row-span-1' },
      { id: 6, type: 'std', label: 'Item', color: 'bg-gray-200 text-gray-500', spans: 'col-span-1 row-span-1' },
  ];

  const [blocks, setBlocks] = useState(INITIAL_BLOCKS);

  const shuffleBlocks = () => {
      setBlocks([...blocks].sort(() => Math.random() - 0.5));
  };

  return (
    <section>
        <StyleGuideHeader number="06" title="Bento Grid System" />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
            
            {/* LEFT: INTERACTIVE LAB */}
            <div className="xl:col-span-2">
                <SubsectionHeader title="Grid Laboratory" icon="fa-border-all" />
                
                <div className="bg-gray-100 rounded-[var(--radius-2xl)] p-8 border border-gray-200 min-h-[600px] max-h-[800px] flex flex-col relative overflow-hidden">
                    <TextureOverlay type="grid" opacity={0.05} />

                    {/* Controls */}
                    <div className="flex flex-col md:flex-row justify-between items-center mb-8 relative z-10 gap-4">
                        <ToggleGroup
                            options={[
                                { value: 'mobile', label: 'Mobile' },
                                { value: 'tablet', label: 'Tablet' },
                                { value: 'desktop', label: 'Desktop' }
                            ]}
                            value={device}
                            onChange={(val) => setDevice(val as 'mobile' | 'tablet' | 'desktop')}
                            variant="light"
                            size="sm"
                            blobColor="bg-gray-900"
                            className="bg-white p-1 rounded-full shadow-sm border border-gray-100"
                        />
                        
                        <div className="flex gap-2">
                            <button 
                                onClick={shuffleBlocks}
                                className="flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] border bg-white text-gray-500 border-gray-200 hover:text-gray-900 hover:border-gray-300"
                            >
                                <Icon name="fa-random" size="sm" aria-hidden="true" />
                                <span>Shuffle Layout</span>
                            </button>
                            <button 
                                onClick={() => setIsDense(!isDense)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] border ${isDense ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-white text-gray-400 border-gray-200'}`}
                            >
                                <Icon name="fa-compress-arrows-alt" size="sm" className={isDense ? 'text-blue-500' : 'text-gray-300'} aria-hidden="true" />
                                <span>Dense: {isDense ? 'ON' : 'OFF'}</span>
                            </button>
                        </div>
                    </div>

                    {/* The Grid Visualizer */}
                    <div className="flex-1 flex justify-center items-start overflow-y-auto overflow-x-hidden relative z-0">
                         <div 
                            className={`
                                grid gap-4 transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)]
                                ${current.width} ${current.cols}
                                ${isDense ? 'grid-flow-dense' : 'grid-flow-row'}
                            `}
                        >
                            {blocks.map((block) => (
                                <div 
                                    key={block.id}
                                    className={`
                                        rounded-3xl flex items-center justify-center shadow-sm relative group cursor-default transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)]
                                        ${block.color} ${device === 'mobile' ? 'col-span-1 row-span-1 aspect-[4/5]' : block.spans}
                                        ${block.type === 'std' ? 'aspect-square' : ''}
                                    `}
                                >
                                    <div className="text-center p-4">
                                        <span className={`block text-xs font-black uppercase tracking-wider mb-1 ${block.color.includes('gray-200') ? 'text-gray-500' : 'text-white'}`}>
                                            {block.label}
                                        </span>
                                        <span className={`text-[9px] font-mono opacity-60 ${block.color.includes('gray-200') ? 'text-gray-400' : 'text-white'}`}>
                                            {device === 'mobile' ? '1x1' : block.type}
                                        </span>
                                    </div>
                                </div>
                            ))}
                            
                            {/* Fillers to show dense packing effect */}
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={`fill-${i}`} className="bg-white/50 border border-gray-200/50 border-dashed rounded-3xl aspect-square flex items-center justify-center transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)]">
                                    <span className="text-[9px] font-mono text-gray-300">Slot</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT: RULES */}
            <div className="space-y-12">
                <div>
                    <SubsectionHeader title="Responsive Logic" />
                    <div className="space-y-6">
                        <UsageRule 
                            title="Mobile Collapse (1-Col)" 
                            rule="On screens < 768px, the grid collapses to a single column. All 'Huge', 'Wide', and 'Tall' cards revert to standard vertical aspect ratios to maintain feed rhythm."
                            variant="pink"
                        />
                        <UsageRule 
                            title="Tablet (2-Col)" 
                            rule="On tablets, the grid expands to 2 columns. 'Wide' cards become full-width (col-span-2). 'Huge' cards fill the viewport width."
                        />
                         <UsageRule 
                            title="Desktop (4-Col)" 
                            rule="On desktop, the full bento logic applies. Cards can span 2 columns or 2 rows freely."
                        />
                    </div>
                </div>

                <div>
                     <SubsectionHeader title="Dense Packing" />
                     <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100">
                        <h4 className="font-bold text-blue-900 text-[10px] uppercase tracking-wider mb-2">CSS Magic</h4>
                        <code className="block bg-white px-3 py-2 rounded-lg text-blue-600 text-[10px] font-mono mb-4 border border-blue-100">
                            grid-auto-flow: dense;
                        </code>
                        <p className="text-xs text-blue-800 leading-relaxed">
                            We use the <strong>dense</strong> packing algorithm. This allows smaller 1x1 items to visually backfill gaps created by larger 2x2 or 1x2 items, preventing awkward whitespace holes in the layout. <br/><br/><strong>Try shuffling the layout</strong> to see this in action.
                        </p>
                     </div>
                </div>
            </div>

        </div>
    </section>
  );
};
