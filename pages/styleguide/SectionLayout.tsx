import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { PageHeader } from '../../components/PageHeader';
import { HeadingL, HeadingM, Body, Label, Lead } from '../../components/ui/Typography';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { Block } from '../../components/Block';
import { ColorSwatchButton } from '../../components/ColorSwatchButton';

export const SectionLayout: React.FC = () => {
    const [theme, setTheme] = useState<'pink' | 'orange' | 'blue' | 'purple'>('pink');

    return (
        <section>
            <StyleGuideHeader number="20" title="Layout & Headers" />

            <div className="space-y-16">
                
                {/* 1. Page Header (H1) */}
                <div>
                    <SubsectionHeader title="Page Header (H1)" icon="fa-heading" />
                    
                    <div className="mb-6 flex gap-2">
                        {(['pink', 'orange', 'blue', 'purple'] as const).map(c => {
                            const colorMap = {
                                pink: '#E91E63',
                                orange: '#FF5722',
                                blue: '#00BCD4',
                                purple: '#9C27B0',
                            };
                            return (
                                <ColorSwatchButton
                                    key={c}
                                    color={colorMap[c]}
                                    isActive={theme === c}
                                    size="sm"
                                    onClick={() => setTheme(c)}
                                />
                            );
                        })}
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
                         {/* Interactive Variant */}
                         <div className="bg-white border border-gray-100 rounded-[var(--radius-xl)] p-8 shadow-[var(--shadow-1)] transition-all duration-500">
                             <PageHeader 
                                section="Personal Workspace" 
                                title="My Pantry" 
                                count={2} 
                                countLabel="Fresh Stickers"
                                colorTheme={theme}
                                className="mb-0"
                            />
                         </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <UsageRule 
                            title="Structure" 
                            rule="The Page Header establishes context. It is the first element on any major view. It combines a small uppercase Label (context), a Display Title (H1), and a Color Bar indicating the section theme."
                        />
                         <UsageRule 
                            title="Theme Prop" 
                            rule="Accepts a 'colorTheme' prop which cascades to the label color, underline bar, and badge text. Try the swatches above."
                            code='<PageHeader colorTheme="..." />'
                        />
                    </div>
                </div>

                {/* 2. Content Sections (H2 & H3) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    
                    {/* H2 Layout */}
                    <div>
                        <SubsectionHeader title="Section Header (H2)" />
                        <Block padding="p-8" className="mb-6">
                            <HeadingL className="mb-4">Recent Orders</HeadingL>
                            <Lead className="mb-4">Your past sticker hauls and deliveries.</Lead>
                            <div className="h-px bg-gray-100 w-full mb-4"></div>
                            <Body>
                                This layout is used to delineate major content areas within a page. H2s are often paired with a Lead paragraph to provide context before the main content blocks.
                            </Body>
                        </Block>
                        <UsageRule 
                            title="Usage" 
                            rule="Use <HeadingL> for section titles. Keep them short and punchy. Always follow with a <Lead> or content block." 
                        />
                    </div>

                    {/* H3 Layout */}
                    <div>
                        <SubsectionHeader title="Card Header (H3)" />
                        <Block padding="p-8" className="mb-6">
                            <div className="flex items-center justify-between mb-4">
                                <HeadingM>Order #4421</HeadingM>
                                <Label className="text-emerald-500 bg-emerald-50 px-2 py-1 rounded">Delivered</Label>
                            </div>
                            <Body className="text-sm text-gray-500 mb-4">
                                4 items • Total: $24.00
                            </Body>
                            <div className="flex gap-2">
                                <div className="w-8 h-8 rounded-full bg-gray-100"></div>
                                <div className="w-8 h-8 rounded-full bg-gray-100"></div>
                            </div>
                        </Block>
                         <UsageRule 
                            title="Usage" 
                            rule="Use <HeadingM> inside cards or widgets. They are tighter and often paired with an uppercase status label or metadata." 
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}