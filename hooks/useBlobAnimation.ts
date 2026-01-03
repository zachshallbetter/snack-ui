import { useState, useLayoutEffect, RefObject } from 'react';

export interface BlobStyle {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * useBlobAnimation hook - Tracks position and size of an active element within a container.
 * Used for animating a "blob" background that follows the active element.
 * Uses ResizeObserver for responsive updates and offset properties to avoid transform jitter.
 * 
 * @param containerRef - Ref to the container element
 * @param activeRef - Ref to the currently active element (null if none)
 * 
 * @returns Style object with left, top, width, height for positioning the blob
 * 
 * @example
 * ```tsx
 * const containerRef = useRef<HTMLDivElement>(null);
 * const activeRef = useRef<HTMLButtonElement>(null);
 * const blobStyle = useBlobAnimation(containerRef, activeRef);
 * 
 * <div ref={containerRef}>
 *   <div style={blobStyle} className="blob-background" />
 *   <button ref={activeRef}>Active</button>
 * </div>
 * ```
 */
export const useBlobAnimation = (
  containerRef: RefObject<HTMLElement>,
  activeRef: RefObject<HTMLElement> | null
) => {
  const [style, setStyle] = useState<BlobStyle>({ left: 0, top: 0, width: 0, height: 0 });

  useLayoutEffect(() => {
    const updatePosition = () => {
      const container = containerRef.current;
      const active = activeRef?.current;

      if (!container || !active) return;

      // Use offset properties to get the layout position relative to the offsetParent
      // This ignores transforms like scale(0.95) applied on click, preventing jitter
      let el: HTMLElement | null = active;
      let left = 0;
      let top = 0;
      
      // Traverse up to find position relative to container
      while (el && el !== container && container.contains(el)) {
          left += el.offsetLeft;
          top += el.offsetTop;
          el = el.offsetParent as HTMLElement;
      }

      setStyle({ 
          left, 
          top, 
          width: active.offsetWidth, 
          height: active.offsetHeight 
      });
    };

    // Initial measurement
    updatePosition();

    // Observers
    const resizeObserver = new ResizeObserver(updatePosition);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    if (activeRef?.current) resizeObserver.observe(activeRef.current);

    // Window resize fallback
    window.addEventListener('resize', updatePosition);
    
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updatePosition);
    };
  }, [containerRef, activeRef]);

  return style;
};