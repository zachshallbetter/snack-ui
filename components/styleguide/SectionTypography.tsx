
import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { TypeRow, SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { Display, HeadingL, HeadingM, HeadingS, HeadingXS, Lead, Body, BodyStrong, Small, Caption, Label, Mono, Link, List, Blockquote } from '../Typography';
import { TextureOverlay } from '../TextureOverlay';
import { BlobSegmentedControl } from '../BlobSegmentedControl';
import { ManifestoBlock } from '../ManifestoBlock';
import { AtomicAnatomyBlock } from '../AtomicAnatomyBlock';
import { IconContainer } from '../IconContainer';

export const SectionTypography: React.FC = () => {
  // Type Kitchen State
  const [kitchenText, setKitchenText] = useState('Sticky!');
  const [kitchenSize, setKitchenSize] = useState(96);
  const [kitchenWeight, setKitchenWeight] = useState(900);
  const [kitchenMode, setKitchenMode] = useState('normal'); // normal, outline, glow

  return (
  <section>
    <StyleGuideHeader number="01" title="Typography" />
    
    {/* 1. THEORY & CONCEPTS */}
    <div className="mb-24">
        <SubsectionHeader title="Theory & Physics" icon="fa-atom" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                <IconContainer icon="fa-weight-hanging" variant="dark" className="mb-4" />
                <HeadingS className="mb-2">Die-Cut Weight</HeadingS>
                <Body className="text-sm text-gray-500">
                    We treat headings as physical objects cut from vinyl. They almost always use <strong>Black (900)</strong> weight to maximize surface area and impact, mimicking the thick, tactile nature of a physical sticker.
                </Body>
            </div>

            <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                <IconContainer icon="fa-compress-alt" variant="primary" className="mb-4" />
                <HeadingS className="mb-2">Adhesive Tracking</HeadingS>
                <Body className="text-sm text-gray-500">
                    Large text uses tight, negative letter-spacing (<strong>-0.025em</strong>). This "glues" characters together into a single, cohesive word-shape, improving the gestalt of headlines and labels.
                </Body>
            </div>

            <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                <IconContainer icon="fa-layer-group" variant="info" className="mb-4" />
                <HeadingS className="mb-2">Native Stack</HeadingS>
                <Body className="text-sm text-gray-500">
                    We utilize the native OS font stack. This ensures zero layout shift (CLS), instant rendering, and a UI that feels "at home" on any device, while our styling applies the brand personality.
                </Body>
            </div>
        </div>
    </div>
    
    {/* 2. DOCUMENTATION GRID */}
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 mb-24">
        
        {/* LEFT COLUMN: SCALE & HIERARCHY */}
        <div>
            <SubsectionHeader title="Scale & Hierarchy" icon="fa-layer-group" />
            <div className="space-y-10 mb-10">
                <TypeRow label="Display XL (H1)">
                    <div className="flex flex-col">
                        <Display>Tasty Stickers</Display>
                        <span className="text-[9px] font-mono text-gray-400 mt-2">text-5xl/7xl • black (900) • -0.025em</span>
                    </div>
                </TypeRow>
                <TypeRow label="Heading L (H2)">
                    <div className="flex flex-col">
                        <HeadingL>My Pantry</HeadingL>
                        <span className="text-[9px] font-mono text-gray-400 mt-2">text-3xl/4xl • black (900) • -0.025em</span>
                    </div>
                </TypeRow>
                <TypeRow label="Heading M (H3)">
                    <div className="flex flex-col">
                        <HeadingM>Your Order</HeadingM>
                        <span className="text-[9px] font-mono text-gray-400 mt-2">text-2xl • black (900) • -0.025em</span>
                    </div>
                </TypeRow>
                <TypeRow label="Heading S (H4)">
                    <div className="flex flex-col">
                        <HeadingS>Shipping Details</HeadingS>
                        <span className="text-[9px] font-mono text-gray-400 mt-2">text-lg/xl • black (900) • -0.015em</span>
                    </div>
                </TypeRow>
                <TypeRow label="Heading XS (H5)">
                    <div className="flex flex-col">
                        <HeadingXS>Order #8821</HeadingXS>
                        <span className="text-[9px] font-mono text-gray-400 mt-2">text-sm/base • black (900) • wide</span>
                    </div>
                </TypeRow>
            </div>
        </div>

        {/* RIGHT COLUMN: BODY & ROLES */}
        <div className="space-y-16">
            
            {/* Body Roles */}
            <div>
                <SubsectionHeader title="Body & UI Roles" icon="fa-paragraph" />
                <div className="space-y-8">
                    <TypeRow label="Lead / Intro">
                        <Lead>Sticker Snack delivers the freshest vinyls.</Lead>
                    </TypeRow>
                    <TypeRow label="Body">
                        <Body>
                            Our vinyls are die-cut with precision and packed with flavor. Standard body text is Gray-600 for optimal reading comfort on light backgrounds.
                        </Body>
                    </TypeRow>
                    <TypeRow label="Body Strong">
                        <BodyStrong>
                            Use Strong Body for emphasis within paragraphs or for standalone importance without changing size.
                        </BodyStrong>
                    </TypeRow>
                    <TypeRow label="Small / Secondary">
                        <Small>
                            Legal disclaimers, timestamps, and secondary metadata use Small text. It retains a relaxed line-height for legibility.
                        </Small>
                    </TypeRow>
                    <TypeRow label="Caption / Helper">
                        <Caption>
                            Figure 1. The standard sticker peel mechanism.
                        </Caption>
                    </TypeRow>
                    <TypeRow label="Label / Overline">
                        <Label>Toy • Kiss-Cut</Label>
                    </TypeRow>
                    <TypeRow label="Mono / Code">
                        <div>
                            <Body>
                                Use <Mono>Cmd + K</Mono> to open the command palette.
                            </Body>
                        </div>
                    </TypeRow>
                </div>
            </div>
        </div>
    </div>

    {/* 3. RICH CONTENT PRIMITIVES */}
    <div className="mb-24">
        <SubsectionHeader title="Rich Content Primitives" icon="fa-newspaper" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <ManifestoBlock className="h-full" />
            <AtomicAnatomyBlock />
        </div>
    </div>

    {/* 4. TYPE KITCHEN */}
    <div>
        <SubsectionHeader title="The Type Kitchen" icon="fa-blender" />
        
        <div className="bg-gray-900 text-white rounded-[3rem] p-2 border border-gray-800 shadow-2xl relative overflow-hidden flex flex-col group">
            
            {/* Canvas */}
            <div className="relative h-[400px] flex items-center justify-center overflow-hidden bg-gray-900 rounded-[2.5rem]">
                <TextureOverlay type="grid" opacity={0.1} />
                
                {/* Measuring Lines (Decoration) */}
                <div className="absolute top-8 left-0 w-full h-px bg-white/10"></div>
                <div className="absolute bottom-8 left-0 w-full h-px bg-white/10"></div>
                <div className="absolute left-8 top-0 h-full w-px bg-white/10"></div>
                <div className="absolute right-8 top-0 h-full w-px bg-white/10"></div>

                {/* The Text */}
                <div 
                    className="transition-all duration-300 text-center break-all max-w-[90%] leading-none relative z-10"
                    style={{
                        fontSize: `${kitchenSize}px`,
                        fontWeight: kitchenWeight,
                        textShadow: kitchenMode === 'glow' ? '0 0 40px rgba(255, 71, 133, 0.5)' : 'none',
                        color: kitchenMode === 'outline' ? 'transparent' : 'white',
                        WebkitTextStroke: kitchenMode === 'outline' ? '2px white' : 'none',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
                    }}
                >
                    {kitchenText || 'Type...'}
                </div>
            </div>

            {/* Controls Toolbar */}
            <div className="bg-gray-800 border-t border-white/5 p-6 rounded-b-[2.5rem] flex flex-col md:flex-row items-center gap-8 relative z-20">
                
                {/* Text Input */}
                <div className="flex-1 w-full">
                    <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Content</label>
                    <input 
                        type="text" 
                        value={kitchenText}
                        onChange={(e) => setKitchenText(e.target.value)}
                        className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white font-bold outline-none focus:border-[var(--primary)] transition-colors placeholder-gray-600 text-sm"
                        placeholder="Type something..."
                    />
                </div>

                {/* Sliders Group */}
                <div className="flex gap-8 w-full md:w-auto">
                    <div className="flex-1 md:w-48">
                        <label className="flex justify-between text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                            <span>Size</span>
                            <span className="text-white font-mono">{kitchenSize}px</span>
                        </label>
                        <input 
                            type="range" 
                            min="12" 
                            max="200" 
                            value={kitchenSize} 
                            onChange={(e) => setKitchenSize(Number(e.target.value))} 
                            className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]" 
                        />
                    </div>
                    <div className="flex-1 md:w-48">
                        <label className="flex justify-between text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                            <span>Weight</span>
                            <span className="text-white font-mono">{kitchenWeight}</span>
                        </label>
                        <input 
                            type="range" 
                            min="100" 
                            max="900" 
                            step="100" 
                            value={kitchenWeight} 
                            onChange={(e) => setKitchenWeight(Number(e.target.value))} 
                            className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]" 
                        />
                    </div>
                </div>

                {/* Mode Toggle */}
                <div className="w-full md:w-auto">
                    <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Render Mode</label>
                    <BlobSegmentedControl 
                        options={[
                            { label: 'Fill', value: 'normal' },
                            { label: 'Outline', value: 'outline' },
                            { label: 'Glow', value: 'glow' }
                        ]}
                        value={kitchenMode}
                        onChange={setKitchenMode}
                        hideSideBar
                        className="w-full"
                    />
                </div>
            </div>
        </div>

        {/* Typography Token Reference */}
        <div className="mt-16">
            <div className="bg-[var(--overlay)] p-6 rounded-[2rem] border border-gray-200">
                <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-4 flex items-center gap-2">
                    <i className="fas fa-code text-gray-400"></i>
                    Typography Tokens
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        { name: '--text-xs', value: '0.5625rem (9px)' },
                        { name: '--text-sm', value: '0.625rem (10px)' },
                        { name: '--text-base', value: '0.875rem (14px)' },
                        { name: '--text-lg', value: '1rem (16px)' },
                        { name: '--text-xl', value: '1.5rem (24px)' },
                        { name: '--text-2xl', value: '2.25rem (36px)' },
                        { name: '--text-3xl', value: '3rem (48px)' },
                        { name: '--text-4xl', value: '3.75rem (60px)' },
                    ].map((token, i) => (
                        <div key={i} className="bg-[var(--surface)] p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                            <code className="font-mono text-[9px] text-gray-600">{token.name}</code>
                            <span className="text-[9px] text-gray-400 ml-2">{token.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  </section>
  );
};
