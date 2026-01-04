import React, { ReactNode, useRef, useEffect, useState } from 'react';

export interface ScrollAreaProps {
  children: ReactNode;
  className?: string;
  maxHeight?: string;
  showScrollbar?: boolean;
  smooth?: boolean;
}

/**
 * ScrollArea component - Custom scrollable area with styled scrollbar.
 * Provides smooth scrolling and customizable scrollbar appearance.
 * 
 * @example
 * ```tsx
 * <ScrollArea maxHeight="400px">
 *   <div>Long content here...</div>
 * </ScrollArea>
 * 
 * <ScrollArea maxHeight="50vh" showScrollbar={false}>
 *   <div>Hidden scrollbar content</div>
 * </ScrollArea>
 * ```
 */
export const ScrollArea: React.FC<ScrollAreaProps> = ({
  children,
  className = '',
  maxHeight = '100%',
  showScrollbar = true,
  smooth = true,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollbarState, setShowScrollbarState] = useState(false);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element || !showScrollbar) return;

    const checkScrollable = () => {
      const hasScroll = element.scrollHeight > element.clientHeight;
      setShowScrollbarState(hasScroll);
    };

    checkScrollable();

    // Use ResizeObserver to detect content changes
    const resizeObserver = new ResizeObserver(checkScrollable);
    resizeObserver.observe(element);

    return () => resizeObserver.disconnect();
  }, [children, showScrollbar]);

  const scrollbarClass = showScrollbar
    ? showScrollbarState
      ? 'scrollbar-visible'
      : 'scrollbar-hidden'
    : 'no-scrollbar';

  return (
    <div
      ref={scrollRef}
      data-component="scroll-area"
      className={`
        overflow-y-auto
        ${smooth ? 'scroll-smooth' : ''}
        ${scrollbarClass}
        ${className}
      `}
      style={{
        maxHeight,
        scrollBehavior: smooth ? 'smooth' : 'auto',
      }}
    >
      <style>{`
        .scrollbar-visible::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }
        .scrollbar-visible::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: var(--radius-full);
          margin: 4px;
        }
        .scrollbar-visible::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: var(--radius-full);
          transition: background var(--duration-base) ease-[var(--ease-out)], width var(--duration-base) ease-[var(--ease-out)];
          border: 2px solid transparent;
          background-clip: padding-box;
        }
        .scrollbar-visible::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.35);
          background-clip: padding-box;
        }
        .scrollbar-visible::-webkit-scrollbar-thumb:active {
          background: rgba(0, 0, 0, 0.5);
          background-clip: padding-box;
        }
        @media (prefers-reduced-motion: reduce) {
          .scrollbar-visible::-webkit-scrollbar-thumb {
            transition: none;
          }
        }
        .scrollbar-hidden::-webkit-scrollbar {
          width: 0;
          height: 0;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {children}
    </div>
  );
};

