import React, { useState } from 'react';
import { TextureOverlay } from './TextureOverlay';
import { Icon } from './ui/Icon';
import { useTilt } from '../hooks/useTilt';

interface CreditCardViewProps {
  brand: 'visa' | 'mastercard' | 'amex';
  last4: string;
  expiry: string;
  holder?: string;
  cvv?: string;
  isDefault?: boolean;
  className?: string;
}

export const CreditCardView: React.FC<CreditCardViewProps> = ({
  brand,
  last4,
  expiry,
  holder = "JANE STICKER",
  cvv = "123",
  isDefault = false,
  className = ''
}) => {
  const [flipped, setFlipped] = useState(false);
  
  // Use Tilt Hook
  const { 
      containerRef, 
      rotateRef, 
      isHovering,
      handleMouseMove, 
      handleMouseEnter, 
      handleMouseLeave 
  } = useTilt({
      maxRotation: 20,
      scaleOnHover: 1.05
  });

  const brandColors = {
    visa: 'bg-gradient-to-br from-[#1A1F71] to-[#2A3599]',
    mastercard: 'bg-gradient-to-br from-gray-900 via-gray-800 to-black',
    amex: 'bg-gradient-to-br from-[#006FCF] to-[#004BA0]'
  };

  const brandIcon = {
    visa: 'fa-cc-visa',
    mastercard: 'fa-cc-mastercard',
    amex: 'fa-cc-amex'
  };

  return (
    <div className={`perspective-1000 ${className}`}>
        <div 
            ref={containerRef}
            onClick={() => setFlipped(!flipped)}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="w-full h-full"
        >
            <div
                ref={rotateRef}
                className={`
                    relative w-full aspect-[1.586/1] rounded-[var(--radius-md)]
                    transition-transform duration-500 ease-out transform-style-3d cursor-pointer shadow-xl
                    hover:shadow-2xl
                `}
                style={{
                    // When flipped, override the tilt transform with a hard rotation
                    transform: flipped ? 'rotateX(180deg)' : undefined,
                    transition: isHovering && !flipped ? 'none' : 'transform 0.5s ease-out'
                }}
            >
                {/* --- FRONT FACE --- */}
                <div className={`absolute inset-0 backface-hidden rounded-[var(--radius-md)] overflow-hidden ${brandColors[brand]} p-6 flex flex-col justify-between text-white shadow-inner`}>
                    <TextureOverlay type="grain" opacity={0.3} />
                    
                    {/* Holographic Shine */}
                    <div 
                        className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 pointer-events-none"
                        style={{ 
                            // Use CSS variables for shine movement if needed, or simple animation
                            // For simplicity with new hook, we use a subtle static gradient or animated by CSS class
                        }}
                    ></div>

                    <div className="flex justify-between items-start relative z-10">
                        <div className="w-12 h-9 bg-yellow-200/20 backdrop-blur-sm rounded-md border border-yellow-200/30 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 border border-white/20 rounded-md"></div>
                            <div className="w-full h-[1px] bg-white/20 absolute top-1/2 -translate-y-1/2"></div>
                            <div className="h-full w-[1px] bg-white/20 absolute left-1/3"></div>
                        </div>
                        {isDefault && (
                            <div className="bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border border-white/10">
                                Default
                            </div>
                        )}
                    </div>

                    <div className="relative z-10">
                        <div className="font-mono text-xl md:text-2xl tracking-widest mb-4 drop-shadow-md">
                            •••• •••• •••• {last4}
                        </div>
                        
                        <div className="flex justify-between items-end">
                            <div>
                                <div className="text-[8px] uppercase opacity-60 font-bold mb-0.5">Card Holder</div>
                                <div className="font-bold tracking-widest text-sm uppercase">{holder}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-[8px] uppercase opacity-60 font-bold mb-0.5">Expires</div>
                                <div className="font-mono text-sm">{expiry}</div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-6 right-6 text-4xl opacity-80">
                        <Icon name={brandIcon[brand]} style="brands" size="xl" aria-hidden="true" />
                    </div>
                </div>

                {/* --- BACK FACE --- */}
                <div className={`absolute inset-0 backface-hidden rounded-[var(--radius-md)] overflow-hidden bg-gray-800 rotate-x-180 p-6 flex flex-col justify-between text-white shadow-inner`} style={{ transform: 'rotateX(180deg)' }}>
                    <TextureOverlay type="grid" opacity={0.1} />
                    
                    <div className="absolute top-6 left-0 right-0 h-10 bg-black"></div>

                    <div className="mt-14 relative z-10">
                        <div className="flex justify-end gap-2 items-center">
                            <div className="flex-1 h-8 bg-white/10 border border-white/5 bg-stripes-white rounded"></div>
                            <div className="bg-white text-gray-900 px-2 py-1 h-8 flex items-center justify-center font-mono font-bold rounded">
                                {cvv}
                            </div>
                        </div>
                        <div className="text-[8px] text-right mt-1 opacity-60 uppercase font-bold">Security Code</div>
                    </div>

                    <div className="relative z-10 flex items-center justify-between opacity-50">
                        <Icon name="fa-undo" size="xl" aria-hidden="true" />
                        <div className="text-[8px] uppercase font-bold tracking-widest">Customer Service: 800-555-0199</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div 
            className="absolute -bottom-8 left-4 right-4 h-4 bg-black/20 blur-xl rounded-full transition-all duration-300 pointer-events-none"
            style={{ 
                transform: `scale(${flipped ? 0.9 : 1})`,
                opacity: flipped ? 0.1 : 0.3 
            }}
        ></div>
    </div>
  );
};