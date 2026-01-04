
import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { Button } from '../../components/ui/Button';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

import { ActionButton } from '../../components/ActionButton';
import { ToggleGroup } from '../../components/ToggleGroup';
import { BlobInput } from '../../components/BlobInput';
import { TextureOverlay } from '../../components/TextureOverlay';
import { HeadingL, HeadingS, Body, Label } from '../../components/ui/Typography';

export const SectionModals: React.FC = () => {
  const [modalType, setModalType] = useState<'alert' | 'form' | 'sheet'>('alert');
  const [backdrop, setBackdrop] = useState<'blur' | 'dim'>('blur');
  const [isOpen, setIsOpen] = useState(true);
  
  // Product Modal State
  const [viewMode, setViewMode] = useState('sticker');
  const [cutType, setCutType] = useState('die');

  // Re-trigger animation on type change
  React.useEffect(() => {
      setIsOpen(false);
      setTimeout(() => setIsOpen(true), 200);
  }, [modalType]);

  return (
    <section>
      <StyleGuideHeader number="14B" title="Modals & Overlays" />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 mb-24">
        
        {/* LEFT: THE MODAL LAB */}
        <div>
            <SubsectionHeader title="Modal Laboratory" icon="fa-window-maximize" />
            
            {/* Simulation Viewport */}
            <div className="bg-gray-100 rounded-[var(--radius-2xl)] border border-gray-200 h-[700px] relative overflow-hidden flex flex-col shadow-inner group selection:bg-pink-200">
                <TextureOverlay type="grid" opacity={0.05} />
                
                {/* Simulated App Background Content */}
                <div 
                    className="absolute inset-0 p-6 opacity-60 pointer-events-none flex flex-col gap-4 scale-100 origin-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]" 
                    style={{ 
                        transform: isOpen ? 'scale(0.92) translateY(10px)' : 'scale(1) translateY(0)',
                        filter: isOpen ? 'blur(2px)' : 'none'
                    }}
                >
                    {/* Fake Header */}
                    <div className="h-16 w-full flex items-center justify-between mb-2">
                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                        <div className="w-24 h-4 bg-gray-200 rounded-full"></div>
                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    </div>
                    
                    {/* Fake Feed */}
                    <div className="h-48 bg-white rounded-[2rem] w-full shadow-sm relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50"></div>
                    </div>
                    <div className="flex gap-4">
                        <div className="h-40 bg-white rounded-[2rem] flex-1 shadow-sm"></div>
                        <div className="h-40 bg-white rounded-[2rem] flex-1 shadow-sm"></div>
                    </div>
                    <div className="h-32 bg-white rounded-[2rem] w-full shadow-sm"></div>
                    <div className="h-32 bg-white rounded-[2rem] w-full shadow-sm"></div>
                </div>

                {/* The Modal System */}
                <div className={`absolute inset-0 z-20 flex items-center justify-center transition-all duration-500 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                    
                    {/* Backdrop */}
                    <div 
                        onClick={() => setIsOpen(false)}
                        className={`absolute inset-0 transition-all duration-700 ${backdrop === 'blur' ? 'bg-white/60 backdrop-blur-md' : 'bg-black/40 backdrop-blur-sm'}`}
                    ></div>

                    {/* Modal Container */}
                    <div 
                        className={`
                            relative bg-white shadow-2xl transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1)
                            flex flex-col overflow-hidden border border-gray-100
                            ${modalType === 'sheet' 
                                ? 'w-full h-[90%] mt-auto rounded-t-[2.5rem] rounded-b-none translate-y-0' 
                                : 'w-[85%] max-w-sm rounded-[var(--radius-xl)]'}
                            ${!isOpen ? (modalType === 'sheet' ? 'translate-y-full' : 'scale-90 opacity-0 translate-y-8') : ''}
                        `}
                    >
                        {/* Modal Content Switcher */}
                        {modalType === 'alert' && (
                            <div className="p-8 text-center">
                                <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[var(--radius-md)] flex items-center justify-center text-3xl mb-6 mx-auto shadow-sm border border-red-100 animate-[bounce_0.5s_ease-out]">
                                    <Icon name="fa-trash-alt" size="xl" aria-hidden="true" />
                                </div>
                                <HeadingS className="mb-2">Delete Collection?</HeadingS>
                                <Body className="text-sm mb-8 text-gray-500">
                                    This action cannot be undone. All stickers in this collection will be lost in the void forever.
                                </Body>
                                <div className="grid grid-cols-2 gap-3">
                                    <button onClick={() => setIsOpen(false)} className="py-4 bg-white border border-gray-200 text-gray-600 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-gray-50">
                                        Cancel
                                    </button>
                                    <button onClick={() => setIsOpen(false)} className="py-4 bg-red-500 text-white rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-red-200 hover:bg-red-600">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        )}

                        {modalType === 'form' && (
                            <div className="p-8">
                                <div className="flex justify-between items-center mb-8">
                                    <HeadingS className="mb-0">Edit Profile</HeadingS>
                                    <ActionButton action="close" onClick={() => setIsOpen(false)} className="bg-gray-50 hover:bg-gray-100" />
                                </div>
                                <div className="space-y-6 mb-8">
                                    <BlobInput label="Display Name" defaultValue="Sticker Fan" icon="fa-user" />
                                    <BlobInput label="Bio" defaultValue="I love stickers!" icon="fa-pen" />
                                </div>
                                <button onClick={() => setIsOpen(false)} className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.98]">
                                    Save Changes
                                </button>
                            </div>
                        )}

                        {modalType === 'sheet' && (
                            <div className="flex flex-col h-full">
                                {/* Sheet Handle */}
                                <div className="w-full flex justify-center pt-4 pb-2 cursor-grab active:cursor-grabbing">
                                    <div className="w-12 h-1.5 bg-gray-200 rounded-full"></div>
                                </div>
                                
                                <div className="flex-1 overflow-y-auto p-8 pt-4">
                                    <div className="aspect-video bg-gray-100 rounded-3xl mb-8 relative overflow-hidden shadow-inner">
                                        <TextureOverlay type="dots" opacity={0.2} />
                                        <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-50">🖼️</div>
                                    </div>
                                    <HeadingS className="mb-2">Sheet Modal</HeadingS>
                                    <Body className="text-gray-500 mb-8 leading-relaxed">
                                        Sheet modals are anchored to the bottom of the viewport. They are ideal for mobile drill-downs or details that don't require full context switching.
                                    </Body>
                                    <div className="space-y-4">
                                        {[1,2,3].map(i => (
                                            <div key={i} className="h-20 bg-gray-50 rounded-3xl w-full flex items-center px-6 gap-4">
                                                <div className="w-10 h-10 rounded-full bg-white shadow-sm"></div>
                                                <div className="w-24 h-3 bg-gray-200 rounded-full"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-6 pb-8 border-t border-gray-100 bg-white">
                                    <button onClick={() => setIsOpen(false)} className="w-full py-4 bg-[var(--primary)] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-pink-200 hover:brightness-110 active:scale-95">
                                        Got It
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Lab Controls (Floating at TOP to avoid Sheet overlap) */}
                <div className="absolute top-6 left-6 right-6 flex justify-between items-start z-30 pointer-events-none">
                    <div className="pointer-events-auto bg-white/80 backdrop-blur-md p-1 rounded-[1.2rem] shadow-lg border border-white/50 w-auto min-w-[200px]">
                        <ToggleGroup 
                            options={[
                                { label: 'Alert', value: 'alert' },
                                { label: 'Form', value: 'form' },
                                { label: 'Sheet', value: 'sheet' }
                            ]}
                            value={modalType}
                            onChange={(v) => setModalType(v)}
                            size="sm"
                            hideSideBar
                            variant="glass" // Use glass variant to blend with the container
                        />
                    </div>
                    
                    <div className="pointer-events-auto ml-4">
                        <button 
                            onClick={() => setIsOpen(!isOpen)}
                            className={`w-12 h-12 rounded-full shadow-xl flex items-center justify-center text-lg hover:scale-110 transition-transform ${isOpen ? 'bg-white text-gray-900' : 'bg-gray-900 text-white'}`}
                        >
                            <Icon name={isOpen ? 'fa-eye-slash' : 'fa-eye'} size="lg" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* RIGHT: DOCUMENTATION */}
        <div className="space-y-12">
            
            {/* Subsection 1: Anatomy */}
            <div>
                <SubsectionHeader title="Anatomy & Physics" />
                <div className="space-y-6">
                    <UsageRule 
                        title="The 'Squish' Scale"
                        rule="When a modal opens, the background content scales down (scale-92) and pushes back (blur), creating depth and focus on the active overlay."
                        variant="pink"
                    />
                    <UsageRule 
                        title="Border Radius"
                        rule="Modals strictly adhere to the 40px (rounded-[var(--radius-xl)]) corner radius. This large radius distinguishes them as 'overlay' surfaces distinct from the base UI."
                    />
                    <UsageRule 
                        title="Backdrop Filter"
                        rule="We prefer a blurred backdrop (backdrop-blur-md) over a simple dark overlay. This maintains a sense of context and light while focusing attention."
                    />
                </div>
            </div>

            {/* Subsection 2: Types */}
            <div>
                <SubsectionHeader title="Archetypes" />
                <div className="grid grid-cols-1 gap-4">
                    <div className="p-4 bg-white border border-gray-100 rounded-2xl flex gap-4 items-start shadow-sm">
                        <div className="w-10 h-10 bg-red-50 text-red-500 rounded-full flex items-center justify-center shrink-0 text-sm"><Icon name="fa-exclamation" size="sm" aria-hidden="true" /></div>
                        <div>
                            <span className="text-xs font-black uppercase tracking-wider text-gray-900 block mb-1">Alert Dialog</span>
                            <p className="text-[10px] text-gray-500">Destructive actions or critical confirmations. Centered, non-dismissable via backdrop click usually.</p>
                        </div>
                    </div>
                    <div className="p-4 bg-white border border-gray-100 rounded-2xl flex gap-4 items-start shadow-sm">
                        <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center shrink-0 text-sm"><Icon name="fa-edit" size="sm" aria-hidden="true" /></div>
                        <div>
                            <span className="text-xs font-black uppercase tracking-wider text-gray-900 block mb-1">Form / Card</span>
                            <p className="text-[10px] text-gray-500">Data entry or complex interaction. Centered on desktop, often a sheet on mobile.</p>
                        </div>
                    </div>
                    <div className="p-4 bg-white border border-gray-100 rounded-2xl flex gap-4 items-start shadow-sm">
                        <div className="w-10 h-10 bg-gray-50 text-gray-500 rounded-full flex items-center justify-center shrink-0 text-sm"><Icon name="fa-layer-group" size="sm" aria-hidden="true" /></div>
                        <div>
                            <span className="text-xs font-black uppercase tracking-wider text-gray-900 block mb-1">Sheet</span>
                            <p className="text-[10px] text-gray-500">Anchored to bottom. Best for mobile drill-downs or details that don't require full context switching.</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
      </div>

      {/* LARGE PRODUCT MODAL DEMO */}
      <div className="mt-20">
        <SubsectionHeader title="Complex Product Modal" icon="fa-cube" />
        
        <div className="relative bg-gray-200 rounded-[var(--radius-2xl)] p-8 md:p-16 min-h-[800px] flex items-center justify-center overflow-hidden">
            {/* Background Texture/Grid */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            {/* The Modal Itself */}
            <div className="bg-white rounded-[var(--radius-xl)] shadow-2xl w-full max-w-5xl flex flex-col md:flex-row overflow-hidden border border-white/50 relative z-10 animate-fadeInUp">
                
                {/* Left Panel: Preview */}
                <div className="flex-1 bg-gray-50 p-8 relative flex flex-col items-center justify-center min-h-[400px]">
                    <TextureOverlay type="dots" opacity={0.1} />
                    
                    {/* Top Controls (Floating) */}
                    <div className="absolute top-8 z-10">
                        <ToggleGroup 
                            options={[
                                { label: 'Original', value: 'orig' },
                                { label: 'Sticker', value: 'sticker' },
                                { label: 'Contour', value: 'contour' }
                            ]}
                            value={viewMode}
                            onChange={setViewMode}
                            size="sm"
                            className="bg-white/80 backdrop-blur-md shadow-sm rounded-[1.2rem] p-1 border border-gray-100"
                            blobColor="bg-pink-500"
                        />
                    </div>

                    {/* The Sticker Preview */}
                    <div className="w-72 h-72 relative filter drop-shadow-2xl transition-transform hover:scale-105 cursor-grab active:cursor-grabbing flex items-center justify-center">
                        <span className="text-[12rem] leading-none select-none">🍪</span>
                    </div>

                    {/* Close Button (Floating) */}
                    <div className="absolute top-8 right-8">
                         <ActionButton action="close" onClick={() => setIsOpen(false)} />
                    </div>
                </div>

                {/* Right Panel: Controls */}
                <div className="flex-1 p-8 md:p-12 flex flex-col bg-white relative">
                    
                    {/* Header */}
                    <div className="mb-8">
                        <div className="inline-block bg-pink-50 text-pink-500 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-4 border border-pink-100">
                            Toy Spec
                        </div>
                        <HeadingL className="mb-4 text-4xl">Cookie</HeadingL>
                        <div className="bg-gray-50/50 rounded-2xl p-5 border border-gray-100 text-gray-500 text-sm font-medium italic leading-relaxed">
                            "Soft baked chocolate chip cookie with big melty chocolate chunks"
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="space-y-8 mb-8 flex-1">
                        
                        {/* Cut Type */}
                        <div>
                            <ToggleGroup 
                                options={[
                                    { label: 'Die-Cut', value: 'die' },
                                    { label: 'Kiss-Cut', value: 'kiss' },
                                    { label: 'Sheet', value: 'sheet' }
                                ]}
                                value={cutType}
                                onChange={setCutType}
                                size="sm"
                                className="w-full bg-gray-50/50 p-1 rounded-2xl border border-gray-100"
                            />
                        </div>

                        {/* Tweak Recipe */}
                        <div>
                            <div className="flex items-center gap-2 mb-2 text-[10px] font-black uppercase tracking-widest text-pink-400 pl-2">
                                <Icon name="fa-magic" size="sm" aria-hidden="true" /> Tweak Recipe
                            </div>
                            <BlobInput 
                                as="textarea" 
                                placeholder="Add blue sprinkles, make it icy..."
                                className="bg-gray-50 border-transparent min-h-[100px]"
                            />
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <Button
                                variant="ghost"
                                size="md"
                                icon="fa-star"
                                iconPosition="left"
                                className="flex-1 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl text-xs uppercase tracking-widest hover:bg-gray-200 shadow-sm border border-gray-200"
                            >
                                Save
                            </Button>
                            <Button
                                variant="ghost"
                                size="md"
                                icon="fa-utensils"
                                iconPosition="left"
                                className="flex-1 py-4 bg-pink-50 text-pink-500 font-bold rounded-2xl text-xs uppercase tracking-widest hover:bg-pink-100 shadow-sm border border-pink-100"
                            >
                                Chef Taste
                            </Button>
                        </div>
                        <Button
                            variant="default"
                            size="lg"
                            icon="fa-cloud-download-alt"
                            iconPosition="left"
                            className="w-full py-5 bg-gray-900 text-white font-black rounded-2xl text-xs uppercase tracking-[0.2em] shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99]"
                        >
                            Export Component
                        </Button>
                    </div>

                    {/* Footer Debug */}
                    <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                        <Button
                            variant="ghost"
                            size="xs"
                            icon="fa-chevron-down"
                            iconPosition="left"
                            className="text-[9px] font-mono text-gray-300 uppercase tracking-widest hover:text-gray-500 mx-auto"
                        >
                            Debug Info
                        </Button>
                    </div>

                </div>
            </div>
        </div>
      </div>
    </section>
  );
};
