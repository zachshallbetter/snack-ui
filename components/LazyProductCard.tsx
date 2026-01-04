import React, { useRef, useState, useEffect } from 'react';
import { ProductCard, ProductCardProps } from './ProductCard';
import { ProductCardSkeleton } from './ProductCardSkeleton';

/**
 * LazyProductCard component - Lazy loads ProductCard when it enters viewport
 * Improves performance by only rendering cards that are visible
 */
export const LazyProductCard: React.FC<ProductCardProps & { 
  rootMargin?: string;
  threshold?: number;
}> = ({ 
  rootMargin = '100px',
  threshold = 0.1,
  aspectRatio,
  ...productCardProps 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current || hasLoaded) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            setHasLoaded(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin,
        threshold,
      }
    );

    observer.observe(cardRef.current);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin, threshold, hasLoaded]);

  return (
    <div ref={cardRef} className="w-full">
      {isVisible ? (
        <ProductCard {...productCardProps} aspectRatio={aspectRatio} />
      ) : (
        <ProductCardSkeleton aspectRatio={aspectRatio} />
      )}
    </div>
  );
};

