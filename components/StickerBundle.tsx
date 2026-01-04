import React, { useState } from 'react';
import { useTilt } from '../hooks/useTilt';
import { TextureOverlay } from './TextureOverlay';
import { HeadingS, Label } from './ui/Typography';
import { Icon } from './ui/Icon';
import { Button } from './ui/Button';


export interface BundleItem {
  id: string;
  image: string; // Emoji or Image URL
  color: string; // Tailwind bg class
  rotate: number; // Initial rotation offset
}

interface StickerBundleProps {
  title: string;
  price: string;
  count: number;
  items: BundleItem[];
  className?: string;
  onAddToCart?: () => void;
}

export const StickerBundle: React.FC<StickerBundleProps> = ({
  title,
  price,
  count,
  items,
  className = '',
  onAddToCart
}) => {
  const [stack, setStack] = useState(items);
  const [isAnimating, setIsAnimating] = useState(false);

  // Tilt for the whole container
  const { 
      containerRef, 
      rotateRef, 
      glareRef,
      handleMouseMove, 
      handleMouseEnter, 
      handleMouseLeave 
  } = useTilt({
      maxRotation: 8,
      scaleOnHover: 1.05
  });

  const handleCycle = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (isAnimating) return;

      setIsAnimating(true);
      
      // Allow the animation to play out before swapping data
      setTimeout(() => {
          setStack(prev => {
              const newStack = [...prev];
              const top = newStack.shift();
              if (top) newStack.push(top);
              return newStack;
          });
          setIsAnimating(false);
      }, 300);
  };

  return (
    <div className={`relative group ${className}`}>
        {/* Main 3D Container */}
        <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative w-full aspect-[4/5] perspective-1000 cursor-pointer"
            onClick={handleCycle}
        >
            <div 
                ref={rotateRef}
                className="w-full h-full transform-style-3d relative transition-transform duration-300 ease-out"
            >
                {/* The Stack */}
                {stack.map((item, index) => {
                    const isTop = index === 0;
                    const isBottom = index === stack.length - 1;
                    
                    // Z-Index: Reverse order so first item is on top
                    const zIndex = stack.length - index;
                    
                    // Calculate visual offsets
                    // Top card is straight(er), others are messy
                    // On Hover: Fan out
                    const fanRotation = (index - (stack.length / 2)) * 10;
                    const fanX = (index - (stack.length / 2)) * 20;
                    
                    return (
                        <div
                            key={item.id}
                            className={`
                                absolute inset-0 rounded-[var(--radius-xl)] border border-black/5 shadow-md
                                flex items-center justify-center text-6xl select-none
                                transition-all duration-500 cubic-bezier(0.23, 1, 0.32, 1)
                                ${item.color}
                                ${isTop && isAnimating ? 'animate-flyOff' : ''}
                            `}
                            style={{
                                zIndex,
                                transformOrigin: 'bottom center',
                                // CSS Variables for dynamic transforms
                                // Default: Stacked messy pile
                                // Hover: Fanned out
                                '--base-rot': `${item.rotate}deg`,
                                '--hover-rot': `${fanRotation}deg`,
                                '--hover-x': `${fanX}px`,
                            } as React.CSSProperties}
                        >
                            {/* Inner Card Content */}
                            <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-[inherit]">
                                <TextureOverlay type="grain" opacity={0.15} />
                                <div className="transform transition-transform duration-500 group-hover:scale-110 drop-shadow-xl">
                                    {item.image}
                                </div>
                                
                                {/* Top Card Gloss */}
                                {isTop && (
                                    <div 
                                        ref={glareRef}
                                        className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 pointer-events-none opacity-0 transition-opacity duration-300" 
                                    />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
            
            {/* Hover Instruction */}
            <div className="absolute top-4 right-4 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 pointer-events-none">
                <span className="bg-black/80 backdrop-blur text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg shadow-xl">
                    Click to Cycle
                </span>
            </div>
        </div>

        {/* Info Block (Below Stack) */}
        <div className="mt-6 flex items-end justify-between px-2">
            <div>
                <Label className="text-gray-400 mb-1 block">Bundle</Label>
                <HeadingS className="text-gray-900 mb-1">{title}</HeadingS>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                    <span>{count} Stickers</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span className="text-[var(--primary)]">{price}</span>
                </div>
            </div>
            <Button
                onClick={(e) => { e.stopPropagation(); onAddToCart?.(); }}
                icon="fa-plus"
                size="lg"
                variant="default"
                className="w-12 h-12 rounded-2xl bg-gray-900 text-white shadow-lg hover:scale-105 hover:bg-[var(--primary)]"
            />
        </div>

        {/* Global Styles for the Card Transforms */}
        <style>{`
            /* Default State: Messy Pile */
            .group .absolute {
                transform: rotate(var(--base-rot)) translate(0, 0);
            }
            
            /* Hover State: Fan Out */
            .group:hover .absolute {
                transform: rotate(var(--hover-rot)) translate(var(--hover-x), -10px);
                box-shadow: -10px 10px 30px rgba(0,0,0,0.1);
            }

            /* Top Card always stays visible relative to others but moves slightly */
            .group:hover .absolute:first-child {
                transform: rotate(0deg) translate(0, -20px) scale(1.05);
                box-shadow: 0 20px 40px -10px rgba(0,0,0,0.2);
            }

            /* Fly Off Animation */
            @keyframes flyOff {
                0% { transform: translate(0, -20px) rotate(0deg) scale(1.05); opacity: 1; }
                40% { transform: translate(60px, -100px) rotate(20deg) scale(1.1); opacity: 1; }
                50% { z-index: 0; opacity: 0.5; }
                100% { transform: translate(0, 0) rotate(var(--base-rot)) scale(1); z-index: 0; opacity: 1; }
            }
            .animate-flyOff {
                animation: flyOff 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
            }
        `}</style>
    </div>
  );
};
