import React, { useEffect, useState, useRef } from 'react';
import { CartItem } from '../types';
import { IconButton } from './IconButton';
import { TextureOverlay } from './TextureOverlay';
import { BlobInput } from './BlobInput';
import { PageHeader } from './PageHeader';
import { EmptyState } from './EmptyState';
import { QuantityStepper } from './QuantityStepper';
import { Label, HeadingS } from './ui/Typography';
import { Surface } from './ui/Surface';
import { Icon } from './ui/Icon';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove,
  onCheckout 
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [isClosing, setIsClosing] = useState(false);
  
  // Focus Management Refs
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Use focus trap hook for better accessibility
  useFocusTrap({
    enabled: isOpen,
    containerRef: drawerRef,
    returnFocus: true,
  });

  // Handle Open/Close Focus & Escape
  useEffect(() => {
    if (isOpen) {
        // Store the element that had focus before opening
        previousFocusRef.current = document.activeElement as HTMLElement;
        
        // Focus the close button when drawer opens
        setTimeout(() => {
            closeButtonRef.current?.focus();
        }, 100); // Small delay to allow render

        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                handleClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    } else {
        // Return focus when closed
        if (previousFocusRef.current) {
            previousFocusRef.current.focus();
        }
    }
  }, [isOpen]);

  // Calculate totals
  const subtotal = items.reduce((sum, item) => {
    const price = item.salePrice || item.price;
    return sum + (price * item.quantity);
  }, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleClose = () => {
      setIsClosing(true);
      setTimeout(() => {
          setIsClosing(false);
          onClose();
      }, 300);
  }

  // Determine visibility classes for Modal with smoother transitions
  const backdropClass = isOpen && !isClosing 
    ? 'opacity-100 pointer-events-auto' 
    : 'opacity-0 pointer-events-none';
  const modalClass = isOpen && !isClosing 
      ? 'scale-100 opacity-100 translate-y-0' 
      : 'scale-95 opacity-0 translate-y-8 pointer-events-none';

  return (
    <div 
        data-component="cart-drawer"
        className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-all duration-[var(--duration-slower)] ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
    >
      
      {/* Enhanced Backdrop */}
      <div 
        className={`absolute inset-0 bg-gray-900/40 backdrop-blur-lg transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)] ${backdropClass}`}
        onClick={handleClose}
        onKeyDown={(e) => {
          if (e.key === 'Escape') handleClose();
        }}
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Modal Panel with smoother animation */}
      <div
        ref={drawerRef}
        className={`
            relative w-full max-w-lg max-h-[85vh]
            transform transition-all duration-[var(--duration-slower)] ease-[var(--ease-spring)]
            ${modalClass}
        `}
      >
        <Surface
          variant="default"
          shadow="3"
          texture="grain"
          textureOpacity={0.03}
          className="flex flex-col max-h-[85vh] overflow-hidden rounded-[var(--radius-2xl)]"
          padding="p-0"
        >
        
        {/* Header */}
        <div className="flex items-start justify-between px-8 pt-8 pb-4 relative z-10 shrink-0 bg-gradient-to-b from-white to-transparent">
            <div id="cart-title">
                <PageHeader 
                    section="Shopping Cart" 
                    title="My Bag" 
                    count={items.reduce((acc, i) => acc + i.quantity, 0)} 
                    countLabel="Items" 
                    colorTheme="purple"
                    className="mb-0"
                />
            </div>
            <IconButton
                icon="fa-times"
                size="md"
                variant="ghost"
                ref={closeButtonRef}
                onClick={handleClose}
                className="w-10 h-10 rounded-xl bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-900"
                ariaLabel="Close cart"
            />
        </div>

        {/* Scrollable Items */}
        <div className="flex-1 overflow-y-auto px-8 py-2 space-y-4 relative z-10 no-scrollbar min-h-[200px]">
            {items.length === 0 ? (
                <EmptyState 
                    icon="fa-shopping-bag"
                    title="Your Bag is Empty"
                    description="Looks like you haven't added any stickers yet."
                    colorTheme="purple"
                    action={
                        <button
                            onClick={handleClose}
                            className="min-h-[44px] px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-50 hover:border-gray-300 focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-2 cursor-pointer transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] touch-manipulation"
                        >
                            Start Shopping
                        </button>
                    }
                />
            ) : (
                items.map((item, index) => (
                    <div 
                        key={item.id} 
                        className="group relative flex gap-4 items-center bg-white rounded-[2rem] p-3 pr-4 border border-gray-100 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]"
                        style={{
                            animation: `fadeInUp 0.4s ease-out forwards`,
                            animationDelay: `${index * 50}ms`,
                            opacity: 0
                        }}
                    >
                        {/* Image */}
                        <div className={`w-20 h-20 rounded-2xl ${item.color} flex items-center justify-center text-4xl shrink-0 shadow-inner relative overflow-hidden`}>
                            <TextureOverlay type="dots" opacity={0.15} />
                            {item.image}
                        </div>
                        
                        {/* Info */}
                        <div className="flex-1 min-w-0 py-1">
                            <div className="flex justify-between items-start mb-1">
                                <HeadingS className="text-base leading-tight truncate pr-2">{item.name}</HeadingS>
                                <span className="font-bold text-gray-900 text-sm">
                                    ${((item.salePrice || item.price) * item.quantity).toFixed(2)}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                                <Label className="block">{item.type.split('•')[0]}</Label>
                                {item.selectedSize && (
                                    <span className="bg-gray-100 text-gray-500 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide border border-gray-200">
                                        {item.selectedSize}
                                    </span>
                                )}
                            </div>
                            
                            <div className="flex justify-between items-center">
                                {/* Qty Control */}
                                <QuantityStepper 
                                    value={item.quantity} 
                                    onChange={(newVal) => onUpdateQuantity(item.id, newVal - item.quantity)}
                                    size="compact"
                                />

                                <button 
                                    onClick={() => onRemove(item.id)}
                                    className="min-w-[32px] min-h-[32px] w-8 h-8 flex items-center justify-center rounded-full text-gray-300 hover:bg-red-50 hover:text-red-500 focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] touch-manipulation"
                                    aria-label={`Remove ${item.name}`}
                                >
                                    <Icon name="fa-trash-alt" size="xs" aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
            <div className="p-8 bg-white border-t border-gray-100 relative z-10 shrink-0 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
                
                {/* Promo Input */}
                <div className="mb-6">
                    <BlobInput 
                        placeholder="Promo Code" 
                        value={promoCode} 
                        onChange={(e) => setPromoCode(e.target.value)}
                        icon="fa-tag"
                        className="bg-gray-50"
                        containerClassName="shadow-none border-gray-100"
                    />
                </div>

                <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                        <span>Taxes</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-2xl font-black text-gray-900 pt-4 border-t border-gray-100 border-dashed">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>

                <button
                    onClick={onCheckout}
                    className="w-full min-h-[48px] py-4 bg-gray-900 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-[var(--primary)] shadow-xl shadow-gray-300 hover:shadow-pink-200 flex items-center justify-center gap-3 group transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] cursor-pointer active:scale-95 focus-visible:ring-2 focus-visible:ring-pink-300 focus-visible:ring-offset-2 touch-manipulation"
                >
                    <span>Checkout</span>
                    <Icon name="fa-arrow-right" size="sm" className="group-hover:translate-x-1 transition-transform duration-[var(--duration-base)]" aria-hidden="true" />
                </button>
            </div>
        )}
        </Surface>
      </div>
    </div>
  );
};
