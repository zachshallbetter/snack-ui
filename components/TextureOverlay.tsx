import React from 'react';

type TextureType = 'grain' | 'paper' | 'grid' | 'dots' | 'holographic' | 'glitter' | 'glossy' | 'waves' | 'heavy';

interface TextureOverlayProps {
  className?: string;
  type?: TextureType;
  opacity?: number;
  intensity?: 'low' | 'medium' | 'high';
  style?: React.CSSProperties;
}

const TEXTURES: Partial<Record<TextureType, string>> = {
  // Classic fine fractal noise (Standard) - High frequency for matte finish
  grain: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
  
  // Rougher, organic noise (Bundle/Craft) - Lower frequency, cloudier
  paper: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperFilter)' opacity='0.9'/%3E%3C/svg%3E")`,
  
  // Clean Geometric Dot Grid (Unified Card Style) - Tinted Cool Slate (#64748b)
  dots: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2364748b' fill-opacity='0.4'%3E%3Ccircle cx='2' cy='2' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
  
  // Micro grid pattern (Sale/Structure) - Tinted Indigo (#4f46e5)
  grid: `url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M23 0H0v23h1v1h23v-1h-1V0zM1 1h21v21H1V1z' fill='%234f46e5' fill-opacity='0.3' fill-rule='evenodd'/%3E%3C/svg%3E")`,

  // Glitter: Noise + High Contrast to create sparkle points
  glitter: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,

  // Waves: Wavy lines for liquid/flow feel
  waves: `url("data:image/svg+xml,%3Csvg width='40' height='10' viewBox='0 0 40 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 Q 10 0 20 10 T 40 10' fill='none' stroke='%2364748b' stroke-width='1.5' stroke-opacity='0.5'/%3E%3C/svg%3E")`,

  // Heavy Dots: Larger, bolder dots for emphasis
  heavy: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='3' fill='%2364748b' fill-opacity='0.3'/%3E%3C/svg%3E")`
};

export const TextureOverlay: React.FC<TextureOverlayProps> = React.memo(({ 
  className = '', 
  type = 'grain',
  opacity = 0.15,
  intensity = 'medium',
  style = {}
}) => {
  // Animation logic: Organic textures & waves slide slowly
  const isOrganic = type === 'grain' || type === 'paper' || type === 'waves';
  
  // Base Contrast/Brightness adjustments
  let filterStyle = 
    intensity === 'low' ? 'contrast(100%) brightness(100%)' :
    intensity === 'high' ? 'contrast(150%) brightness(95%)' :
    'contrast(120%) brightness(100%)';
    
  // Type-specific Tinting (Hue/Saturation)
  if (type === 'paper') {
      filterStyle += ' sepia(0.3) saturate(1.5)';
  } else if (type === 'grid') {
      filterStyle += ' saturate(1.2)';
  } else if (type === 'glitter') {
      filterStyle = 'contrast(200%) brightness(120%)';
  } else if (type === 'waves') {
      filterStyle = 'contrast(110%) brightness(105%)';
  }

  // Special Handling for Holographic (Gradient, not SVG pattern)
  if (type === 'holographic') {
      return (
        <div 
            className={`absolute inset-0 pointer-events-none rounded-[inherit] z-0 overflow-hidden mix-blend-overlay opacity-50 ${className}`}
            style={{ 
                background: 'linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 25%, rgba(255,0,255,0.2) 50%, rgba(0,255,255,0.2) 75%, rgba(255,255,255,0) 100%)',
                backgroundSize: '200% 200%',
                ...style
            }}
            aria-hidden="true"
        />
      );
  }

  if (type === 'glossy') {
      return (
          <div 
            className={`absolute inset-0 pointer-events-none rounded-[inherit] z-0 ${className}`}
            style={{
                background: 'linear-gradient(to bottom right, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.1) 100%)',
                opacity: 0.7,
                ...style
            }}
            aria-hidden="true"
          />
      )
  }

  return (
    <div 
      data-component="texture-overlay"
      className={`absolute inset-0 pointer-events-none rounded-[inherit] z-0 overflow-hidden mix-blend-multiply ${className}`}
      style={{ opacity, ...style }}
      aria-hidden="true"
    >
      {/* Base Pattern Layer */}
      <div 
        className={`absolute inset-0 w-full h-full ${isOrganic ? 'animate-texture-slide' : ''}`}
        style={{ 
          backgroundImage: TEXTURES[type],
          backgroundSize: isOrganic ? '600px 600px' : type === 'glitter' ? '200px 200px' : 'auto',
          filter: filterStyle,
        }} 
      />
      
      {/* Secondary Noise Layer only for organic types to keep Dots clean */}
      {(type === 'grain' || type === 'paper') && (
        <div 
           className="absolute inset-0 w-full h-full opacity-50 animate-texture-slide"
           style={{
             backgroundImage: TEXTURES['grain'],
             backgroundSize: '400px 400px',
             filter: 'contrast(110%)'
           }}
        />
      )}
    </div>
  );
});

TextureOverlay.displayName = 'TextureOverlay';
