import React from 'react';
import { Card } from './ui/Card';

/**
 * OrderCardSkeleton component - Loading skeleton for OrderCard
 * Provides visual feedback while orders are loading
 */
export const OrderCardSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div 
      className={`animate-pulse ${className}`}
      data-component="order-card-skeleton"
      aria-label="Loading order"
      aria-live="polite"
    >
      <Card variant="interactive" className="w-full">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-gray-200 rounded-[var(--radius-md)]" />
              <div className="space-y-2">
                <div className="h-5 w-32 bg-gray-200 rounded" />
                <div className="h-4 w-24 bg-gray-200 rounded" />
              </div>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="h-6 w-20 bg-gray-200 rounded-full" />
              <div className="h-4 w-4 bg-gray-200 rounded-full" />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="h-4 w-16 bg-gray-200 rounded" />
            <div className="h-8 w-24 bg-gray-200 rounded" />
          </div>
        </div>
      </Card>
    </div>
  );
};

