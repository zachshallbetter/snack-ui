import React, { ReactNode } from 'react';
import { TextureOverlay } from '../TextureOverlay';
import { useTilt } from '../../hooks/useTilt';

export interface TiltConfig {
  maxRotation?: number;
  scaleOnHover?: number;
  perspective?: number;
}

export type CardVariant = 'default' | 'elevated' | 'interactive' | 'glass';
export type TextureType = 'none' | 'grain' | 'paper' | 'dots' | 'grid' | 'glitter';
export type ShadowLevel = 'none' | '1' | '2' | '3' | 'glass';

export interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  texture?: TextureType;
  textureOpacity?: number;
  tilt?: boolean;
  tiltConfig?: TiltConfig;
  shadow?: ShadowLevel;
  className?: string;
  onClick?: () => void;
  background?: string;
  border?: string;
  customShadow?: string; // Custom box-shadow value (e.g., '0 20px 60px -12px rgba(59,130,246,0.3)')
}

/**
 * Base Card component that provides consistent styling, textures, shadows, and tilt effects.
 * Used as a foundation for all card types in the design system.
 */
export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  texture = 'none',
  textureOpacity = 0.1,
  tilt = false,
  tiltConfig = {},
  shadow = '1',
  className = '',
  onClick,
  background,
  border,
  customShadow,
}) => {
  // Tilt hook - only used if tilt is enabled
  const tiltHooks = tilt ? useTilt(tiltConfig) : {
    containerRef: { current: null },
    rotateRef: { current: null },
    glareRef: { current: null },
    isHovering: false,
    handleMouseMove: () => {},
    handleMouseEnter: () => {},
    handleMouseLeave: () => {},
  };

  // Determine if interactive
  const isInteractive = variant === 'interactive' || onClick;
  
  // Shadow class mapping
  const getShadowClass = (): string => {
    if (shadow === 'none') return 'shadow-l0';
    if (customShadow) return ''; // Will use inline style
    
    // Variant-specific shadow overrides
    if (variant === 'elevated') return 'shadow-l2';
    if (variant === 'interactive') return 'shadow-l1';
    if (variant === 'glass') return 'shadow-glass';
    
    const shadowMap: Record<string, string> = {
      '1': 'shadow-l1',
      '2': 'shadow-l2',
      '3': 'shadow-l3',
      'glass': 'shadow-glass',
    };
    
    return shadowMap[shadow] || 'shadow-l1';
  };
  
  // Interactive shadow class for hover states
  // Only add shadow-interactive when the card is actually interactive (has onClick or variant is 'interactive')
  const getInteractiveShadowClass = (): string => {
    if (!isInteractive) return '';
    
    // Base shadow-interactive class
    let baseClass = 'shadow-interactive';
    
    // Add level-specific class based on shadow prop
    if (shadow === '1') return `${baseClass} shadow-interactive-l1`;
    if (shadow === '2') return `${baseClass} shadow-interactive-l2`;
    if (shadow === '3') return `${baseClass} shadow-interactive-l3`;
    
    // Default to l1 if shadow is not specified or is 'none'
    return `${baseClass} shadow-interactive-l1`;
  };

  // Variant-based styling
  const variantStyles = {
    default: {
      bg: background || 'bg-white',
      border: border || 'border border-gray-100',
    },
    elevated: {
      bg: background || 'bg-white',
      border: border || 'border border-gray-100',
    },
    interactive: {
      bg: background || 'bg-white',
      border: border || 'border border-gray-100',
    },
    glass: {
      bg: background || 'bg-white/90 backdrop-blur-xl',
      border: border || 'border-glass',
    },
  };

  const styles = variantStyles[variant];

  // Determine if holographic texture needs special glare
  const isHolographic = texture === 'glitter'; // Can be extended for holographic

  // Since tilt is disabled, we can merge container and rotate refs
  const cardRef = tilt ? tiltHooks.rotateRef : tiltHooks.containerRef;
  
  const shadowClass = getShadowClass();
  const interactiveShadowClass = getInteractiveShadowClass();

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      data-component="card"
      onClick={onClick}
      onMouseMove={tilt ? tiltHooks.handleMouseMove : undefined}
      onMouseEnter={tilt ? tiltHooks.handleMouseEnter : undefined}
      onMouseLeave={tilt ? tiltHooks.handleMouseLeave : undefined}
      className={`group relative w-full h-full rounded-[var(--radius-xl)] ${tilt ? 'perspective-1000 transform-style-3d' : ''} overflow-hidden ${styles.bg} ${styles.border} ${shadowClass} ${interactiveShadowClass} ${onClick ? 'cursor-pointer touch-manipulation focus-visible:ring-2 focus-visible:ring-pink-300 focus-visible:ring-offset-2' : ''} ${className}`}
      style={{
        transition: tilt && !tiltHooks.isHovering 
          ? 'transform var(--duration-slower) var(--ease-out)' 
          : undefined,
        ...(customShadow ? { boxShadow: customShadow } : {}),
      }}
    >
      {/* Texture Overlay - directly on card */}
      {texture !== 'none' && (
        <TextureOverlay 
          type={texture === 'glitter' ? 'glitter' : texture} 
          opacity={textureOpacity} 
        />
      )}

      {/* Glare Overlay - only if tilt is enabled */}
      {tilt && (
        <div
          ref={tiltHooks.glareRef as React.RefObject<HTMLDivElement>}
          className="absolute inset-0 pointer-events-none transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-out)]"
          style={{
            opacity: 0,
            background: isHolographic
              ? `linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.3) 30%, rgba(255,0,255,0.2) 40%, rgba(0,255,255,0.2) 50%, transparent 80%)`
              : `radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.3) 0%, transparent 60%)`,
            backgroundSize: isHolographic ? '200% 200%' : '100% 100%',
            mixBlendMode: 'overlay',
          }}
        />
      )}

      {/* Content */}
      {children}
    </div>
  );
};

