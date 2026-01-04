
import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { TypeRow, SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { Display, HeadingL, HeadingM, HeadingS, HeadingXS, Lead, Body, BodyStrong, Small, Caption, Label, Mono, Link, List, Blockquote } from '../../components/ui/Typography';
import { Icon } from '../../components/ui/Icon';
import { Input } from '../../components/ui/Input';
import { Toggle } from '../../components/ui/Toggle';
import { Card } from '../../components/ui/Card';
import { TextureOverlay } from '../../components/TextureOverlay';
import { ManifestoBlock } from '../../components/ManifestoBlock';
import { AtomicAnatomyBlock } from '../../components/AtomicAnatomyBlock';
import { IconContainer } from '../../components/IconContainer';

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
            <Card variant="default" background="bg-gray-50" className="p-6">
                <IconContainer icon="fa-weight-hanging" variant="dark" className="mb-4" />
                <HeadingS className="mb-2">Die-Cut Weight</HeadingS>
                <Body className="text-sm text-gray-500">
                    We treat headings as physical objects cut from vinyl. They almost always use <strong>Black (900)</strong> weight to maximize surface area and impact, mimicking the thick, tactile nature of a physical sticker.
                </Body>
            </Card>

            <Card variant="default" background="bg-gray-50" className="p-6">
                <IconContainer icon="fa-compress-alt" variant="primary" className="mb-4" />
                <HeadingS className="mb-2">Adhesive Tracking</HeadingS>
                <Body className="text-sm text-gray-500">
                    Large text uses tight, negative letter-spacing (<strong>-0.025em</strong>). This "glues" characters together into a single, cohesive word-shape, improving the gestalt of headlines and labels.
                </Body>
            </Card>

            <Card variant="default" background="bg-gray-50" className="p-6">
                <IconContainer icon="fa-layer-group" variant="info" className="mb-4" />
                <HeadingS className="mb-2">Native Stack</HeadingS>
                <Body className="text-sm text-gray-500">
                    We utilize the native OS font stack. This ensures zero layout shift (CLS), instant rendering, and a UI that feels "at home" on any device, while our styling applies the brand personality.
                </Body>
            </Card>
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
        
        {/* Link, Blockquote, List Examples */}
        <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                    <HeadingS className="mb-3">Link</HeadingS>
                    <Body className="text-sm text-gray-600 mb-4">
                        Use links for navigation and interactive text. They feature a pink underline that transitions to the primary color on hover.
                    </Body>
                    <div className="space-y-2">
                        <div>
                            <Body>
                                Visit our <Link href="#">shop</Link> to browse the collection.
                            </Body>
                        </div>
                        <div>
                            <Body>
                                Learn more about <Link href="#">custom orders</Link> and pricing.
                            </Body>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                    <HeadingS className="mb-3">Blockquote</HeadingS>
                    <Body className="text-sm text-gray-600 mb-4">
                        Use blockquotes for testimonials, quotes, or highlighted content. Features a pink left border and subtle background.
                    </Body>
                    <Blockquote>
                        "These stickers are absolutely incredible. The quality is unmatched and they stick perfectly to any surface."
                    </Blockquote>
                </div>

                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                    <HeadingS className="mb-3">List</HeadingS>
                    <Body className="text-sm text-gray-600 mb-4">
                        Lists use pink markers and maintain comfortable spacing. Supports both ordered and unordered variants.
                    </Body>
                    <div className="space-y-4">
                        <List>
                            <li>Die-cut precision</li>
                            <li>Waterproof vinyl</li>
                            <li>UV resistant</li>
                        </List>
                        <List ordered>
                            <li>Choose your design</li>
                            <li>Select quantity</li>
                            <li>Place your order</li>
                        </List>
                    </div>
                </div>
            </div>
        </div>

        {/* Complex Examples */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <ManifestoBlock className="h-full" />
            <AtomicAnatomyBlock />
        </div>
    </div>

    {/* 4. TYPE KITCHEN */}
    <div>
        <SubsectionHeader title="The Type Kitchen" icon="fa-blender" />
        
        <div className="bg-gray-900 text-white rounded-[var(--radius-2xl)] p-2 border border-gray-800 shadow-2xl relative overflow-hidden flex flex-col group">
            
            {/* Canvas */}
            <div className="relative h-[400px] flex items-center justify-center overflow-hidden bg-gray-900 rounded-[var(--radius-xl)]">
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
                    <Label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Content</Label>
                    <Input
                        type="text"
                        value={kitchenText}
                        onChange={(e) => setKitchenText(e.target.value)}
                        variant="default"
                        size="md"
                        className="w-full bg-gray-900/50 border border-gray-700 text-white font-bold placeholder-gray-600"
                        placeholder="Type something..."
                    />
                </div>

                {/* Sliders Group */}
                <div className="flex gap-8 w-full md:w-auto">
                    <div className="flex-1 md:w-48">
                        <Label className="flex justify-between text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                            <span>Size</span>
                            <Mono className="text-white">{kitchenSize}px</Mono>
                        </Label>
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
                        <Label className="flex justify-between text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                            <span>Weight</span>
                            <Mono className="text-white">{kitchenWeight}</Mono>
                        </Label>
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
                    <Label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Render Mode</Label>
                    <div className="flex gap-2 bg-gray-800/80 border border-gray-700 rounded-xl p-1.5">
                        <Toggle
                            isActive={kitchenMode === 'normal'}
                            activeVariant="primary"
                            size="sm"
                            onClick={() => setKitchenMode('normal')}
                            className={`flex-1 ${kitchenMode === 'normal' ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-transparent text-gray-400 border-transparent'}`}
                        >
                            Fill
                        </Toggle>
                        <Toggle
                            isActive={kitchenMode === 'outline'}
                            activeVariant="primary"
                            size="sm"
                            onClick={() => setKitchenMode('outline')}
                            className={`flex-1 ${kitchenMode === 'outline' ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-transparent text-gray-400 border-transparent'}`}
                        >
                            Outline
                        </Toggle>
                        <Toggle
                            isActive={kitchenMode === 'glow'}
                            activeVariant="primary"
                            size="sm"
                            onClick={() => setKitchenMode('glow')}
                            className={`flex-1 ${kitchenMode === 'glow' ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-transparent text-gray-400 border-transparent'}`}
                        >
                            Glow
                        </Toggle>
                    </div>
                </div>
            </div>
        </div>

        {/* Typography Token Reference */}
        <div className="mt-16">
            <div className="bg-[var(--overlay)] p-6 rounded-[2rem] border border-gray-200">
                <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-6 flex items-center gap-2">
                    <Icon name="fa-code" size="sm" className="text-gray-400" aria-hidden="true" />
                    Typography Scale Reference
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {[
                        { component: 'Display', size: 'text-5xl/7xl', rem: '3rem / 4.5rem', px: '48px / 72px', weight: '900', tracking: '-0.025em' },
                        { component: 'HeadingL', size: 'text-3xl/4xl', rem: '1.875rem / 2.25rem', px: '30px / 36px', weight: '900', tracking: '-0.025em' },
                        { component: 'HeadingM', size: 'text-2xl', rem: '1.5rem', px: '24px', weight: '900', tracking: '-0.025em' },
                        { component: 'HeadingS', size: 'text-lg/xl', rem: '1.125rem / 1.25rem', px: '18px / 20px', weight: '900', tracking: '-0.015em' },
                        { component: 'HeadingXS', size: 'text-sm/base', rem: '0.875rem / 1rem', px: '14px / 16px', weight: '900', tracking: 'wide' },
                        { component: 'Lead', size: 'text-lg/xl', rem: '1.125rem / 1.25rem', px: '18px / 20px', weight: '500', tracking: 'normal' },
                        { component: 'Body', size: 'text-base', rem: '1rem', px: '16px', weight: '400', tracking: 'normal' },
                        { component: 'BodyStrong', size: 'text-base', rem: '1rem', px: '16px', weight: '700', tracking: 'normal' },
                        { component: 'Small', size: 'text-sm', rem: '0.875rem', px: '14px', weight: '400', tracking: 'normal' },
                        { component: 'Caption', size: 'text-xs', rem: '0.75rem', px: '12px', weight: '500', tracking: 'normal' },
                        { component: 'Label', size: 'text-[10px]', rem: '0.625rem', px: '10px', weight: '700', tracking: '0.15em' },
                        { component: 'Mono', size: 'text-[11px]', rem: '0.6875rem', px: '11px', weight: '500', tracking: 'normal' },
                    ].map((token, i) => (
                        <div key={i} className="bg-[var(--surface)] p-4 rounded-xl border border-gray-200">
                            <div className="font-bold text-gray-900 text-[10px] mb-2">{token.component}</div>
                            <div className="space-y-1 text-[9px] text-gray-600 font-mono">
                                <div><span className="text-gray-400">Size:</span> {token.size}</div>
                                <div><span className="text-gray-400">Rem:</span> {token.rem}</div>
                                <div><span className="text-gray-400">Px:</span> {token.px}</div>
                                <div><span className="text-gray-400">Weight:</span> {token.weight}</div>
                                <div><span className="text-gray-400">Tracking:</span> {token.tracking}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  </section>
  );
};
