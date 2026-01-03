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

  // Variant-based styling
  const variantStyles = {
    default: {
      bg: background || 'bg-white',
      shadow: shadow === 'none' ? '' : `shadow-[var(--shadow-${shadow})]`,
      border: border || 'border border-gray-100',
    },
    elevated: {
      bg: background || 'bg-white',
      shadow: shadow === 'none' ? '' : `shadow-[var(--shadow-2)]`,
      border: border || 'border border-gray-100',
    },
    interactive: {
      bg: background || 'bg-white',
      shadow: shadow === 'none' ? '' : `shadow-[var(--shadow-1)]`,
      border: border || 'border border-gray-100',
    },
    glass: {
      bg: background || 'bg-white/90 backdrop-blur-xl',
      shadow: shadow === 'none' ? '' : `shadow-[var(--shadow-glass)]`,
      border: border || 'border-glass',
    },
  };

  const styles = variantStyles[variant];

  // Shadow class mapping
  const shadowClass = shadow === 'none' 
    ? '' 
    : shadow === 'glass'
    ? `shadow-[var(--shadow-glass)]`
    : `shadow-[var(--shadow-${shadow})]`;

  // Determine if holographic texture needs special glare
  const isHolographic = texture === 'glitter'; // Can be extended for holographic

  // Since tilt is disabled, we can merge container and rotate refs
  const cardRef = tilt ? tiltHooks.rotateRef : tiltHooks.containerRef;

  return (
    <div
      ref={cardRef as React.RefObject<HTMLDivElement>}
      data-component="card"
      onClick={onClick}
      onMouseMove={tilt ? tiltHooks.handleMouseMove : undefined}
      onMouseEnter={tilt ? tiltHooks.handleMouseEnter : undefined}
      onMouseLeave={tilt ? tiltHooks.handleMouseLeave : undefined}
      className={`group relative w-full h-full rounded-[var(--radius-xl)] ${tilt ? 'perspective-1000 transform-style-3d' : ''} overflow-hidden ${styles.bg} ${styles.border} ${customShadow ? '' : (variant === 'interactive' ? styles.shadow : shadowClass)} ${variant === 'interactive' ? 'transition-shadow duration-[var(--duration-slow)] ease-[var(--ease-out)]' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        transition: tilt && !tiltHooks.isHovering 
          ? 'transform var(--duration-slower) var(--ease-out)' 
          : undefined,
        boxShadow: customShadow || undefined,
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

