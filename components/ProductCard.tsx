
import React, { useState, useRef, memo } from 'react';
import { Product } from '../types';
import { TextureOverlay } from './TextureOverlay';
import { RippleButton } from './RippleButton';
import { HeadingS, Label } from './Typography';
import { Badge } from './Badge';
import { useTilt } from '../hooks/useTilt';
import { useParticles } from '../hooks/useParticles';
import { CardBack } from './CardBack';

export type CardAspectRatio = 'square' | 'portrait' | 'wide';

interface ProductCardProps {
  product: Product;
  index?: number;
  onAddToCart?: (product: Product, size: string) => void;
  onToggleSave?: (product: Product) => void;
  className?: string;
  displayMode?: 'standard' | 'sale' | 'bundle';
  customActions?: React.ReactNode;
  aspectRatio?: CardAspectRatio;
  cartQuantity?: number;
}

const SIZES = [
    { id: 'S', label: '2"', scale: 0.85, priceMod: -1, name: 'Small' },
    { id: 'M', label: '3"', scale: 1, priceMod: 0, name: 'Medium' },
    { id: 'L', label: '4"', scale: 1.25, priceMod: 2, name: 'Large' }
];

export const ProductCard = memo<ProductCardProps>(({ 
  product, 
  index = 0, 
  onAddToCart, 
  onToggleSave,
  className = '', 
  displayMode = 'standard',
  customActions,
  aspectRatio = 'portrait',
  cartQuantity = 0
}) => {
  const isSale = displayMode === 'sale' && product.salePrice;
  const isBundle = displayMode === 'bundle' && product.images && product.images.length > 0;
  const isAdded = cartQuantity > 0;
  
  // Hooks
  const { 
      containerRef, 
      rotateRef, 
      glareRef, 
      isHovering, 
      handleMouseMove, 
      handleMouseEnter, 
      handleMouseLeave 
  } = useTilt({
      maxRotation: 5,
      scaleOnHover: 1.02
  });
  
  const { particles, spawn } = useParticles();

  // State
  const [sizeIndex, setSizeIndex] = useState(1); 
  const [stickerPop, setStickerPop] = useState(false);
  const [isPopping, setIsPopping] = useState(false); // Save button
  const [isFlipped, setIsFlipped] = useState(false);

  // Derived Values
  const currentSize = SIZES[sizeIndex];
  const basePrice = isSale && product.salePrice ? product.salePrice : product.price;
  const finalPrice = Math.max(0, basePrice + currentSize.priceMod);

  const textureType = product.texture || 'grain';
  const isHolo = textureType === 'holographic';
  const isGlitter = textureType === 'glitter';

  // Background Logic: 
  const bgColor = isAdded ? 'bg-cyan-50' : (product.isSaved ? 'bg-[var(--banana)]' : 'bg-white');
  
  // Shadow Logic: Applied directly to the container
  const shadowClass = isAdded 
    ? 'shadow-[0_20px_60px_-12px_rgba(59,130,246,0.3)]'
    : 'shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.1)]';

  const aspectClass = 
    aspectRatio === 'square' ? 'aspect-square' : 
    aspectRatio === 'wide' ? 'aspect-video' : 
    'aspect-[4/5]';

  // Handlers
  const handleSaveClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      setIsPopping(true);
      setTimeout(() => setIsPopping(false), 400);
      if (onToggleSave) onToggleSave(product);
  }

  const handleDetailsClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      setIsFlipped(true);
  }

  const handleStickerClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      setSizeIndex((prev) => (prev + 1) % SIZES.length);
      setStickerPop(true);
      setTimeout(() => setStickerPop(false), 300);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      if (onAddToCart) onAddToCart(product, currentSize.name);
      
      setStickerPop(true);
      setTimeout(() => setStickerPop(false), 300);
      spawn(`+1 ${currentSize.name}`);
  };

  return (
    <div 
      ref={containerRef}
      data-component="product-card"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative w-full ${aspectClass} perspective-1000 ${isHovering ? 'z-50' : 'z-auto'} ${className}`}
      style={{ 
          animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
          animationDelay: `${index * 50}ms`,
          opacity: 0
      }}
    >
      <div 
          ref={rotateRef}
          className={`w-full h-full rounded-[2.5rem] transform-style-3d relative overflow-hidden ${shadowClass} transform-gpu`}
          style={{
              transition: isHovering ? 'none' : 'transform 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
          }}
      >
              {/* Background Layer */}
              <div className={`absolute inset-0 ${bgColor} transition-colors duration-500 ease-out`}>
                  <TextureOverlay type={isGlitter ? 'glitter' : 'grain'} opacity={isGlitter ? 0.3 : 0.15} />
                  
                  {/* Glare Overlay */}
                  <div 
                      ref={glareRef}
                      className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                      style={{
                          opacity: 0,
                          background: isHolo 
                              ? `linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.3) 30%, rgba(255,0,255,0.2) 40%, rgba(0,255,255,0.2) 50%, transparent 80%)`
                              : `radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.3) 0%, transparent 60%)`,
                          backgroundSize: isHolo ? '200% 200%' : '100% 100%',
                          mixBlendMode: 'overlay',
                      }}
                  />
              </div>

              {/* Content Container */}
              <div className="absolute inset-0 flex flex-col transform-style-3d p-6 z-10">
                    
                    {/* TOP HEADER */}
                    <div className="flex justify-between items-start z-30 transform-style-3d">
                        <div className="flex flex-col gap-2 items-start pointer-events-none">
                            <div className={`transition-all duration-[var(--duration-slower)] ease-[var(--ease-spring)] origin-left ${isAdded ? 'opacity-100 scale-100' : 'opacity-0 scale-75 h-0 overflow-hidden'}`}>
                                <div className="bg-white/95 backdrop-blur-sm border border-white/80 text-gray-900 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-pulse"></div>
                                    <span className="text-[9px] font-black uppercase tracking-wide">{cartQuantity} in bag</span>
                                </div>
                            </div>
                            {(isSale || isBundle) && (
                                <div className="pointer-events-auto">
                                    <Badge variant={isSale ? 'warning' : 'accent-violet'} className="shadow-sm border-white/50">
                                        {isSale ? 'Sale' : 'Bundle'}
                                    </Badge>
                                </div>
                            )}
                        </div>

                        <div className="pointer-events-auto flex items-center gap-2">
                            <RippleButton 
                                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/50 text-gray-400 hover:bg-white hover:text-[var(--primary)] shadow-sm transition-colors border border-transparent hover:border-pink-100"
                                onClick={handleDetailsClick}
                                title="View Details"
                                pressScale={0.85}
                            >
                                <i className="fas fa-info text-xs"></i>
                            </RippleButton>

                            {customActions ? customActions : (
                                <RippleButton 
                                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] shadow-sm ${product.isSaved ? 'bg-white text-amber-400' : 'bg-white/50 text-gray-400 hover:bg-white hover:text-pink-500'} ${isPopping ? 'scale-125' : 'scale-100'}`}
                                    onClick={handleSaveClick}
                                    title={product.isSaved ? "Unsave" : "Save to Collection"}
                                    pressScale={0.8}
                                >
                                    <i className={`fas fa-star ${product.isSaved ? 'text-sm' : 'text-xs'} transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] ${isPopping ? 'rotate-180' : ''}`}></i>
                                </RippleButton>
                            )}
                        </div>
                    </div>

                    {/* IMAGE AREA */}
                    <div className="flex-1 flex items-center justify-center transform-style-3d relative z-20 -mt-2 mb-2">
                        <div className="relative group/sticker cursor-pointer" onClick={handleStickerClick}>
                            {/* Size Badge - Floating freely outside bounds */}
                            <div className={`absolute -top-4 -right-8 z-20 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm border border-white/80 transform transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] ${isHovering && !isFlipped ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-90'}`}>
                                <span className="text-[9px] font-black text-gray-900 uppercase tracking-wide whitespace-nowrap">
                                    {currentSize.label} • {currentSize.name}
                                </span>
                            </div>

                            <div 
                                className={`text-[8.5rem] md:text-[10rem] leading-none transition-all duration-[var(--duration-slow)] ease-[var(--ease-spring)] select-none ${stickerPop ? 'scale-110 filter brightness-110' : ''}`}
                                style={{
                                    transform: `translateZ(${stickerPop ? '60px' : '30px'}) scale(${currentSize.scale}) rotate(${stickerPop ? '3deg' : '0deg'})`,
                                    filter: `drop-shadow(0 ${10 + (currentSize.scale * 5)}px ${15 + (currentSize.scale * 5)}px rgba(0,0,0,0.15)) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff)`
                                }}
                            >
                                {product.image}
                            </div>
                            
                            {/* Tooltip - Can bleed out bottom */}
                            <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full text-[8px] font-bold text-gray-300 uppercase tracking-widest transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] pointer-events-none mt-4 whitespace-nowrap ${isHovering && !isFlipped ? 'opacity-100 translate-y-2' : 'opacity-0 translate-y-0'}`}>
                                Tap to Resize
                            </div>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="relative z-20 mt-auto pt-2">
                        <div className="flex items-end justify-between gap-4" style={{ transform: 'translateZ(10px)' }}>
                            <div className="flex-1 min-w-0">
                                <Label className="mb-0.5 block opacity-70 truncate">{product.type}</Label>
                                <HeadingS className="mb-1 tracking-tight truncate text-gray-900">{product.name}</HeadingS>
                                <div className="flex items-baseline gap-2">
                                    <span className={`text-lg font-black ${isSale ? 'text-[var(--orange)]' : 'text-gray-900'}`}>${finalPrice.toFixed(2)}</span>
                                    {isSale && <span className="text-xs font-bold line-through text-gray-400 decoration-gray-400/50">${(product.price + currentSize.priceMod).toFixed(2)}</span>}
                                </div>
                            </div>

                            <div className="relative">
                                {/* Particles - Floating freely upwards outside card */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none w-24 h-48 flex justify-center items-end overflow-visible">
                                    {particles.map((p) => (
                                        <div 
                                            key={p.id}
                                            className="absolute bottom-0 text-sm font-black text-[var(--cyan)] animate-[floatUp_0.8s_ease-out_forwards] whitespace-nowrap shadow-sm"
                                            style={{ 
                                                left: '50%', 
                                                marginLeft: `${Math.random() * 20 - 10}px`,
                                                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                            }} 
                                        >
                                            {p.text}
                                        </div>
                                    ))}
                                </div>

                                <RippleButton 
                                    onClick={handleAddToCartClick}
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0 transition-all duration-200 ease-out ${isAdded ? 'bg-gray-900 text-white shadow-gray-200 hover:bg-black' : isSale ? 'bg-[var(--orange)] text-white shadow-orange-100 hover:brightness-110' : 'bg-white text-gray-900 shadow-gray-100 hover:scale-105'} active:scale-90 active:shadow-none`}
                                    pressScale={0.8}
                                    title={`Add Size ${currentSize.name} to Cart`}
                                >
                                    <i className={`fas ${isAdded ? 'fa-plus' : 'fa-plus'} text-lg transition-transform ${isAdded ? 'rotate-90' : ''}`}></i>
                                </RippleButton>
                            </div>
                        </div>
                    </div>
                </div>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';
