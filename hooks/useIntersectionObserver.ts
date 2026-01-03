import { useEffect, useRef, useState, RefObject } from 'react';

export interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
}

/**
 * useIntersectionObserver hook - Detects when an element enters/exits the viewport.
 * Useful for lazy loading, scroll animations, and infinite scrolling.
 * 
 * @param options - IntersectionObserver configuration options
 * @param options.threshold - Number or array of ratios (0-1) at which to trigger callback
 * @param options.root - Root element for intersection (null = viewport)
 * @param options.rootMargin - Margin around root (e.g., "100px")
 * @param options.triggerOnce - Only trigger once when element becomes visible
 * 
 * @returns Tuple of [ref, isIntersecting, entry]
 * 
 * @example
 * ```tsx
 * // Basic usage
 * const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
 * 
 * <div ref={ref}>
 *   {isVisible && <LazyComponent />}
 * </div>
 * 
 * // With custom threshold
 * const [ref, isVisible, entry] = useIntersectionObserver({ 
 *   threshold: [0, 0.5, 1],
 *   rootMargin: '100px'
 * });
 * 
 * // Trigger once
 * const [ref, hasBeenVisible] = useIntersectionObserver({ 
 *   triggerOnce: true 
 * });
 * ```
 */
export const useIntersectionObserver = <T extends HTMLElement = HTMLElement>(
  options: UseIntersectionObserverOptions = {}
): [RefObject<T>, boolean, IntersectionObserverEntry | null] => {
  const {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    triggerOnce = false,
  } = options;

  const elementRef = useRef<T>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Skip if already triggered and triggerOnce is true
    if (triggerOnce && hasTriggeredRef.current && isIntersecting) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [firstEntry] = entries;
        
        if (firstEntry) {
          const isIntersectingNow = firstEntry.isIntersecting;
          
          setIsIntersecting(isIntersectingNow);
          setEntry(firstEntry);

          if (isIntersectingNow && triggerOnce) {
            hasTriggeredRef.current = true;
          }
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, triggerOnce, isIntersecting]);

  return [elementRef, isIntersecting, entry];
};

