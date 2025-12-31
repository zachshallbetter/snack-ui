import React, { useState } from 'react';
import { Order } from '../types';
import { TextureOverlay } from './TextureOverlay';
import { Badge, BadgeVariant } from './Badge';
import { HeadingM, Label } from './Typography';
import { RippleButton } from './RippleButton';

interface OrderCardProps {
  order: Order;
  className?: string;
  onClick?: () => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, className = '', onClick }) => {
  const [expanded, setExpanded] = useState(false);

  const getStatusVariant = (status: string): BadgeVariant => {
    switch (status) {
      case 'delivered': return 'success';
      case 'shipped': return 'info';
      case 'processing': return 'warning';
      default: return 'neutral';
    }
  };

  // Determine Background Color
  let bgColor = 'bg-white';
  if (order.status === 'delivered') bgColor = 'bg-[var(--lime)]';
  if (order.status === 'shipped') bgColor = 'bg-[var(--cyan)]';

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return 'fa-check';
      case 'shipped': return 'fa-truck';
      case 'processing': return 'fa-clock';
      default: return 'fa-question';
    }
  };

  const toggleExpand = (e: React.MouseEvent) => {
      e.stopPropagation();
      setExpanded(!expanded);
      if (onClick) onClick();
  };

  return (
    <div 
      data-component="order-card"
      onClick={toggleExpand}
      className={`
        ${bgColor}
        rounded-[var(--radius-xl)]
        border-subtle
        shadow-[var(--shadow-1)]
        hover:shadow-[var(--shadow-2)]
        transition-all duration-[var(--duration-slower)] ease-[var(--ease-spring)]
        relative group overflow-hidden 
        cursor-pointer
        ${className}
      `}
    >
      <TextureOverlay type="dots" opacity={0.1} />
      
      {/* Header (H3 Layout) */}
      <div className="flex items-start justify-between p-8 relative z-20">
        <div className="flex items-center gap-5">
            <div className={`
                w-14 h-14 rounded-[var(--radius-md)] flex items-center justify-center text-xl transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)] border border-transparent 
                ${order.status === 'delivered' ? 'bg-white text-emerald-600' : 'bg-white text-gray-400'}
                ${expanded ? 'scale-110 rotate-[-10deg]' : 'group-hover:border-gray-100'}
            `}>
                <i className={`fas ${order.items > 3 ? 'fa-box-open' : 'fa-box'}`}></i>
            </div>
            <div>
                <HeadingM className="block tracking-tight mb-1">{order.id}</HeadingM>
                <Label className="uppercase tracking-wide block opacity-70">{order.date}</Label>
            </div>
        </div>
        <div className="flex flex-col items-end gap-3">
            <Badge variant={getStatusVariant(order.status)} icon={getStatusIcon(order.status)} className="shadow-sm">
                {order.status}
            </Badge>
            <i className={`fas fa-chevron-down text-gray-400 transition-transform duration-[var(--duration-slower)] ease-[var(--ease-bounce)] mt-1 ${expanded ? 'rotate-180' : ''}`}></i>
        </div>
      </div>

      {/* Expandable Content (The Spring Accordion) */}
      <div 
        className={`
            relative z-10 border-t border-black/5 overflow-hidden transition-all duration-[var(--duration-slower)] ease-[var(--ease-bounce)]
            ${expanded ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
          <div className="p-8 pt-6 space-y-4">
              <div className="flex justify-between items-center text-sm font-medium text-gray-600">
                  <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/50 rounded-lg border border-black/5 flex items-center justify-center shadow-sm">🍕</div>
                      <span>Pizza Slice Sticker</span>
                  </div>
                  <span>x1</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium text-gray-600">
                  <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/50 rounded-lg border border-black/5 flex items-center justify-center shadow-sm">🍪</div>
                      <span>Cool Cookie</span>
                  </div>
                  <span>x{order.items - 1}</span>
              </div>
              
              <div className="h-px bg-black/5 w-full my-4"></div>
              
              <div className="flex justify-between items-center">
                  <RippleButton className="text-xs font-bold text-gray-500 hover:text-gray-900 bg-transparent px-0">
                      View Invoice
                  </RippleButton>
                  <RippleButton className="bg-white border border-gray-200 text-gray-900 px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:shadow-md">
                      Track Order
                  </RippleButton>
              </div>
          </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-8 pt-0 relative z-20">
        <span className="text-xs font-bold text-gray-500 flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full bg-gray-300 transition-colors duration-[var(--duration-slow)] ease-[var(--ease-out)] ${expanded ? 'bg-black scale-150' : 'group-hover:bg-black'}`}></span>
            {order.items} items
        </span>
        <span className="font-black text-2xl text-gray-900">${order.total.toFixed(2)}</span>
      </div>
    </div>
  );
};