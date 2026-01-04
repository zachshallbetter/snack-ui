import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { CreditCardView } from '../../components/CreditCardView';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { TextureOverlay } from '../../components/TextureOverlay';
import { BlobInput } from '../../components/BlobInput';
import { ToggleGroup } from '../../components/ToggleGroup';

import { HeadingS, Label, Mono } from '../../components/ui/Typography';

export const SectionWidgets: React.FC = () => {
  // Commerce State
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [shippingMethod, setShippingMethod] = useState('std');
  const [promoCode, setPromoCode] = useState('');

  // Calculations
  const basePrice = 24.00;
  const shippingCost = shippingMethod === 'exp' ? 12.00 : 0;
  const discount = promoCode.toLowerCase() === 'sticker' ? 5.00 : 0;
  const total = basePrice + shippingCost - discount;

  return (
    <section>
       <StyleGuideHeader number="11" title="Rich Widgets" />
       
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* --- LEFT: CONFIGURATION (Mission Control) --- */}
          <div>
            <SubsectionHeader title="Checkout Configuration" icon="fa-sliders-h" />
            
            <div className="space-y-8">
                 
                 {/* 1. SHIPPING VISUALIZER */}
                 <div className="bg-gray-900 rounded-[var(--radius-xl)] p-6 text-white relative overflow-hidden shadow-xl">
                     {/* Abstract Map Background */}
                     <div className="absolute inset-0 opacity-20 pointer-events-none">
                         <div className="absolute top-1/2 left-4 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]"></div>
                         <div className="absolute top-1/2 right-4 w-3 h-3 bg-white/30 rounded-full border border-white"></div>
                         {/* Route Line */}
                         <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                             <path 
                                d="M 20 50 Q 50 20 95 50" 
                                fill="none" 
                                stroke="white" 
                                strokeWidth="2" 
                                strokeDasharray="6 6"
                                className={`transition-all duration-1000 ${shippingMethod === 'exp' ? 'animate-[dash_1s_linear_infinite] opacity-100' : 'opacity-30'}`}
                             />
                         </svg>
                     </div>
                     <style>{`
                        @keyframes dash {
                            to { stroke-dashoffset: -12; }
                        }
                     `}</style>

                     <div className="relative z-10 flex justify-between items-center mb-6">
                         <Label className="text-white/60">Shipping Mode</Label>
                         <div className="bg-white/10 backdrop-blur px-2 py-1 rounded-lg border border-white/10">
                             <Mono className="text-white bg-transparent border-none p-0">{shippingMethod === 'exp' ? '1-DAY' : '5-7 DAYS'}</Mono>
                         </div>
                     </div>

                     <div className="relative z-10">
                         <ToggleGroup
                             options={[
                                 { 
                                     value: 'std', 
                                     label: (
                                         <div className="flex flex-col items-center gap-1">
                                             <Icon name="fa-truck" size="xl" className="mb-1" aria-hidden="true" />
                                             <span className="text-[10px] font-bold uppercase tracking-widest">Standard</span>
                                             <span className="text-[9px] opacity-60">Free</span>
                                         </div>
                                     )
                                 },
                                 { 
                                     value: 'exp', 
                                     label: (
                                         <div className="flex flex-col items-center gap-1">
                                             <Icon name="fa-rocket" size="xl" className="mb-1" aria-hidden="true" />
                                             <span className="text-[10px] font-bold uppercase tracking-widest">Express</span>
                                             <span className="text-[9px] opacity-80">+$12.00</span>
                                         </div>
                                     )
                                 }
                             ]}
                             value={shippingMethod}
                             onChange={(val) => setShippingMethod(val as 'std' | 'exp')}
                             variant="dark"
                             blobColor="bg-[var(--primary)]"
                             className="bg-transparent border-gray-700"
                         />
                     </div>
                 </div>

                 {/* 2. PAYMENT SELECTOR (Wallet Stack) */}
                 <div className="space-y-4">
                     <Label className="pl-4">Payment Method</Label>
                     
                     <div className="flex flex-col gap-3">
                         {/* Credit Card Option */}
                         <div className={`rounded-[2rem] border transition-all duration-300 overflow-hidden ${paymentMethod === 'card' ? 'bg-white border-pink-200 shadow-lg scale-[1.02]' : 'bg-white border-gray-100 hover:border-gray-200'}`}>
                             <button 
                                onClick={() => setPaymentMethod('card')}
                                className="w-full p-4 flex items-center justify-between text-left"
                               
                             >
                                 <div className="flex items-center gap-4">
                                     <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${paymentMethod === 'card' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                         <Icon name="fa-credit-card" size="md" aria-hidden="true" />
                                     </div>
                                     <span className="text-sm font-bold text-gray-900">Credit Card</span>
                                 </div>
                                 <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-[var(--primary)]' : 'border-gray-200'}`}>
                                     {paymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-[var(--primary)]"></div>}
                                 </div>
                             </button>
                             
                             {/* Embedded Form */}
                             <div className={`transition-all duration-500 ease-spring overflow-hidden ${paymentMethod === 'card' ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                 <div className="p-4 pt-0 space-y-3">
                                     <BlobInput 
                                        placeholder="Cardholder Name" 
                                        defaultValue="Jane Sticker"
                                        icon="fa-user"
                                        className="bg-gray-50 border-transparent"
                                        size="sm"
                                     />
                                     <div className="grid grid-cols-2 gap-3">
                                         <div className="bg-gray-50 rounded-xl px-3 py-2 text-xs text-gray-400 font-mono border border-gray-100 flex items-center gap-2">
                                             <Icon name="fa-lock" size="xs" aria-hidden="true" />
                                             Secure
                                         </div>
                                         <div className="text-[10px] text-gray-400 flex items-center justify-end">
                                             Encrypted 256-bit
                                         </div>
                                     </div>
                                 </div>
                             </div>
                         </div>

                         {/* Apple Pay Option */}
                         <div className={`rounded-[2rem] border transition-all duration-300 ${paymentMethod === 'apple' ? 'bg-black text-white border-black shadow-lg scale-[1.02]' : 'bg-white border-gray-100'}`}>
                             <button 
                                onClick={() => setPaymentMethod('apple')}
                                className="w-full p-4 flex items-center justify-between text-left"
                               
                             >
                                 <div className="flex items-center gap-4">
                                     <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${paymentMethod === 'apple' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                         <Icon name="fa-apple" style="brands" size="lg" aria-hidden="true" />
                                     </div>
                                     <span className={`text-sm font-bold ${paymentMethod === 'apple' ? 'text-white' : 'text-gray-900'}`}>Apple Pay</span>
                                 </div>
                                 <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'apple' ? 'border-white' : 'border-gray-200'}`}>
                                     {paymentMethod === 'apple' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                                 </div>
                             </button>
                         </div>
                     </div>
                 </div>
            </div>
          </div>

          {/* --- RIGHT: LIVE SUMMARY (Smart Receipt) --- */}
          <div className="flex flex-col items-center">
            <SubsectionHeader title="Live Transaction" icon="fa-receipt" />
            
            <div className="relative w-full max-w-sm perspective-1000">
                 
                 {/* The Floating Card (Visual Anchor) */}
                 <div className="absolute top-0 left-4 right-4 z-20 transform transition-all duration-700 hover:-translate-y-2 hover:rotate-1">
                     <CreditCardView 
                        brand="visa"
                        last4="4242"
                        expiry="12/28"
                        holder="JANE STICKER"
                        className={`shadow-2xl transition-all duration-500 ${paymentMethod !== 'card' ? 'grayscale opacity-50 scale-95' : 'opacity-100 scale-100'}`}
                     />
                 </div>

                 {/* The Receipt (Slips out from under) */}
                 <div className="pt-32 relative z-10">
                     <div className="bg-white w-full shadow-2xl relative overflow-hidden" style={{ borderRadius: '1.5rem 1.5rem 0 0' }}>
                         <TextureOverlay type="paper" opacity={0.4} />
                         
                         {/* Receipt Header */}
                         <div className="p-8 pb-4 pt-24 text-center border-b border-dashed border-gray-200 relative">
                             <div className="inline-block bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md mb-2 border border-emerald-100">
                                 Verified Merchant
                             </div>
                             <HeadingS className="mb-1 text-gray-900">Sticker Snack</HeadingS>
                             <Mono className="text-gray-400 text-[10px] bg-transparent border-none">REF: #8821-XQ</Mono>
                             
                             {/* Punch Hole */}
                             <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-900 rounded-full"></div>
                         </div>

                         {/* Line Items */}
                         <div className="p-8 py-6 space-y-3 font-mono text-xs text-gray-600">
                             <div className="flex justify-between">
                                 <span>Subtotal</span>
                                 <span className="font-bold">${basePrice.toFixed(2)}</span>
                             </div>
                             <div className="flex justify-between text-pink-600">
                                 <span>Shipping ({shippingMethod === 'exp' ? 'Express' : 'Std'})</span>
                                 <span className="font-bold">{shippingCost > 0 ? `$${shippingCost.toFixed(2)}` : 'FREE'}</span>
                             </div>
                             {discount > 0 && (
                                 <div className="flex justify-between text-emerald-600">
                                     <span>Promo Code</span>
                                     <span className="font-bold">-${discount.toFixed(2)}</span>
                                 </div>
                             )}
                         </div>

                         {/* Total Area */}
                         <div className="bg-gray-50 p-8 pt-6 border-t border-gray-100">
                             <div className="flex justify-between items-end mb-6">
                                 <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Due</span>
                                 <span className="text-4xl font-black text-gray-900 tracking-tighter">${total.toFixed(2)}</span>
                             </div>

                             {/* Promo Input integrated into receipt */}
                             <div className="mb-4">
                                <BlobInput 
                                    placeholder="PROMO CODE?"
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    className="bg-white border-gray-200 text-center uppercase placeholder:normal-case"
                                    size="sm"
                                    validationStatus={discount > 0 ? 'success' : undefined}
                                />
                             </div>

                             <button className="w-full py-4 bg-gray-900 text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-[var(--primary)] hover:shadow-pink-200 transition-all active:scale-95 group transform-gpu">
                                 <span className="group-hover:hidden">Confirm & Pay</span>
                                 <span className="hidden group-hover:inline-block animate-pulse">Process Payment</span>
                             </button>
                         </div>

                         {/* Jagged Bottom Edge (SVG) */}
                         <div className="absolute bottom-0 left-0 right-0 h-3 translate-y-[99%] z-20 w-full text-gray-50">
                             <svg className="w-full h-full fill-current" preserveAspectRatio="none" viewBox="0 0 20 10">
                                 <path d="M0,0 L2,10 L4,0 L6,10 L8,0 L10,10 L12,0 L14,10 L16,0 L18,10 L20,0 V0 H0 Z" />
                             </svg>
                         </div>
                     </div>
                     
                     {/* Shadow for the floating receipt effect */}
                     <div className="absolute -bottom-4 left-4 right-4 h-4 bg-black/10 blur-xl rounded-full"></div>
                 </div>
            </div>
          </div>

       </div>
    </section>
  );
};