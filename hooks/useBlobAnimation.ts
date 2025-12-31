import { useState, useLayoutEffect, RefObject } from 'react';

interface BlobStyle {
  left: number;
  top: number;
  width: number;
  height: number;
}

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