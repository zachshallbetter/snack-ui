import React, { useState, useEffect } from 'react';
import { FloatingControls } from './FloatingControls';
import { FilterMode, Product, Order } from '../types';
import { RippleButton } from './RippleButton';
import { ActionButton } from './ActionButton';
import { LabelBadge } from './LabelBadge';
import { ProductCard } from './ProductCard';
import { CardBack } from './CardBack';
import { FeatureCard } from './FeatureCard';
import { OrderCard } from './OrderCard';
import { Block } from './Block';
import { Badge } from './Badge';
import { BlobInput } from './BlobInput';
import { BlobCheckbox } from './BlobCheckbox';
import { BlobSegmentedControl } from './BlobSegmentedControl';
import { Toast } from './Toast';
import { SectionHeader } from './SectionHeader';
import { ColorSwatch } from './ColorSwatch';
import { TextureOverlay } from './TextureOverlay';

// --- INTERNAL HELPERS ---
const TypeRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-baseline">
    <span className="text-gray-300 font-mono text-xs">{label}</span>
    <div className="md:col-span-2">{children}</div>
  </div>
);

const UsageRule: React.FC<{ title: string; rule: string; code?: string }> = ({ title, rule, code }) => (
    <div className="border-l-2 border-gray-100 pl-4 py-2">
        <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-1">{title}</h4>
        <p className="text-xs text-gray-500 mb-2 leading-relaxed">{rule}</p>
        {code && <code className="text-[9px] bg-gray-50 px-2 py-1 rounded text-gray-400 font-mono block w-fit border border-gray-100">{code}</code>}
    </div>
);

const FloatingControlsLiveDemo: React.FC = () => {
    const [filterMode, setFilterMode] = useState<FilterMode>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [cartCount, setCartCount] = useState(3);

    return (
        <div className="w-full h-[200px] relative flex items-center justify-center">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform scale-100">
                <FloatingControls
                    onResetKey={() => console.log('Reset')}
                    onClearPantry={() => console.log('Clear')}
                    onDeliveries={() => console.log('Deliveries')}
                    onStyleGuide={() => console.log('StyleGuide')}
                    videoEnabled={false}
                    onToggleVideo={() => console.log('Toggle Video')}
                    filterMode={filterMode}
                    onSetFilter={setFilterMode}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    cartCount={cartCount}
                    onOpenCart={() => setCartCount(c => c + 1)}
                />
             </div>
             <p className="absolute bottom-4 text-[10px] text-gray-400 font-mono">
                Live Interactive Component (Pinned State Simulation)
             </p>
        </div>
    );
}

// Internal Flip Card Component for Demonstration
const DemoFlipCard: React.FC = () => {
  const [cardState, setCardState] = useState<'front' | 'delete' | 'details'>('front');
  const mockProduct: Product = { id: '8821', name: 'Popcorn', type: 'Clay • Kiss-Cut', price: 12.00, image: '🍿', isSaved: false, color: 'bg-transparent' };

  return (
    <div className="group relative w-full max-w-[320px] aspect-[4/5] perspective-1000 mx-auto">
      <div className={`relative w-full h-full transition-all duration-700 cubic-bezier(0.175, 0.885, 0.32, 1.275) transform-style-3d ${cardState !== 'front' ? 'rotate-y-180' : ''}`}>
        <div className="absolute inset-0 backface-hidden">
            <ProductCard 
                product={mockProduct}
                className="h-full w-full"
                customActions={
                     <div className="flex flex-col gap-3">
                        <ActionButton action="info" onClick={(e) => { e.stopPropagation(); setCardState('details'); }} />
                        <ActionButton action="delete" onClick={(e) => { e.stopPropagation(); setCardState('delete'); }} />
                    </div>
                }
            />
        </div>
        <div className="absolute inset-0 backface-hidden rotate-y-180">
             <CardBack variant={cardState === 'front' ? 'details' : cardState} product={mockProduct} onClose={() => setCardState('front')} onAction={() => console.log('Action Triggered')} />
        </div>
      </div>
    </div>
  );
};

// Internal Demo Components for Button States
const LoadingButtonDemo = () => {
    const [loading, setLoading] = useState(false);
    return (
        <RippleButton 
            onClick={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 2000);
            }}
            disabled={loading}
            className={`px-6 py-3 rounded-xl font-bold tracking-wide transition-all min-w-[140px] flex items-center justify-center gap-2 text-sm
                ${loading ? 'bg-gray-100 text-gray-400 cursor-wait' : 'bg-gray-900 text-white shadow-lg shadow-gray-200 hover:bg-black'}`}
        >
            {loading ? <i className="fas fa-circle-notch fa-spin"></i> : <span>Simulate Load</span>}
            {!loading && <i className="fas fa-bolt text-yellow-400"></i>}
        </RippleButton>
    )
}

const ToggleButtonDemo = () => {
    const [active, setActive] = useState(false);
    return (
        <RippleButton 
            onClick={() => setActive(!active)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 border-2
                ${active ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-200 scale-95' : 'bg-white border-gray-200 text-gray-300 hover:border-gray-300 hover:text-gray-400'}`}
        >
            <i className={`fas ${active ? 'fa-check' : 'fa-power-off'}`}></i>
        </RippleButton>
    )
}

export const StyleGuide: React.FC = () => {
  const [cutType, setCutType] = useState('kiss');
  const [autoSave, setAutoSave] = useState(true);
  const [isPublic, setIsPublic] = useState(false);
  const [useGloss, setUseGloss] = useState(true);
  
  // Validation Logic State
  const [email, setEmail] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [username, setUsername] = useState('stickersnack');
  
  // Simple regex validation effect
  useEffect(() => {
    if (!email) {
        setEmailStatus('idle');
        return;
    }
    const timer = setTimeout(() => {
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        setEmailStatus(isValid ? 'success' : 'error');
    }, 500); // Debounce
    return () => clearTimeout(timer);
  }, [email]);

  // MOCK DATA
  const SALE_PRODUCT: Product = { id: 'sale1', name: 'Peanut', type: 'Flat • Kiss-Cut', price: 8.99, salePrice: 7.19, image: '🥜', isSaved: false, color: 'bg-transparent' };
  const SAVED_PRODUCT: Product = { id: 'saved1', name: 'Pizza', type: 'Toy • Kiss-Cut', price: 12.99, image: '🍕', isSaved: true, color: 'bg-transparent' };
  const MOCK_ORDER: Order = { id: 'ORD-8821', status: 'shipped', date: 'Oct 24, 2024', items: 4, total: 42.50 };

  return (
    <div data-component="styleguide" className="w-full max-w-7xl mx-auto pb-20 animate-fadeInUp">
      <header className="mb-12 border-b border-gray-200 pb-8">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Design System</h1>
        <p className="text-gray-400 font-medium">Core components and interaction states for Sticker Snack.</p>
      </header>

      <div className="space-y-24">
        
        {/* SECTION 01: TYPOGRAPHY */}
        <section>
          <SectionHeader number="01" title="Typography" />
           <div className="space-y-8">
            <TypeRow label="Display XL"><h1 className="text-6xl font-black text-gray-900">Tasty Stickers</h1></TypeRow>
            <TypeRow label="Heading L"><h2 className="text-4xl font-black text-gray-900">My Pantry</h2></TypeRow>
            <TypeRow label="Heading M"><h3 className="text-2xl font-black text-gray-900">Your Order</h3></TypeRow>
            <TypeRow label="Body"><p className="text-gray-600 leading-relaxed">Sticker Snack delivers the freshest, gooiest, most delightful stickers straight to your door. Our vinyls are die-cut with precision and packed with flavor.</p></TypeRow>
            <TypeRow label="Label / Overline"><span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Toy • Kiss-Cut</span></TypeRow>
          </div>
        </section>

        {/* SECTION 02: COLORS */}
        <section>
          <SectionHeader number="02" title="Color Palette" />
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Core</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <ColorSwatch name="Punch" hex="#FF4785" className="bg-[var(--primary)]" shadow="shadow-pink-200" />
                <ColorSwatch name="Blackberry" hex="#111827" className="bg-[var(--blackberry)]" />
                <ColorSwatch name="Canvas" hex="#FAFAFA" className="bg-[var(--canvas)] border border-gray-200" />
                <ColorSwatch name="Surface" hex="#FFFFFF" className="bg-[var(--surface)] border border-gray-100" />
              </div>
            </div>
            <div>
               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Accents & Status</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <ColorSwatch name="Blueberry" hex="#3B82F6" className="bg-blue-500" shadow="shadow-blue-200" />
                <ColorSwatch name="Mint" hex="#34D399" className="bg-emerald-400" shadow="shadow-emerald-200" />
                <ColorSwatch name="Yolk" hex="#FBBF24" className="bg-amber-400" shadow="shadow-amber-200" />
                <ColorSwatch name="Grape" hex="#8B5CF6" className="bg-violet-500" shadow="shadow-violet-200" />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: SURFACE & SPACING */}
        <section>
            <SectionHeader number="03" title="Foundation: Surface & Spacing" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                {/* Shape & Border Logic */}
                <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <i className="fas fa-vector-square text-[var(--primary)]"></i> Shape & Border Logic
                    </h3>
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 h-48 flex items-center justify-center mb-6 relative shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)]">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">The "Sticker Cut"</div>
                        <div className="text-center">
                            <div className="text-3xl mb-2 font-black text-gray-900">40px</div>
                            <div className="text-xs text-gray-400 font-mono">rounded-[2.5rem]</div>
                        </div>
                        {/* Visual indicators */}
                        <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-pink-400 rounded-tl-[2.5rem] m-[-1px]"></div>
                        <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-pink-400 rounded-tr-[2.5rem] m-[-1px]"></div>
                        <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-pink-400 rounded-bl-[2.5rem] m-[-1px]"></div>
                        <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-pink-400 rounded-br-[2.5rem] m-[-1px]"></div>
                    </div>
                </div>
                {/* Texture Logic */}
                <div>
                     <h3 className="text-sm font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <i className="fas fa-layer-group text-[var(--primary)]"></i> Texture Logic
                    </h3>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        {[
                            { t: 'dots', n: 'Dots', desc: 'Structure' },
                            { t: 'grain', n: 'Grain', desc: 'Tactile' },
                            { t: 'grid', n: 'Grid', desc: 'Technical' },
                            { t: 'paper', n: 'Paper', desc: 'Craft' }
                        ].map((x: any) => (
                            <div key={x.t} className="aspect-square rounded-[2rem] bg-gray-50 relative overflow-hidden border border-gray-100 flex flex-col items-center justify-center group shadow-sm hover:shadow-md transition-shadow">
                                <TextureOverlay type={x.t} opacity={0.3} />
                                <div className="relative z-10 text-center">
                                    <span className="font-bold text-xs text-gray-900 block mb-1">{x.n}</span>
                                    <span className="text-[9px] text-gray-400 font-mono uppercase tracking-wider block bg-white/50 backdrop-blur px-2 py-0.5 rounded-full">{x.desc}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* SECTION 04: DEPTH */}
        <section>
            <SectionHeader number="04" title="Depth System (Shadow & Lift)" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div><div className="bg-white rounded-[2.5rem] h-40 border border-gray-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] mb-4 flex items-center justify-center text-gray-300">Level 1</div><UsageRule title="Level 1: Grounded" rule="Base state for all containers." /></div>
                <div><div className="bg-white rounded-[2.5rem] h-40 border border-gray-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] mb-4 flex items-center justify-center text-[var(--primary)] transform -translate-y-1">Level 2</div><UsageRule title="Level 2: Interactive" rule="Hover states." /></div>
                <div><div className="bg-white rounded-[2.5rem] h-40 border border-gray-100 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.2)] mb-4 flex items-center justify-center text-gray-900 transform -translate-y-2">Level 3</div><UsageRule title="Level 3: Elevated" rule="Modals & Toasts." /></div>
            </div>
        </section>

        {/* SECTION 05: BADGES */}
        <section>
          <SectionHeader number="05" title="Status Indicators & Badges" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
               <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">System Status</h4>
               <div className="flex flex-wrap gap-3 mb-6"><Badge variant="success" icon="fa-check">Delivered</Badge><Badge variant="info" icon="fa-truck">Shipped</Badge></div>
            </div>
            <div>
               <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Marketing</h4>
               <div className="flex flex-wrap gap-3 mb-6"><Badge variant="warning" icon="fa-tag">Sale</Badge><Badge variant="brand" icon="fa-heart">Pick</Badge></div>
            </div>
            <div>
                <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Action Buttons</h4>
                <div className="flex gap-4"><RippleButton className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-xl hover:shadow-md">🍩</RippleButton><RippleButton className="w-12 h-12 rounded-xl bg-[var(--primary)] text-white shadow-lg flex items-center justify-center text-xl">✨</RippleButton></div>
            </div>
          </div>
        </section>

        {/* SECTION 06: INTERACTIVE STATES */}
        <section>
          <SectionHeader number="06" title="Interactive States" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="space-y-4">
                 <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-4">Button Hierarchy</h4>
                 <div className="flex flex-wrap gap-4">
                     <RippleButton className="px-6 py-2 bg-[var(--primary)] text-white rounded-xl font-bold">Primary</RippleButton>
                     <RippleButton className="px-6 py-2 bg-gray-900 text-white rounded-xl font-bold">Secondary</RippleButton>
                     <RippleButton className="px-6 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold">Outline</RippleButton>
                 </div>
             </div>
             <div>
                 <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-4">State Simulation</h4>
                 <div className="flex gap-4">
                     <LoadingButtonDemo />
                     <ToggleButtonDemo />
                 </div>
             </div>
          </div>
        </section>

        {/* SECTION 07: INPUT ECOLOGY (The Groups) */}
        <section>
           <SectionHeader number="07" title="Input Ecology & Widgets" />
           
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* COLUMN 1: Text Fields */}
              <div className="space-y-10">
                 <h4 className="font-black text-gray-900 text-xs uppercase tracking-widest border-b border-gray-100 pb-2">1. Text Fields & Validation</h4>
                 
                 <div className="space-y-6">
                    <BlobInput 
                        label="Standard Input" 
                        placeholder="Type something tasty..." 
                    />
                    
                    <BlobInput 
                        label="Brand Focus (Variant)" 
                        variant="brand" 
                        icon="fa-star" 
                        placeholder="Brand colored focus state..." 
                    />

                    {/* LIVE VALIDATION DEMO */}
                    <BlobInput 
                        label="Live Email Check" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        icon="fa-envelope"
                        validationStatus={emailStatus === 'idle' ? undefined : emailStatus}
                        validationMessage={
                            emailStatus === 'error' ? "Please enter a valid email address" : 
                            emailStatus === 'success' ? "Email looks good!" : undefined
                        }
                    />

                    <BlobInput 
                        label="Username Check" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        icon="fa-user"
                        validationStatus="success"
                        validationMessage="Username available!"
                    />
                    
                    <BlobInput 
                        label="Text Area (Details)" 
                        as="textarea" 
                        defaultValue="Buttery yellow popcorn overflowing from a striped cinema bucket" 
                        className="leading-relaxed" 
                    />
                 </div>
                 
                 <UsageRule 
                    title="Unified Ecology" 
                    rule="All inputs, including text fields, checkboxes, and segmented controls, feature the morphing vertical side bar for consistent status indication." 
                 />
              </div>

              {/* COLUMN 2: Selection Controls */}
              <div className="space-y-10">
                 <h4 className="font-black text-gray-900 text-xs uppercase tracking-widest border-b border-gray-100 pb-2">2. Selection Controls</h4>
                 
                 <div className="space-y-6">
                    {/* Toggles */}
                    <Block className="space-y-4" padding="p-5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2">Preferences</label>
                        <BlobCheckbox type="switch" label="Auto-Save Generations" checked={autoSave} onChange={setAutoSave} />
                        <div className="h-px bg-gray-50 my-2"></div>
                        <BlobCheckbox type="switch" label="Public Profile" checked={isPublic} onChange={setIsPublic} />
                    </Block>

                    {/* Checkboxes */}
                    <Block className="space-y-4" padding="p-5">
                         <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2">Options</label>
                         <BlobCheckbox label="Use High Gloss Finish" checked={useGloss} onChange={setUseGloss} />
                         <BlobCheckbox label="Include Cut Lines" checked={true} onChange={() => {}} />
                    </Block>

                    {/* Segmented Control */}
                    <div>
                         <BlobSegmentedControl
                            label="Cut Type"
                            options={[
                                { label: 'Die-Cut', value: 'die' },
                                { label: 'Kiss-Cut', value: 'kiss' }
                            ]}
                            value={cutType}
                            onChange={setCutType}
                         />
                    </div>
                 </div>
              </div>

              {/* COLUMN 3: Complex Widgets */}
              <div className="space-y-10">
                 <h4 className="font-black text-gray-900 text-xs uppercase tracking-widest border-b border-gray-100 pb-2">3. Rich Widgets</h4>
                 
                 <div className="space-y-6">
                    {/* Engine Selection */}
                    <Block className="justify-center" padding="p-5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-3">Engine Selection</label>
                        <div className="grid grid-cols-2 gap-3">
                            {[{ id: '3d', label: '3D GLOSSY', icon: '✨' }, { id: 'flat', label: 'FLAT ART', icon: '🎨' }].map((item) => (
                            <RippleButton key={item.id} className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 ${item.id === '3d' ? `border-gray-100 shadow-sm bg-white` : 'border-transparent bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                                <span className="text-xl mb-1">{item.icon}</span>
                                <span className="text-[9px] font-black uppercase tracking-wider">{item.label}</span>
                            </RippleButton>
                            ))}
                        </div>
                    </Block>
                    
                    {/* Chef's Specials */}
                    <Block className="justify-center overflow-hidden !shadow-none" padding="p-5">
                        <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-3">Chef's Specials</label>
                        <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2 no-scrollbar">
                            {['🍩', '🍕', '🍪', '🥑'].map((emoji, i) => (
                                <RippleButton key={i} className="w-14 h-14 rounded-[1rem] bg-white border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-lg hover:scale-105 flex items-center justify-center text-2xl cursor-pointer shrink-0 transition-all group">
                                    <span className="group-hover:scale-110 transition-transform duration-300">{emoji}</span>
                                </RippleButton>
                            ))}
                        </div>
                    </Block>
                 </div>
              </div>
           </div>
        </section>

        {/* SECTION 08: CARDS */}
        <section>
           <SectionHeader number="08" title="Components & Cards" />
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <div className="flex flex-col items-center"><h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Flip Card</h3><DemoFlipCard /></div>
              <div className="flex flex-col items-center"><h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Saved State</h3><div className="w-full max-w-[320px] aspect-[4/5]"><ProductCard product={SAVED_PRODUCT} className="h-full" /></div></div>
               <div className="flex flex-col items-center"><h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Sale State</h3><div className="w-full max-w-[320px] aspect-[4/5]"><ProductCard product={SALE_PRODUCT} displayMode="sale" className="h-full bg-gradient-to-br from-amber-50 to-orange-50 border-orange-100" /></div></div>
           </div>
        </section>

        {/* SECTION 09: CARD BACKSIDES */}
        <section>
          <SectionHeader number="09" title="Card States (Reference)" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             <div className="w-full max-w-[320px] aspect-[4/5] mx-auto"><CardBack variant="delete" product={SALE_PRODUCT} onClose={() => {}} onAction={() => {}} className="h-full" /></div>
             <div className="w-full max-w-[320px] aspect-[4/5] mx-auto"><CardBack variant="details" product={SAVED_PRODUCT} onClose={() => {}} onAction={() => {}} className="h-full" /></div>
          </div>
        </section>

        {/* SECTION 10: BRANDING */}
        <section>
            <SectionHeader number="10" title="Logo & Branding" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <Block className="items-center justify-center !shadow-none" padding="p-12">
                    <RippleButton className="w-24 h-24 bg-[var(--primary)] rounded-[1.5rem] flex items-center justify-center text-white text-5xl shadow-2xl rotate-3 hover:rotate-0 transition-transform">
                        <i className="fas fa-cookie-bite"></i>
                    </RippleButton>
                </Block>
                <Block className="justify-center" padding="p-12">
                    <h1 className="font-black text-3xl tracking-tight leading-none text-gray-900">Sticker Snack</h1>
                </Block>
            </div>
        </section>

        {/* SECTION 11: LOADING & FEEDBACK */}
        <section>
          <SectionHeader number="11" title="Loading & Feedback" />
          <div className="space-y-12">
             <div className="relative w-full h-[400px] border-[3px] border-dashed border-pink-200 rounded-[3rem] flex items-center justify-center bg-gradient-to-b from-white to-pink-50/20 shadow-inner">
                <div className="flex flex-col items-center">
                   <div className="w-24 h-24 bg-white rounded-[2rem] shadow-xl shadow-pink-100 flex items-center justify-center mb-8 animate-[float_4s_ease-in-out_infinite] relative">
                      <div className="absolute inset-0 bg-pink-50 rounded-[2rem] transform rotate-6 scale-90 -z-10"></div>
                      <i className="fas fa-cookie-bite text-4xl text-[var(--primary)] animate-pulse"></i>
                   </div>
                   <h3 className="text-3xl font-black text-pink-400/80 mb-3 tracking-tight">Preheating...</h3>
                   <div className="w-64 h-1.5 bg-pink-100 rounded-full mt-8 overflow-hidden"><div className="h-full bg-[var(--primary)] w-1/3 animate-[progress-slide_2s_ease-in-out_infinite] rounded-full relative"></div></div>
                </div>
             </div>
          </div>
        </section>

        {/* SECTION 12: NAVIGATION */}
        <section>
          <SectionHeader number="12" title="Navigation Controls" />
          <div className="bg-gray-100 rounded-[3rem] p-12 relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-pink-200/40 via-purple-200/20 to-transparent rounded-full blur-3xl pointer-events-none" />
             <div className="relative z-10 w-full"><FloatingControlsLiveDemo /></div>
          </div>
        </section>

        {/* SECTION 13: DATA DISPLAY */}
        <section>
          <SectionHeader number="13" title="Data Display (Order History)" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             <OrderCard order={MOCK_ORDER} />
             <div className="flex flex-col gap-4"><OrderCard order={{...MOCK_ORDER, id: 'ORD-9921', status: 'delivered', items: 2, total: 24.00}} /></div>
          </div>
        </section>

        {/* SECTION 14: TOASTS */}
        <section>
          <SectionHeader number="14" title="Notification System" />
          <div className="bg-gray-50 rounded-[3rem] p-10 border border-gray-100 relative overflow-hidden">
              <div className="absolute inset-0 opacity-30 pointer-events-none"><TextureOverlay type="grid" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <Toast type="success" title="Added to Pantry" message="Pizza is now in your cart." />
                <Toast type="error" title="Connection Lost" message="Please check your internet." />
              </div>
          </div>
        </section>

        {/* SECTION 15: MEDIA */}
        <section>
          <SectionHeader number="15" title="Media Wrapper" />
          <div className="w-full max-w-2xl bg-black rounded-[2.5rem] relative shadow-2xl aspect-video group cursor-pointer border-4 border-white outline outline-1 outline-gray-200 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 flex flex-col justify-end p-10">
                  <LabelBadge variant="primary" className="mb-3">Tutorial</LabelBadge>
                  <h3 className="text-white font-black text-3xl tracking-tight leading-none mb-2">How to Peel Perfectly</h3>
              </div>
              <TextureOverlay type="grain" opacity={0.3} />
          </div>
        </section>

      </div>
    </div>
  );
};