
import React, { useState, useRef, memo, useMemo, useCallback } from 'react';
import { Product } from '../types';
import { Card } from './ui/Card';
import { IconButton } from './IconButton';
import { HeadingS, Label } from './ui/Typography';
import { Badge } from './ui/Badge';
import { Icon } from './ui/Icon';
import { useParticles } from '../hooks/useParticles';
import { CardBack } from './CardBack';

export type CardAspectRatio = 'square' | 'portrait' | 'wide';

export interface ProductCardProps {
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
  const { particles, spawn } = useParticles();

  // State
  const [sizeIndex, setSizeIndex] = useState(1); 
  const [stickerPop, setStickerPop] = useState(false);
  const [isPopping, setIsPopping] = useState(false); // Save button
  const [isFlipped, setIsFlipped] = useState(false);

  // Derived Values - Memoized for performance
  const currentSize = useMemo(() => SIZES[sizeIndex], [sizeIndex]);
  
  const finalPrice = useMemo(() => {
    const basePrice = isSale && product.salePrice ? product.salePrice : product.price;
    return Math.max(0, basePrice + currentSize.priceMod);
  }, [isSale, product.salePrice, product.price, currentSize.priceMod]);

  const textureType = useMemo(() => product.texture || 'grain', [product.texture]);
  const isGlitter = useMemo(() => textureType === 'glitter', [textureType]);

  // Background Logic - Memoized
  const bgColor = useMemo(() => {
    return isAdded ? 'bg-cyan-50' : (product.isSaved ? 'bg-[var(--banana)]' : 'bg-white');
  }, [isAdded, product.isSaved]);
  
  // Shadow Logic: Special shadow for added state - Memoized
  const customShadow = useMemo(() => {
    return isAdded 
      ? '0 20px 60px -12px rgba(59,130,246,0.3)' // Special colored shadow for added state
      : undefined;
  }, [isAdded]);

  const aspectClass = useMemo(() => {
    return aspectRatio === 'square' ? 'aspect-square' : 
           aspectRatio === 'wide' ? 'aspect-video' : 
           'aspect-[4/5]';
  }, [aspectRatio]);

  // Handlers - Memoized with useCallback
  const handleSaveClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPopping(true);
    setTimeout(() => setIsPopping(false), 400);
    if (onToggleSave) onToggleSave(product);
  }, [onToggleSave, product]);

  const handleDetailsClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(true);
  }, []);

  const handleStickerClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setSizeIndex((prev) => (prev + 1) % SIZES.length);
    setStickerPop(true);
    setTimeout(() => setStickerPop(false), 300);
  }, []);

  const handleAddToCartClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (onAddToCart) onAddToCart(product, currentSize.name);
    
    setStickerPop(true);
    setTimeout(() => setStickerPop(false), 300);
    spawn(`+1 ${currentSize.name}`);
  }, [onAddToCart, product, currentSize.name, spawn]);

  return (
    <div 
      className={`relative w-full ${aspectClass} ${className}`}
      style={{ 
          animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
          animationDelay: `${index * 50}ms`,
          opacity: 0,
          viewTransitionName: `product-card-${product.id}`,
      }}
      data-component="product-card"
    >
      {/* Flip Container */}
      <div 
        className={`relative w-full h-full transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Face */}
        <div 
          className="absolute inset-0 backface-hidden" 
          style={{ 
            backfaceVisibility: 'hidden',
            pointerEvents: isFlipped ? 'none' : 'auto'
          }}
        >
          <Card
            variant="interactive"
            texture={isGlitter ? 'glitter' : 'grain'}
            textureOpacity={isGlitter ? 0.3 : 0.15}
            tilt={false}
            shadow={customShadow ? undefined : '1'}
            customShadow={customShadow?.replace(/_/g, ' ')}
            background={bgColor}
            className="group w-full h-full"
          >
            <div className="flex flex-col p-6 h-full">
                    {/* TOP HEADER */}
                    <div className="flex justify-between items-start">
                        <div className="flex flex-col gap-2 items-start">
                            <div className={`transition-all duration-[var(--duration-slower)] ease-[var(--ease-spring)] origin-left ${isAdded ? 'opacity-100 scale-100' : 'opacity-0 scale-75 h-0 overflow-hidden'}`}>
                                <div className="bg-white/95 backdrop-blur-sm border border-white/80 text-gray-900 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-pulse"></div>
                                    <span className="text-[9px] font-black uppercase tracking-wide">{cartQuantity} in bag</span>
                                </div>
                            </div>
                            {(isSale || isBundle) && (
                                <Badge variant={isSale ? 'warning' : 'accent-violet'} className="shadow-sm border-white/50">
                                    {isSale ? 'Sale' : 'Bundle'}
                                </Badge>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <IconButton
                                icon="fa-info"
                                size="md"
                                variant="ghost"
                                onClick={handleDetailsClick}
                                title="View Details"
                                className="min-w-[44px] min-h-[44px] w-10 h-10 rounded-full bg-white/50 text-gray-400 hover:bg-white hover:text-[var(--primary)] shadow-sm border border-transparent hover:border-pink-100 focus-visible:ring-2 focus-visible:ring-pink-300 focus-visible:ring-offset-2 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] active:scale-95 touch-manipulation"
                                ariaLabel="View Details"
                            />

                            {customActions ? customActions : (
                                <IconButton
                                    icon="fa-star"
                                    size="md"
                                    variant="ghost"
                                    onClick={handleSaveClick}
                                    title={product.isSaved ? "Unsave" : "Save to Collection"}
                                    ariaLabel={product.isSaved ? `Unsave ${product.name} from collection` : `Save ${product.name} to collection`}
                                    aria-pressed={product.isSaved}
                                    className={`min-w-[44px] min-h-[44px] w-10 h-10 rounded-full transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] shadow-sm focus-visible:ring-2 focus-visible:ring-pink-300 focus-visible:ring-offset-2 touch-manipulation ${product.isSaved ? 'bg-white text-amber-400 hover:scale-110' : 'bg-white/50 text-gray-400 hover:bg-white hover:text-pink-500'} ${isPopping ? 'scale-125' : 'scale-100'} active:scale-95`}
                                />
                            )}
                        </div>
                    </div>

                    {/* IMAGE AREA */}
                    <div className="flex-1 flex items-center justify-center -mt-2 mb-2">
                        <div 
                            className="group/sticker cursor-pointer touch-manipulation transition-all duration-[var(--duration-base)] ease-[var(--ease-spring)] active:scale-95 hover:scale-105" 
                            onClick={handleStickerClick}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleStickerClick(e as any);
                                }
                            }}
                            aria-label="Change sticker size"
                        >
                            {/* Size Badge - Floating freely outside bounds */}
                            <div className={`absolute -top-4 -right-8 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm border border-white/80 transform transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover/sticker:opacity-100 group-hover/sticker:translate-y-0 group-hover/sticker:scale-100 opacity-0 translate-y-2 scale-90 ${isFlipped ? 'opacity-0' : ''}`}>
                                <span className="text-[9px] font-black text-gray-900 uppercase tracking-wide whitespace-nowrap">
                                    {currentSize.label} • {currentSize.name}
                                </span>
                            </div>

                            <div 
                                className={`text-[8.5rem] md:text-[10rem] leading-none transition-all duration-[var(--duration-slow)] ease-[var(--ease-spring)] select-none ${stickerPop ? 'scale-110 filter brightness-110' : ''}`}
                                style={{
                                    transform: `scale(${currentSize.scale}) rotate(${stickerPop ? '3deg' : '0deg'})`,
                                    filter: `drop-shadow(0 ${10 + (currentSize.scale * 5)}px ${15 + (currentSize.scale * 5)}px rgba(0,0,0,0.15)) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff) drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff)`
                                }}
                            >
                                {product.image}
                            </div>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="mt-auto pt-2">
                        <div className="flex items-end justify-between gap-4 relative">
                            <div className="flex-1 min-w-0">
                                <Label className="mb-0.5 block opacity-70 truncate">{product.type}</Label>
                                <HeadingS className="mb-1 tracking-tight truncate text-gray-900">{product.name}</HeadingS>
                                <div className="flex items-baseline gap-2">
                                    <span className={`text-lg font-black ${isSale ? 'text-[var(--orange)]' : 'text-gray-900'}`}>${finalPrice.toFixed(2)}</span>
                                    {isSale && <span className="text-xs font-bold line-through text-gray-400 decoration-gray-400/50">${(product.price + currentSize.priceMod).toFixed(2)}</span>}
                                </div>
                            </div>

                            {/* Particles - Floating freely upwards outside card */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none overflow-visible" style={{ width: 0, height: 0 }}>
                                {particles.map((p) => (
                                    <div 
                                        key={p.id}
                                        className="absolute bottom-0 text-sm font-black text-[var(--cyan)] animate-[floatUp_0.8s_ease-out_forwards] whitespace-nowrap"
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

                            <button
                                onClick={handleAddToCartClick}
                                className={`min-w-[48px] min-h-[48px] w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] cursor-pointer touch-manipulation ${isAdded ? 'bg-gray-900 text-white shadow-gray-200 hover:bg-black focus-visible:ring-2 focus-visible:ring-gray-400' : isSale ? 'bg-[var(--orange)] text-white shadow-orange-100 hover:brightness-110 focus-visible:ring-2 focus-visible:ring-orange-300' : 'bg-white text-gray-900 shadow-gray-100 hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-gray-300'} active:scale-95 active:shadow-md`}
                                title={`Add Size ${currentSize.name} to Cart`}
                                aria-label={`Add ${product.name} (${currentSize.name}) to cart`}
                            >
                                <Icon name="fa-plus" size="lg" className={`transition-transform duration-[var(--duration-base)] ${isAdded ? 'rotate-90' : ''}`} aria-hidden="true" />
                            </button>
                        </div>
                    </div>
            </div>
          </Card>
        </div>

        {/* Back Face */}
        <div 
          id={`product-${product.id}-details`}
          className="absolute inset-0 backface-hidden rotate-y-180" 
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            pointerEvents: isFlipped ? 'auto' : 'none'
          }}
          role="dialog"
          aria-labelledby={`product-${product.id}-details-title`}
        >
          <CardBack
            variant="details"
            product={product}
            onClose={() => setIsFlipped(false)}
            onAction={() => {
              setIsFlipped(false);
              // Could trigger additional action here
            }}
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';
