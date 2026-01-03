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
    flat: {
      bg: background || 'bg-transparent',
      shadow: '',
      border: border || '',
    },
  };

  const styles = variantStyles[variant];

  // Shadow class mapping
  const shadowClass = shadow === 'none' 
    ? '' 
    : shadow === 'glass'
    ? `shadow-[var(--shadow-glass)]`
    : `shadow-[var(--shadow-${shadow})]`;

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
        ${padding}
        ${onClick ? 'cursor-pointer' : ''}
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

