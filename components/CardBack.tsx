
import React from 'react';
import { Product } from '../types';
import { Card } from './ui/Card';
import { IconButton } from './IconButton';
import { HeadingM, HeadingS, Label, Caption, Body } from './ui/Typography';
import { Icon } from './ui/Icon';

export type CardBackVariant = 'delete' | 'details';

interface CardBackProps {
  variant: CardBackVariant;
  product: Product;
  onClose: () => void;
  onAction: () => void;
  className?: string;
}

export const CardBack: React.FC<CardBackProps> = ({ variant, product, onClose, onAction, className = '' }) => {
  return (
    <Card
      variant="default"
      texture="grain"
      textureOpacity={0.15}
      shadow="1"
      background="bg-gradient-to-br from-white to-gray-50"
      border="border border-gray-100/50"
      className={`w-full h-full ${className}`}
    >
          
      {/* DELETE VARIANT */}
      {variant === 'delete' && (
        <div className="h-full w-full p-6 flex flex-col items-center text-center justify-between relative animate-fadeIn">
              <div className="flex-1 flex flex-col items-center justify-center w-full">
                  <div className="w-20 h-20 bg-red-50 rounded-[1.8rem] flex items-center justify-center text-red-500 text-3xl mb-6 shadow-sm border border-red-100">
                      <Icon name="fa-trash-alt" size="xl" aria-hidden="true" />
                  </div>
                  <HeadingS className="mb-2">Delete Sticker?</HeadingS>
                  <Caption className="mb-8 px-4 text-gray-400 font-bold">
                      Are you sure you want to remove this item? This action cannot be undone.
                  </Caption>
              </div>
              
              <div className="grid grid-cols-2 gap-3 w-full border-t border-gray-100 pt-6">
                  <button
                      onClick={(e) => { e.stopPropagation(); onClose(); }}
                      className="min-h-[44px] py-3 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-2 cursor-pointer transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] active:scale-95 touch-manipulation"
                      aria-label="Cancel deletion"
                  >
                      Cancel
                  </button>
                  <button
                      onClick={(e) => { e.stopPropagation(); onAction(); }}
                      className="min-h-[44px] py-3 bg-red-500 text-white rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-red-600 shadow-lg shadow-red-200 focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 cursor-pointer transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] active:scale-95 touch-manipulation"
                      aria-label="Confirm deletion"
                  >
                      Delete
                  </button>
              </div>
            </div>
          )}

      {/* DETAILS VARIANT */}
      {variant === 'details' && (
        <div className="h-full w-full p-6 flex flex-col relative animate-fadeIn">
               <div className="flex items-center justify-between mb-6 shrink-0">
                  <Label className="bg-gray-100/80 px-3 py-1 rounded-full text-gray-400">Details</Label>
                  <IconButton
                    icon="fa-times"
                    size="sm"
                    variant="default"
                    onClick={(e) => { e.stopPropagation(); onClose(); }}
                    className="min-w-[32px] min-h-[32px] w-8 h-8 rounded-full bg-white border border-gray-100 hover:bg-gray-50 text-gray-400 shadow-sm hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-2 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] active:scale-95 touch-manipulation"
                    ariaLabel="Close details"
                  />
               </div>
               
               <div className="flex-1 overflow-y-auto no-scrollbar pr-2 -mr-2">
                  <div className="flex items-start justify-between mb-4">
                      <div className="pr-2 min-w-0">
                         <HeadingM className="line-clamp-2 mb-1 leading-tight">{product.name}</HeadingM>
                         <Caption className="font-mono font-bold text-gray-400 text-[10px]">#SNK-{product.id}</Caption>
                      </div>
                      <span className="text-3xl drop-shadow-sm shrink-0 transform translate-y-1">{product.image}</span>
                  </div>

                  {product.description && (
                      <Body className="text-xs text-gray-500 mb-6 leading-relaxed line-clamp-4">
                          {product.description}
                      </Body>
                  )}

                  {product.materials && product.materials.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                          {product.materials.map((tag, i) => (
                              <span 
                                key={i} 
                                className={`px-2 py-1 text-[9px] font-black rounded-lg uppercase tracking-wider border
                                    ${i % 2 === 0 
                                        ? 'bg-yellow-50 text-yellow-600 border-yellow-100' 
                                        : 'bg-blue-50 text-blue-600 border-blue-100'}
                                `}
                              >
                                  {tag}
                              </span>
                          ))}
                      </div>
                  )}
                  
                  <div className="bg-white/60 rounded-2xl p-4 space-y-3 border border-gray-100 shadow-sm mb-6">
                     <div className="flex justify-between items-center">
                        <Label>Finish</Label>
                        <span className="font-bold text-xs text-gray-900 capitalize">{product.texture || 'Matte'}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <Label>Dimensions</Label>
                        <span className="font-bold text-xs text-gray-900">{product.dimensions || '3" x 3.5"'}</span>
                     </div>
                  </div>
               </div>

               <button
                 onClick={onAction}
                 className="w-full min-h-[44px] py-3.5 bg-gray-900 text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-black shadow-lg shadow-gray-200 focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-2 flex items-center justify-center gap-2 mt-auto shrink-0 cursor-pointer transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] active:scale-95 touch-manipulation"
                 aria-label="Download asset"
               >
                  <Icon name="fa-cloud-download-alt" size="sm" aria-hidden="true" /> Download Asset
               </button>
            </div>
          )}
    </Card>
  );
};
