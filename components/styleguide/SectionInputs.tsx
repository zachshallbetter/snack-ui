import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { BlobInput } from '../BlobInput';
import { BlobNumber } from '../BlobNumber';
import { BlobSlider } from '../BlobSlider';
import { SubsectionHeader } from './StyleGuideUtils';
import { InfoBox } from '../InfoBox';

export const SectionInputs: React.FC = () => {
  const [email, setEmail] = useState('user@example.com');
  const [username, setUsername] = useState('stickersnack');
  const [promoCode, setPromoCode] = useState('');
  
  const [qty, setQty] = useState(50);
  const [sliderVal, setSliderVal] = useState(75);

  return (
    <section>
       <StyleGuideHeader number="10" title="Input Ecology" />
       
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* COLUMN 1: Text Fields */}
          <div className="space-y-10">
             <SubsectionHeader title="Text Fields" />
             
             <div className="space-y-6">
                <BlobInput 
                    label="Standard Input" 
                    placeholder="Type something tasty..." 
                />
                
                <BlobInput 
                    label="Password Field" 
                    type="password"
                    value="password123"
                    readOnly
                    icon="fa-lock" 
                />

                <BlobInput 
                    label="Text Area (Details)" 
                    as="textarea" 
                    defaultValue="Buttery yellow popcorn overflowing from a striped cinema bucket" 
                    className="leading-relaxed" 
                />

                <BlobInput 
                    label="Select Dropdown" 
                    as="select"
                    defaultValue="Matte Vinyl"
                >
                    <option>Matte Vinyl</option>
                    <option>Holographic</option>
                    <option>Glitter</option>
                </BlobInput>
             </div>
             
             <InfoBox variant="default" title="Unified Ecology">
                 <p className="text-xs text-gray-500 leading-relaxed">All inputs feature the morphing vertical side bar for consistent status indication. This unifies inputs, selects, and textareas into a single visual language.</p>
             </InfoBox>
          </div>

          {/* COLUMN 2: States & Validation */}
          <div className="space-y-10">
             <SubsectionHeader title="States & Validation" />
             
             <div className="space-y-6">
                 {/* Loading State */}
                <BlobInput 
                    label="Checking Promo Code..." 
                    value={promoCode}
                    placeholder="Try typing..."
                    onChange={(e) => setPromoCode(e.target.value)}
                    icon="fa-tag"
                    validationStatus="loading"
                />

                {/* Error State */}
                <BlobInput 
                    label="Live Email Check" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    icon="fa-envelope"
                    validationStatus="error"
                    validationMessage="Please enter a valid email address."
                />

                {/* Success State */}
                <BlobInput 
                    label="Username Check" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    icon="fa-user"
                    validationStatus="success"
                    validationMessage="Username available!"
                />
             </div>

             <InfoBox variant="primary" title="Sidebar Feedback">
                 <p className="text-xs text-gray-500 leading-relaxed">Observe the sidebar (right) transform into a rotating cookie when loading, or change color for success/error states. Layout remains stable during loading.</p>
             </InfoBox>
          </div>

          {/* COLUMN 3: Specialized Controls */}
          <div className="space-y-10">
             <SubsectionHeader title="Specialized Controls" />
             
             <div className="space-y-8">
                
                {/* Boxed Quantity */}
                <div>
                    <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Boxed Quantity</label>
                    <BlobNumber 
                        value={qty} 
                        onChange={(e) => setQty(Number(e.target.value))} 
                        validationStatus={qty > 100 ? 'error' : undefined} // Interactive demo
                    />
                    {qty > 100 && <span className="text-[9px] text-red-500 font-bold pl-2 mt-1 block">Max limit reached</span>}
                </div>

                {/* Slider */}
                <div className="bg-gray-50 p-5 rounded-[2rem] border border-gray-100">
                    <BlobSlider 
                        label="Complexity"
                        value={sliderVal} 
                        onChange={setSliderVal} 
                    />
                </div>

                {/* Small Select */}
                <div>
                     <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Inline / Small Select</label>
                     <BlobInput 
                        as="select" 
                        size="sm"
                        defaultValue="Option A"
                     >
                        <option>Option A</option>
                        <option>Option B</option>
                     </BlobInput>
                </div>

                {/* Disabled */}
                <div>
                    <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Disabled Field</label>
                    <BlobInput 
                        disabled
                        icon="fa-ban"
                        defaultValue="Archived Item"
                    />
                </div>

             </div>

             <InfoBox variant="info" title="Full Coverage">
                 <p className="text-xs text-gray-500 leading-relaxed">Sliders and Quantity inputs now fully participate in the Status Rail ecology, accepting validation states and aligning with the right-edge layout.</p>
             </InfoBox>
          </div>
       </div>
    </section>
  );
};
