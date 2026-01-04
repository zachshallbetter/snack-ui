
import React from 'react';
import { Card } from './ui/Card';
import { CardAspectRatio } from './ProductCard';

interface ProductCardSkeletonProps {
  aspectRatio?: CardAspectRatio;
  className?: string;
}

/**
 * Skeleton loading state for ProductCard component.
 * Provides visual feedback while products are loading.
 */
export const ProductCardSkeleton: React.FC<ProductCardSkeletonProps> = ({ 
  aspectRatio = 'portrait',
  className = ''
}) => {
  const aspectClass = aspectRatio === 'square' ? 'aspect-square' : 
                     aspectRatio === 'wide' ? 'aspect-video' : 
                     'aspect-[4/5]';

  return (
    <div 
      className={`relative w-full ${aspectClass} ${className}`}
      data-component="product-card-skeleton"
      aria-label="Loading product"
      aria-live="polite"
    >
      <Card variant="interactive" className="w-full h-full">
        <div className="flex flex-col p-6 h-full">
          {/* Header skeleton */}
          <div className="flex justify-between items-start mb-4">
            <div className="h-6 w-24 bg-gray-200 rounded-lg animate-pulse" />
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse" />
              <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse" />
            </div>
          </div>

          {/* Image area skeleton */}
          <div className="flex-1 flex items-center justify-center my-4">
            <div className="w-32 h-32 bg-gray-200 rounded-full animate-pulse" />
          </div>

          {/* Footer skeleton */}
          <div className="mt-auto space-y-3">
            <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
            <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />
            <div className="flex items-end justify-between">
              <div className="h-6 w-24 bg-gray-200 rounded animate-pulse" />
              <div className="h-12 w-12 bg-gray-200 rounded-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

