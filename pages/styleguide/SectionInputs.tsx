import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { BlobInput } from '../../components/BlobInput';
import { BlobNumber } from '../../components/BlobNumber';
import { BlobSlider } from '../../components/BlobSlider';
import { Select } from '../../components/ui/Select';
import { SubsectionHeader } from './StyleGuideUtils';
import { InfoBox } from '../../components/InfoBox';

export const SectionInputs: React.FC = () => {
  const [email, setEmail] = useState('user@example.com');
  const [username, setUsername] = useState('stickersnack');
  const [promoCode, setPromoCode] = useState('');
  
  const [qty, setQty] = useState(50);
  const [sliderVal, setSliderVal] = useState(75);
  const [selectValue, setSelectValue] = useState<string | number>('Matte Vinyl');
  const [smallSelectValue, setSmallSelectValue] = useState<string | number>('Option A');
  const [searchableSelect, setSearchableSelect] = useState<string | number>();
  const [multiSelect, setMultiSelect] = useState<string | number | (string | number)[]>([]);
  const [errorSelect, setErrorSelect] = useState<string | number>();
  const [groupedSelect, setGroupedSelect] = useState<string | number>();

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

                <Select
                    label="Select Dropdown"
                    options={[
                        { value: 'Matte Vinyl', label: 'Matte Vinyl' },
                        { value: 'Holographic', label: 'Holographic' },
                        { value: 'Glitter', label: 'Glitter' }
                    ]}
                    value={selectValue}
                    onChange={setSelectValue}
                />
             </div>
             
             <InfoBox variant="default" title="Unified Ecology">
                 <p className="text-xs text-gray-500 leading-relaxed">All inputs feature the morphing vertical side bar for consistent status indication. The Select component provides a consistent dropdown experience with search, multi-select, and validation support.</p>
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
                     <Select
                        options={[
                            { value: 'Option A', label: 'Option A' },
                            { value: 'Option B', label: 'Option B' }
                        ]}
                        value={smallSelectValue}
                        onChange={setSmallSelectValue}
                        size="sm"
                     />
                </div>

                {/* Searchable Select */}
                <div>
                     <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Searchable Select</label>
                     <Select
                        options={[
                            { value: 'apple', label: 'Apple' },
                            { value: 'banana', label: 'Banana' },
                            { value: 'cherry', label: 'Cherry' },
                            { value: 'date', label: 'Date' },
                            { value: 'elderberry', label: 'Elderberry' }
                        ]}
                        value={searchableSelect}
                        onChange={setSearchableSelect}
                        searchable
                        placeholder="Search fruits..."
                        size="sm"
                     />
                </div>

                {/* Multi-Select */}
                <div>
                     <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Multi-Select</label>
                     <Select
                        options={[
                            { value: 'red', label: 'Red' },
                            { value: 'green', label: 'Green' },
                            { value: 'blue', label: 'Blue' },
                            { value: 'yellow', label: 'Yellow' }
                        ]}
                        value={multiSelect}
                        onChange={setMultiSelect}
                        multiple
                        placeholder="Select colors..."
                        size="sm"
                     />
                </div>

                {/* Error State Select */}
                <div>
                     <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Error State</label>
                     <Select
                        options={[
                            { value: 'option1', label: 'Option 1' },
                            { value: 'option2', label: 'Option 2' }
                        ]}
                        value={errorSelect}
                        onChange={setErrorSelect}
                        error="Please select a valid option"
                        size="sm"
                     />
                </div>

                {/* Disabled Select */}
                <div>
                     <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Disabled Select</label>
                     <Select
                        options={[
                            { value: 'disabled1', label: 'Option 1' },
                            { value: 'disabled2', label: 'Option 2' }
                        ]}
                        value="disabled1"
                        onChange={() => {}}
                        disabled
                        size="sm"
                     />
                </div>

                {/* Grouped Options */}
                <div>
                     <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Grouped Options</label>
                     <Select
                        options={[
                            { value: 'fruit-apple', label: 'Apple', group: 'Fruits' },
                            { value: 'fruit-banana', label: 'Banana', group: 'Fruits' },
                            { value: 'veg-carrot', label: 'Carrot', group: 'Vegetables' },
                            { value: 'veg-broccoli', label: 'Broccoli', group: 'Vegetables' }
                        ]}
                        value={groupedSelect}
                        onChange={setGroupedSelect}
                        placeholder="Select item..."
                        size="sm"
                     />
                </div>

                {/* Disabled BlobInput */}
                <div>
                    <label className="text-[9px] font-black uppercase tracking-wider text-gray-400 block mb-2 pl-1">Disabled Field</label>
                    <BlobInput 
                        disabled
                        icon="fa-ban"
                        defaultValue="Archived Item"
                    />
                </div>

             </div>

             <InfoBox variant="info" title="Select Component Features">
                 <p className="text-xs text-gray-500 leading-relaxed">The Select component supports search, multi-select, grouped options, error states, disabled states, and custom sizing. Use it instead of BlobInput as="select" for all dropdown needs. It provides consistent styling with Surface components and proper accessibility.</p>
             </InfoBox>
          </div>
       </div>
    </section>
  );
};
