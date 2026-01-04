import React, { useState, memo, useMemo, useCallback } from 'react';
import { Order } from '../types';
import { Card } from './ui/Card';
import { Badge, BadgeVariant } from './ui/Badge';
import { HeadingM, Label } from './ui/Typography';
import { Icon } from './ui/Icon';

interface OrderCardProps {
  order: Order;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const OrderCard = memo<OrderCardProps>(({ order, className = '', onClick, style }) => {
  const [expanded, setExpanded] = useState(false);

  const getStatusVariant = useCallback((status: string): BadgeVariant => {
    switch (status) {
      case 'delivered': return 'success';
      case 'shipped': return 'info';
      case 'processing': return 'warning';
      default: return 'neutral';
    }
  }, []);

  // Determine Background Color - Memoized
  const bgColor = useMemo(() => {
    if (order.status === 'delivered') return 'bg-[var(--lime)]';
    if (order.status === 'shipped') return 'bg-[var(--cyan)]';
    return 'bg-white';
  }, [order.status]);

  const getStatusIcon = useCallback((status: string) => {
    switch (status) {
      case 'delivered': return 'fa-check';
      case 'shipped': return 'fa-truck';
      case 'processing': return 'fa-clock';
      default: return 'fa-question';
    }
  }, []);

  const toggleExpand = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded(prev => !prev);
    if (onClick) onClick();
  }, [onClick]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setExpanded(prev => !prev);
      if (onClick) onClick();
    }
  }, [onClick]);

  return (
    <Card
      variant="interactive"
      texture="dots"
      textureOpacity={0.1}
      shadow="1"
      background={bgColor}
      border="border border-gray-100"
      onClick={toggleExpand}
      onKeyDown={handleKeyDown}
      className={`group ${className}`}
      style={style}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
      aria-controls={`order-${order.id}-content`}
    >
      {/* Header (H3 Layout) */}
      <div id={`order-${order.id}-header`} className="flex items-start justify-between p-8 relative">
        <div className="flex items-center gap-5">
            <div className={`
                w-14 h-14 rounded-[var(--radius-md)] flex items-center justify-center text-xl transition-all duration-[var(--duration-slower)] ease-[var(--ease-spring)] border border-transparent 
                ${order.status === 'delivered' ? 'bg-white text-emerald-600' : 'bg-white text-gray-400'}
                ${expanded ? 'scale-110 rotate-[-10deg] shadow-md' : 'group-hover:border-gray-100 group-hover:scale-105'}
            `}>
                <Icon name={order.items > 3 ? 'fa-box-open' : 'fa-box'} size="lg" aria-hidden="true" />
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
            <Icon name="fa-chevron-down" size="sm" className={`text-gray-400 transition-transform duration-[var(--duration-slower)] ease-[var(--ease-bounce)] mt-1 ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
        </div>
      </div>

      {/* Expandable Content (The Spring Accordion) */}
      <div 
        id={`order-${order.id}-content`}
        className={`
            relative border-t border-black/5 overflow-hidden transition-all duration-[var(--duration-slower)] ease-[var(--ease-spring)]
            ${expanded ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}
        `}
        role="region"
        aria-expanded={expanded}
        aria-labelledby={`order-${order.id}-header`}
        style={{
          transition: expanded 
            ? 'max-height var(--duration-slower) var(--ease-spring), opacity var(--duration-base) var(--ease-out)' 
            : 'max-height var(--duration-slower) var(--ease-spring), opacity var(--duration-base) var(--ease-out)',
        }}
      >
          <div className="p-8 pt-6 space-y-4">
              {/* Render order items - using order.items count as placeholder since Order type doesn't include item details */}
              {order.items > 0 && (
                  <div className="flex justify-between items-center text-sm font-medium text-gray-600">
                      <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-white/50 rounded-lg border border-black/5 flex items-center justify-center shadow-sm">📦</div>
                          <span>Order Items</span>
                      </div>
                      <span>x{order.items}</span>
                  </div>
              )}
              
              <div className="h-px bg-black/5 w-full my-4"></div>
              
              <div className="flex justify-between items-center gap-4">
                  <button 
                    className="min-h-[32px] text-xs font-bold text-gray-500 hover:text-gray-900 bg-transparent px-0 cursor-pointer transition-colors duration-[var(--duration-base)] ease-[var(--ease-out)] focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-1 rounded touch-manipulation"
                    aria-label="View invoice for order"
                  >
                      View Invoice
                  </button>
                  {order.tracking && (
                      <button 
                        className="min-h-[36px] bg-white border border-gray-200 text-gray-900 px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:shadow-md hover:scale-105 active:scale-95 cursor-pointer transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-2 touch-manipulation"
                        aria-label={`Track order ${order.id}`}
                      >
                          Track Order
                      </button>
                  )}
              </div>
          </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-8 pt-0 relative">
        <span className="text-xs font-bold text-gray-500 flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full bg-gray-300 transition-colors duration-[var(--duration-slow)] ease-[var(--ease-out)] ${expanded ? 'bg-black scale-150' : 'group-hover:bg-black'}`}></span>
            {order.items} items
        </span>
        <span className="font-black text-2xl text-gray-900">${order.total.toFixed(2)}</span>
      </div>
    </Card>
  );
});

OrderCard.displayName = 'OrderCard';