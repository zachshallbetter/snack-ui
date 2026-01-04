import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { ToggleGroup } from '../../components/ToggleGroup';
import { InfoBox } from '../../components/InfoBox';
import { ColorSwatchButton } from '../../components/ColorSwatchButton';

interface CollapsibleSectionProps {
  title: string;
  icon?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ title, icon, defaultOpen = false, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon && <Icon name={icon} size="sm" className="text-[var(--primary)]" aria-hidden="true" />}
          <span className="text-[10px] font-black uppercase tracking-wider text-gray-900">{title}</span>
        </div>
        <Icon name={`fa-chevron-${isOpen ? 'up' : 'down'}`} size="xs" className="text-gray-400 transition-transform duration-200" aria-hidden="true" />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-4 pt-0 border-t border-gray-100">
          {children}
        </div>
      </div>
    </div>
  );
};

export const SectionToggleGroup: React.FC = () => {
  // Interactive Lab State
  const [selectedVariant, setSelectedVariant] = useState<'light' | 'dark' | 'glass' | 'outline' | 'minimal' | 'branded'>('light');
  const [selectedSize, setSelectedSize] = useState<'sm' | 'md'>('md');
  const [optionCount, setOptionCount] = useState<number>(3);
  const [blobColor, setBlobColor] = useState<string>('');
  const [blobStyle, setBlobStyle] = useState<'trail' | 'vertical' | 'simple' | 'advanced'>('trail');
  const [enableBlob, setEnableBlob] = useState<boolean>(true);
  const [demoValue, setDemoValue] = useState<string>('option2');

  // Generate options based on count
  const generateOptions = (count: number) => {
    const labels = ['Option A', 'Option B', 'Option C', 'Option D', 'Option E'];
    return Array.from({ length: count }, (_, i) => ({
      value: `option${i + 1}`,
      label: labels[i] || `Option ${i + 1}`
    }));
  };

  const demoOptions = generateOptions(optionCount);

  // Color swatches for blob color picker
  const colorSwatches = [
    { color: '#E9497F', label: 'Primary', class: 'bg-[var(--primary)]' },
    { color: '#3B82F6', label: 'Blue', class: 'bg-blue-500' },
    { color: '#10B981', label: 'Green', class: 'bg-green-500' },
    { color: '#F59E0B', label: 'Amber', class: 'bg-amber-500' },
    { color: '#8B5CF6', label: 'Purple', class: 'bg-purple-500' },
    { color: '#EF4444', label: 'Red', class: 'bg-red-500' }
  ];

  return (
    <section id="section-toggle-group">
      <StyleGuideHeader number="11" title="Toggle Groups" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* LEFT: INTERACTIVE LAB */}
        <div className="space-y-6">
          <SubsectionHeader title="Toggle Lab" icon="fa-sliders-h" />
          
          {/* Live Preview - Hero Section */}
          <div className="bg-gradient-to-br from-gray-50 via-white to-gray-50 rounded-[var(--radius-xl)] p-8 border-2 border-gray-200 shadow-xl relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary)]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <label className="text-[11px] font-black uppercase tracking-wider text-gray-700 block mb-1">Live Preview</label>
                  <p className="text-[9px] text-gray-400">Interactive configuration</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-[8px] font-mono text-gray-500 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full border border-gray-200">
                    {selectedVariant}
                  </span>
                  <span className="text-[8px] font-mono text-gray-500 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full border border-gray-200">
                    {selectedSize}
                  </span>
                  <span className="text-[8px] font-mono text-gray-500 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full border border-gray-200">
                    {optionCount} opts
                  </span>
                </div>
              </div>
              <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
                <ToggleGroup
                  options={demoOptions}
                  value={demoValue}
                  onChange={setDemoValue}
                  variant={selectedVariant}
                  size={selectedSize}
                  blobColor={blobColor || undefined}
                  blobStyle={blobStyle}
                  enableBlob={enableBlob}
                />
              </div>
            </div>
          </div>

          {/* Collapsible Controls */}
          <div className="space-y-3">
            <CollapsibleSection title="Configuration" icon="fa-cog" defaultOpen={true}>
              <div className="space-y-5">
                {/* Variant Selector */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Variant</label>
                  <ToggleGroup
                    options={[
                      { value: 'light', label: 'Light' },
                      { value: 'dark', label: 'Dark' },
                      { value: 'glass', label: 'Glass' },
                      { value: 'outline', label: 'Outline' },
                      { value: 'minimal', label: 'Minimal' },
                      { value: 'branded', label: 'Branded' }
                    ]}
                    value={selectedVariant}
                    onChange={(val) => setSelectedVariant(val as typeof selectedVariant)}
                    variant="light"
                    size="sm"
                    hideSideBar
                  />
                </div>

                {/* Size & Option Count Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Size</label>
                    <ToggleGroup
                      options={[
                        { value: 'sm', label: 'Small' },
                        { value: 'md', label: 'Medium' }
                      ]}
                      value={selectedSize}
                      onChange={(val) => setSelectedSize(val as 'sm' | 'md')}
                      variant="light"
                      size="sm"
                      hideSideBar
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Options</label>
                    <ToggleGroup
                      options={[
                        { value: '2', label: '2' },
                        { value: '3', label: '3' },
                        { value: '4', label: '4' },
                        { value: '5', label: '5' }
                      ]}
                      value={String(optionCount)}
                      onChange={(val) => setOptionCount(Number(val))}
                      variant="light"
                      size="sm"
                      hideSideBar
                    />
                  </div>
                </div>

                {/* Blob Style Selector */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Blob Style</label>
                  <ToggleGroup
                    options={[
                      { value: 'trail', label: 'Trail' },
                      { value: 'vertical', label: 'Vertical' },
                      { value: 'simple', label: 'Simple' },
                      { value: 'advanced', label: 'Advanced' }
                    ]}
                    value={blobStyle}
                    onChange={(val) => setBlobStyle(val as typeof blobStyle)}
                    variant="light"
                    size="sm"
                    hideSideBar
                  />
                </div>

                {/* Enable Blob Toggle */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Blob Animation</label>
                  <ToggleGroup
                    options={[
                      { value: 'true', label: 'Enabled' },
                      { value: 'false', label: 'Disabled' }
                    ]}
                    value={String(enableBlob)}
                    onChange={(val) => setEnableBlob(val === 'true')}
                    variant="light"
                    size="sm"
                    hideSideBar
                  />
                </div>

                {/* Blob Color Picker */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Blob Color</label>
                  <div className="flex gap-2 flex-wrap items-center">
                    <button
                      onClick={() => setBlobColor('')}
                      className={`px-3.5 py-2 rounded-full text-[9px] font-bold uppercase transition-all border-2 ${
                        blobColor === '' 
                          ? 'bg-gray-900 text-white border-gray-900 shadow-md scale-105' 
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:scale-105'
                      }`}
                    >
                      Default
                    </button>
                    {colorSwatches.map((swatch) => (
                      <ColorSwatchButton
                        key={swatch.color}
                        color={swatch.color}
                        isActive={blobColor === swatch.class}
                        onClick={() => setBlobColor(swatch.class)}
                        size="sm"
                        className={`transition-all ${
                          blobColor === swatch.class 
                            ? 'ring-2 ring-gray-900 ring-offset-2 scale-110' 
                            : 'hover:scale-105'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </CollapsibleSection>

            <CollapsibleSection title="Examples" icon="fa-lightbulb">
              <div className="space-y-5">
                {/* Icon-based Labels Example */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Icon Labels</label>
                  <ToggleGroup
                    options={[
                      { value: 'video', label: <Icon name="fa-video" size="sm" title="Video" aria-hidden="true" /> },
                      { value: 'square', label: <Icon name="fa-square" size="sm" title="Square" aria-hidden="true" /> },
                      { value: 'portrait', label: <Icon name="fa-mobile-alt" size="sm" title="Portrait" aria-hidden="true" /> }
                    ]}
                    value="square"
                    onChange={() => {}}
                    variant="light"
                    size="sm"
                    hideSideBar
                  />
                </div>

                {/* Disabled State Example */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Disabled State</label>
                  <ToggleGroup
                    options={[
                      { value: 'enabled', label: 'Enabled' },
                      { value: 'disabled', label: 'Disabled', disabled: true },
                      { value: 'active', label: 'Active' }
                    ]}
                    value="enabled"
                    onChange={() => {}}
                    variant="light"
                    size="sm"
                    hideSideBar
                  />
                </div>

                {/* Custom Styled - Depth Lab Example */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Custom Styled (Depth Lab)</label>
                  <ToggleGroup
                    options={[
                      { value: 'flat', label: 'Flat' },
                      { value: 'grounded', label: 'Grounded' },
                      { value: 'raised', label: 'Raised' },
                      { value: 'floating', label: 'Floating' }
                    ]}
                    value="grounded"
                    onChange={() => {}}
                    variant="dark"
                    blobColor="bg-gray-900"
                    size="sm"
                    className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100"
                    hideSideBar
                  />
                </div>

                {/* Custom Styled - Bento Grid Example */}
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-gray-500 block mb-3 pl-1">Custom Styled (Bento Grid)</label>
                  <ToggleGroup
                    options={[
                      { value: 'mobile', label: 'Mobile' },
                      { value: 'tablet', label: 'Tablet' },
                      { value: 'desktop', label: 'Desktop' }
                    ]}
                    value="desktop"
                    onChange={() => {}}
                    variant="light"
                    size="sm"
                    blobColor="bg-gray-900"
                    className="bg-white p-1 rounded-full shadow-sm border border-gray-100"
                    hideSideBar
                  />
                </div>
              </div>
            </CollapsibleSection>
          </div>
        </div>

        {/* RIGHT: DOCUMENTATION */}
        <div className="space-y-6">
          <SubsectionHeader title="Documentation" icon="fa-book" />
          
          <InfoBox variant="default" title="Toggle Groups">
            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Toggle Groups provide a unified way to select between 2-5 related options. They feature an animated blob indicator that smoothly transitions between selections, creating a fluid, gooey interaction.
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[9px] font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full border border-gray-200">2-5 options</span>
              <span className="text-[9px] font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full border border-gray-200">6 variants</span>
              <span className="text-[9px] font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full border border-gray-200">2 sizes</span>
            </div>
          </InfoBox>

          {/* All Variants Showcase - Collapsible */}
          <CollapsibleSection title="All Variants" icon="fa-palette" defaultOpen={true}>
            <div className="space-y-3">
              {(['light', 'dark', 'glass', 'outline', 'minimal', 'branded'] as const).map((variant) => (
                <div key={variant} className="bg-gray-50 border border-gray-100 rounded-xl p-4 transition-all hover:border-gray-200 hover:shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-gray-900 uppercase">{variant}</span>
                      {variant === 'light' && (
                        <span className="text-[8px] text-gray-400 bg-white px-1.5 py-0.5 rounded-full border border-gray-200">Default</span>
                      )}
                    </div>
                  </div>
                  <ToggleGroup
                    options={[
                      { value: 'opt1', label: 'Option 1' },
                      { value: 'opt2', label: 'Option 2' },
                      { value: 'opt3', label: 'Option 3' }
                    ]}
                    value="opt2"
                    onChange={() => {}}
                    variant={variant}
                    size="sm"
                    hideSideBar
                    className="pointer-events-none"
                  />
                </div>
              ))}
            </div>
          </CollapsibleSection>

          {/* Usage Rules - Collapsible */}
          <CollapsibleSection title="Usage Guidelines" icon="fa-info-circle" defaultOpen={true}>
            <div className="space-y-3">
              <UsageRule
                title="When to Use"
                rule="Use Toggle Groups for selecting between 2-5 related options where all choices should be visible. Ideal for settings, filters, view modes, and style selections."
              />
              <UsageRule
                title="Option Count"
                rule="Best with 2-4 options. With 5+ options, consider using a Select dropdown instead. The blob animation works best with fewer options."
              />
              <UsageRule
                title="Variant Selection"
                rule="Match the variant to your context: Light for standard forms, Dark for dark surfaces, Glass for overlays, Outline for subtle actions, Minimal for low emphasis, Branded for primary selections."
              />
              <UsageRule
                title="Custom Colors"
                rule="Use the blobColor prop to override the default blob color. Accepts Tailwind color classes like 'bg-blue-500' or custom hex values via inline styles."
              />
            </div>
          </CollapsibleSection>

          {/* Props API - Collapsible */}
          <CollapsibleSection title="Props API" icon="fa-code">
            <div className="bg-[var(--overlay)] p-4 rounded-xl border border-gray-200">
              <div className="space-y-2.5 text-[9px]">
                <div className="flex items-start gap-2 pb-2 border-b border-gray-200">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">options</code>
                  <span className="text-gray-500 pt-0.5">Array of {`{value, label, disabled?}`}</span>
                </div>
                <div className="flex items-start gap-2 pb-2 border-b border-gray-200">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">value</code>
                  <span className="text-gray-500 pt-0.5">Current selected value (string)</span>
                </div>
                <div className="flex items-start gap-2 pb-2 border-b border-gray-200">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">onChange</code>
                  <span className="text-gray-500 pt-0.5">Change handler (value: string) =&gt; void</span>
                </div>
                <div className="flex items-start gap-2 pb-2 border-b border-gray-200">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">variant</code>
                  <span className="text-gray-500 pt-0.5">'light' | 'dark' | 'glass' | 'outline' | 'minimal' | 'branded'</span>
                </div>
                <div className="flex items-start gap-2 pb-2 border-b border-gray-200">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">size</code>
                  <span className="text-gray-500 pt-0.5">'sm' | 'md' (default: 'md')</span>
                </div>
                <div className="flex items-start gap-2 pb-2 border-b border-gray-200">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">blobColor</code>
                  <span className="text-gray-500 pt-0.5">Optional Tailwind color class</span>
                </div>
                <div className="flex items-start gap-2 pb-2 border-b border-gray-200">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">blobStyle</code>
                  <span className="text-gray-500 pt-0.5">'trail' | 'vertical' | 'simple' | 'advanced' (default: 'trail')</span>
                </div>
                <div className="flex items-start gap-2 pb-2 border-b border-gray-200">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">enableBlob</code>
                  <span className="text-gray-500 pt-0.5">Boolean to enable/disable blob animation (default: true)</span>
                </div>
                <div className="flex items-start gap-2">
                  <code className="font-mono text-gray-600 bg-[var(--surface)] px-2 py-0.5 rounded border border-gray-200 min-w-[120px] shrink-0">hideSideBar</code>
                  <span className="text-gray-500 pt-0.5">Boolean to hide morph sidebar</span>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Code Example - Collapsible */}
          <CollapsibleSection title="Code Example" icon="fa-file-code">
            <div className="bg-gray-900 text-white p-4 rounded-xl">
              <pre className="text-[9px] font-mono text-gray-300 overflow-x-auto leading-relaxed">
{`<ToggleGroup
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' }
  ]}
  value={selectedValue}
  onChange={setSelectedValue}
  variant="light"
  size="sm"
/>`}
              </pre>
            </div>
          </CollapsibleSection>

          {/* Accessibility - Collapsible */}
          <CollapsibleSection title="Accessibility" icon="fa-universal-access">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <p className="text-[10px] text-blue-700 leading-relaxed">
                Toggle Groups use semantic button elements with proper ARIA attributes. The blob indicator is purely visual and doesn't interfere with screen readers. Ensure option labels are descriptive and clear.
              </p>
            </div>
          </CollapsibleSection>
        </div>
      </div>
    </section>
  );
};
