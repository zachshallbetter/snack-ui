import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { FloatingControls } from '../../components/FloatingControls';
import { FilterMode } from '../../types';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

const ControlsDemo: React.FC<{ variant: 'mobile' | 'desktop' }> = ({ variant }) => {
    const [filterMode, setFilterMode] = useState<FilterMode>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [cartCount, setCartCount] = useState(3);

    // Transform trick to trap 'fixed' children
    return (
        <div className="relative h-[240px] w-full transform translate-z-0 rounded-3xl bg-gray-50/50 border border-dashed border-gray-200 overflow-visible">
             <FloatingControls
                onResetKey={() => {}}
                onClearPantry={() => {}}
                onDeliveries={() => {}}
                onStyleGuide={() => {}}
                videoEnabled={false}
                onToggleVideo={() => {}}
                filterMode={filterMode}
                onSetFilter={setFilterMode}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                cartCount={cartCount}
                onOpenCart={() => setCartCount(c => c + 1)}
                variant={variant}
            />
        </div>
    );
}

export const SectionNavigation: React.FC = () => (
  <section>
    <StyleGuideHeader number="16" title="Navigation Controls" />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Desktop Demo */}
        <div>
            <SubsectionHeader title="Desktop Dock" icon="fa-desktop" />
            <ControlsDemo variant="desktop" />
            <div className="mt-6">
                <UsageRule 
                    title="Top-Right Placement" 
                    rule="On desktop, the dock floats in the top-right corner to align with typical user profile / cart expectations. The search bar is collapsed by default to save space."
                />
            </div>
        </div>

        {/* Mobile Demo */}
        <div>
            <SubsectionHeader title="Mobile Dock" icon="fa-mobile-alt" />
            <div className="max-w-[400px] mx-auto w-full">
                <ControlsDemo variant="mobile" />
            </div>
            <div className="mt-6">
                 <UsageRule 
                    title="Thumb-Zone Friendly" 
                    rule="On mobile, the dock moves to the bottom of the screen for easy thumb access. The bar unifies into a single fluid container."
                />
            </div>
        </div>
    </div>

    <div className="mt-12 bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start gap-4">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 shrink-0">
            <Icon name="fa-magic" size="md" aria-hidden="true" />
        </div>
        <div>
            <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-2">Liquid Interaction</h4>
            <p className="text-sm text-blue-800 leading-relaxed">
                The active state indicator uses a custom SVG Gooey Filter to simulate liquid surface tension. When switching tabs, the indicator 'stretches' and snaps to the new position. This works best on the light background of the dock.
            </p>
        </div>
    </div>
  </section>
);