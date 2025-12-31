import React, { useState } from 'react';

export interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  rippleColor?: string;
  noBlobClass?: boolean;
  pressScale?: number; // Scale factor for uniform scaling
}

export const RippleButton = React.forwardRef<HTMLButtonElement, RippleButtonProps>(
  ({ className = "", onClick, onMouseDown, onMouseUp, onMouseLeave, children, rippleColor, noBlobClass = false, type = 'button', pressScale = 0.98, ...props }, ref) => {
    const [ripples, setRipples] = useState<Array<{x: number, y: number, id: number}>>([]);
    const [isPressed, setIsPressed] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      // Create ripple
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now();
      setRipples((prev) => [...prev, { x, y, id }]);
      
      if (onClick) onClick(e);
    };

    const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
        setIsPressed(true);
        if (onMouseDown) onMouseDown(e);
    };

    const handleMouseUp = (e: React.MouseEvent<HTMLButtonElement>) => {
        setIsPressed(false);
        if (onMouseUp) onMouseUp(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
        setIsPressed(false);
        if (onMouseLeave) onMouseLeave(e);
    };

    return (
      <button
        ref={ref}
        type={type}
        data-component="ripple-button"
        className={`relative transition-all duration-[var(--duration-fast)] ease-[var(--ease-out)] transform-gpu
          ${noBlobClass ? '' : 'blob-btn'} 
          ${className}`}
        style={{
            // Uniform Scale Effect (Removed the squash/stretch "peel" distortion)
            transform: isPressed ? `scale(${pressScale})` : undefined
        }}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {/* Ripple Container - Clips ripples to button shape without clipping button content (badges) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" style={{ borderRadius: 'inherit', willChange: 'contents' }}>
             {ripples.map((r) => (
              <span
                key={r.id}
                className="absolute rounded-full animate-ripple"
                style={{
                  left: `${r.x}px`,
                  top: `${r.y}px`,
                  width: '20px', 
                  height: '20px',
                  backgroundColor: rippleColor || 'rgba(255, 71, 133, 0.2)',
                }}
                onAnimationEnd={() => setRipples((prev) => prev.filter((i) => i.id !== r.id))}
              />
            ))}
        </div>

        {/* Content */}
        <span className="relative z-10 pointer-events-none flex items-center justify-center gap-2 w-full">
            {children}
        </span>
      </button>
    );
  }
);
RippleButton.displayName = 'RippleButton';