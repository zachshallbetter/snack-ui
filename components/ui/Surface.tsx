import React, { ReactNode, forwardRef } from 'react';
import { TextureOverlay } from '../TextureOverlay';

export type TextureType = 'none' | 'grain' | 'paper' | 'dots' | 'grid' | 'glitter';
export type ShadowLevel = 'none' | '1' | '2' | '3' | 'glass';
export type SurfaceVariant = 'default' | 'elevated' | 'flat';

export interface SurfaceProps {
  children: ReactNode;
  variant?: SurfaceVariant;
  texture?: TextureType;
  textureOpacity?: number;
  shadow?: ShadowLevel;
  className?: string;
  background?: string;
  border?: string;
  padding?: string;
  onClick?: () => void;
}

/**
 * Surface component for consistent elevation, backgrounds, and textures.
 * Simpler than Card - no tilt effects, focused on visual surface treatment.
 * Ideal for panels, sections, or non-interactive containers.
 * 
 * @example
 * ```tsx
 * // Basic surface
 * <Surface variant="default" shadow="1">
 *   <PanelContent />
 * </Surface>
 * 
 * // Elevated surface with texture
 * <Surface 
 *   variant="elevated" 
 *   texture="grain" 
 *   textureOpacity={0.1}
 *   shadow="2"
 * >
 *   <SectionContent />
 * </Surface>
 * 
 * // Flat surface (no shadow/border)
 * <Surface variant="flat" background="bg-gray-50">
 *   <BackgroundContent />
 * </Surface>
 * ```
 */
export const Surface = forwardRef<HTMLDivElement, SurfaceProps>(({
  children,
  variant = 'default',
  texture = 'none',
  textureOpacity = 0.1,
  shadow = '1',
  className = '',
  background,
  border,
  padding = 'p-6',
  onClick,
}, ref) => {
  // Shadow class mapping
  const getShadowClass = (): string => {
    if (shadow === 'none' || variant === 'flat') return 'shadow-l0';
    
    const shadowMap: Record<string, string> = {
      '1': 'shadow-l1',
      '2': 'shadow-l2',
      '3': 'shadow-l3',
      'glass': 'shadow-glass',
    };
    
    return shadowMap[shadow] || 'shadow-l1';
  };
  
  // Interactive shadow class for hover states
  const getInteractiveShadowClass = (): string => {
    if (!onClick) return '';
    
    if (shadow === '1') return 'shadow-interactive shadow-interactive-l1';
    if (shadow === '2') return 'shadow-interactive shadow-interactive-l2';
    if (shadow === '3') return 'shadow-interactive shadow-interactive-l3';
    
    return 'shadow-interactive shadow-interactive-l1';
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
    flat: {
      bg: background || 'bg-transparent',
      border: border || '',
    },
  };

  const styles = variantStyles[variant];
  const shadowClass = getShadowClass();
  const interactiveShadowClass = getInteractiveShadowClass();

  return (
    <div
      ref={ref}
      data-component="surface"
      onClick={onClick}
      className={`
        relative
        rounded-[var(--radius-xl)]
        ${styles.bg}
        ${styles.border}
        ${shadowClass}
        ${interactiveShadowClass}
        ${padding}
        ${onClick ? 'cursor-pointer touch-manipulation active:scale-[0.98]' : ''}
        ${className}
      `}
    >
      {/* Texture Overlay */}
      {texture !== 'none' && (
        <div className="absolute inset-0 overflow-hidden rounded-[var(--radius-xl)] pointer-events-none z-0">
          <TextureOverlay type={texture} opacity={textureOpacity} />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
});

Surface.displayName = 'Surface';

