import React, { useState } from 'react';
import { Block } from './Block';
import { HeadingS, Caption } from './ui/Typography';
import { Icon } from './ui/Icon';
import { Button } from './ui/Button';
import { BlobCheckbox } from './BlobCheckbox';
import { BlobInput } from './BlobInput';
import { BlobNumber } from './BlobNumber';
import { BlobSlider } from './BlobSlider';
import { Select } from './ui/Select';


export const SettingsPanel: React.FC = () => {
  // State for all inputs
  const [material, setMaterial] = useState('Matte');
  const [cutMode, setCutMode] = useState('Die-Cut');
  const [proofing, setProofing] = useState('Digital');
  const [theme, setTheme] = useState('Cyberpunk');
  const [rushOrder, setRushOrder] = useState(false);
  const [complexity, setComplexity] = useState(75);
  const [quantity, setQuantity] = useState(50);

  return (
    <Block padding="p-8" className="h-full" data-component="settings-panel">
        <div className="flex items-center gap-4 mb-2">
            <div className="w-10 h-10 rounded-xl bg-pink-50 text-[var(--primary)] flex items-center justify-center text-xl shadow-sm border border-pink-100">
                <Icon name="fa-sliders-h" size="lg" aria-hidden="true" />
            </div>
            <div>
                <HeadingS className="mb-0">Pack Config</HeadingS>
            </div>
        </div>
        <Caption className="mb-8 block text-gray-400">Customize your monthly sticker drop</Caption>

        <div className="space-y-6">
            
            {/* 1. Material (Select) */}
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-gray-600 text-sm font-medium">
                    <Icon name="fa-layer-group" size="sm" className="text-gray-400 w-5 text-center" aria-hidden="true" />
                    Material Finish
                </div>
                <div className="w-40">
                    <Select
                        options={[
                            { value: 'Holographic', label: 'Holographic' },
                            { value: 'Glossy', label: 'Glossy' },
                            { value: 'Matte', label: 'Matte Vinyl' }
                        ]}
                        value={material}
                        onChange={setMaterial}
                        size="sm"
                        placeholder="Select material..."
                        className="text-right"
                    />
                </div>
            </div>

            {/* 2. Quantity (Number) */}
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-gray-600 text-sm font-medium">
                    <Icon name="fa-cubes" size="sm" className="text-gray-400 w-5 text-center" aria-hidden="true" />
                    Pack Quantity
                </div>
                <div>
                    <BlobNumber 
                        value={quantity} 
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        min={10}
                        max={1000}
                    />
                </div>
            </div>

            {/* 3. Cut Mode (Select) */}
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-gray-600 text-sm font-medium">
                    <Icon name="fa-cut" size="sm" className="text-gray-400 w-5 text-center" aria-hidden="true" />
                    Cut Mode
                </div>
                <div className="w-40">
                    <Select
                        options={[
                            { value: 'Die-Cut', label: 'Die-Cut' },
                            { value: 'Kiss-Cut', label: 'Kiss-Cut' }
                        ]}
                        value={cutMode}
                        onChange={setCutMode}
                        size="sm"
                        placeholder="Select cut..."
                    />
                </div>
            </div>

            {/* 4. Proofing (Select) */}
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-gray-600 text-sm font-medium">
                    <Icon name="fa-eye" size="sm" className="text-gray-400 w-5 text-center" aria-hidden="true" />
                    Proofing
                </div>
                <div className="w-40">
                    <Select
                        options={[
                            { value: 'Digital', label: 'Digital' },
                            { value: 'Physical', label: 'Physical' }
                        ]}
                        value={proofing}
                        onChange={setProofing}
                        size="sm"
                        placeholder="Select proofing..."
                    />
                </div>
            </div>

            {/* 5. Rush Order (Toggle) */}
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-gray-600 text-sm font-medium">
                    <Icon name="fa-bolt" size="sm" className="text-gray-400 w-5 text-center" aria-hidden="true" />
                    Rush Order
                </div>
                <BlobCheckbox 
                    label="" 
                    type="switch" 
                    checked={rushOrder} 
                    onChange={setRushOrder} 
                    className="p-0 hover:bg-transparent"
                />
            </div>

            {/* 6. Complexity (Slider) */}
            <div className="pt-2">
                <BlobSlider 
                    label="Complexity"
                    value={complexity} 
                    onChange={setComplexity} 
                />
            </div>

             {/* 7. Theme (Select) */}
             <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-gray-600 text-sm font-medium">
                    <Icon name="fa-gem" size="sm" className="text-gray-400 w-5 text-center" aria-hidden="true" />
                    Curated Theme
                </div>
                <div className="w-40">
                    <Select
                        options={[
                            { value: 'Cyberpunk', label: 'Cyberpunk' },
                            { value: 'Vaporwave', label: 'Vaporwave' },
                            { value: 'Cottagecore', label: 'Cottagecore' }
                        ]}
                        value={theme}
                        onChange={setTheme}
                        size="sm"
                        placeholder="Select theme..."
                    />
                </div>
            </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-gray-100 pt-6">
            <Button
                variant="ghost"
                size="sm"
                icon="fa-undo"
                iconPosition="left"
                className="text-gray-400 hover:text-gray-600 text-xs font-bold uppercase tracking-wider"
            >
                Reset
            </Button>
            <Button
                variant="default"
                size="md"
                className="bg-gray-900 text-white shadow-lg hover:shadow-xl px-6 py-3 rounded-full text-sm font-bold hover:scale-105 active:scale-95"
            >
                Save Config
            </Button>
        </div>
    </Block>
  );
};