import React, { useState, KeyboardEvent } from 'react';
import { TextureOverlay } from './TextureOverlay';
import { RippleButton } from './RippleButton';
import { HeadingS, Body, Label } from './Typography';
import { useTilt } from '../hooks/useTilt';

export interface CollectionCardProps {
  title: string;
  description?: string;
  items: string[]; // Emojis or Image URLs
  theme?: 'pink' | 'orange' | 'blue' | 'purple' | 'dark' | 'mint';
  size?: 'standard' | 'wide' | 'tall' | 'huge';
  onClick?: () => void;
  className?: string;
  actionLabel?: string;
}

export const CollectionCard: React.FC<CollectionCardProps> = ({
  title,
  description,
  items,
  theme = 'pink',
  size = 'standard',
  onClick,
  className = '',
  actionLabel = 'Explore'
}) => {
  
  // Enhanced Theme Configurations with specific visual treatments
  const themes = {
    pink: { 
        bg: 'bg-gradient-to-br from-pink-50 via-white to-pink-100', 
        text: 'text-pink-900', 
        accent: 'bg-[var(--primary)]', /* Punch */
        label: 'text-pink-500',
        texture: 'grain' as const,
        border: 'border-pink-100' 
    },
    orange: { 
        bg: 'bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100', 
        text: 'text-orange-900', 
        accent: 'bg-orange-500', 
        label: 'text-orange-600',
        texture: 'paper' as const,
        border: 'border-orange-100'
    },
    blue: { 
        bg: 'bg-gradient-to-b from-blue-50 via-indigo-50 to-blue-100', 
        text: 'text-blue-900', 
        accent: 'bg-blue-600', 
        label: 'text-blue-500',
        texture: 'grid' as const,
        border: 'border-blue-100'
    },
    purple: { 
        bg: 'bg-gradient-to-tr from-violet-100 via-fuchsia-50 to-purple-100', 
        text: 'text-purple-900', 
        accent: 'bg-purple-600', 
        label: 'text-purple-600',
        texture: 'dots' as const,
        border: 'border-purple-100'
    },
    mint: { 
        bg: 'bg-gradient-to-bl from-emerald-50 via-teal-50 to-emerald-100', 
        text: 'text-emerald-900', 
        accent: 'bg-emerald-500', 
        label: 'text-emerald-600',
        texture: 'grain' as const,
        border: 'border-emerald-100'
    },
    dark: { 
        bg: 'bg-gray-900', 
        text: 'text-white', 
        accent: 'bg-white text-gray-900', 
        label: 'text-gray-400',
        texture: 'grid' as const,
        border: 'border-gray-800' 
    },
  };

  const t = themes[theme] || themes.pink;
  const isDark = theme === 'dark';

  // Size Configurations
  const sizeClasses = {
    standard: 'col-span-1 row-span-1 aspect-[4/5] md:aspect-auto',
    wide: 'col-span-1 md:col-span-2 row-span-1 aspect-[2/1]',
    tall: 'col-span-1 md:row-span-2 aspect-[1/2]',
    huge: 'col-span-1 md:col-span-2 md:row-span-2 aspect-square',
  };

  // State for Squish Interaction
  const [isPressed, setIsPressed] = useState(false);

  // Physics Hook
  const { 
      containerRef, 
      rotateRef, 
      glareRef,
      handleMouseMove, 
      handleMouseEnter, 
      handleMouseLeave 
  } = useTilt({
      maxRotation: 3, // Subtle rotation for collections
      scaleOnHover: 1.02
  });

  // Keyboard Handler for Accessibility
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
      setIsPressed(true);
      setTimeout(() => setIsPressed(false), 200);
    }
  };

  // Dynamic Styles for Items
  const getItemStyle = (index: number) => {
    const offsets = [
        { x: -10, y: -10, r: -5 },
        { x: 10, y: -15, r: 5 },
        { x: -15, y: 10, r: -3 },
        { x: 15, y: 15, r: 8 },
        { x: 0, y: 0, r: 0 }
    ];
    const basePos = offsets[index % 5];
    
    // Different dispersion patterns based on index
    const explosionTransforms = [
       'group-hover:-translate-x-[140%] group-hover:-translate-y-[100%] group-hover:-rotate-12 group-hover:scale-110', // TL
       'group-hover:translate-x-[140%] group-hover:-translate-y-[80%] group-hover:rotate-12 group-hover:scale-110',   // TR
       'group-hover:-translate-x-[100%] group-hover:translate-y-[100%] group-hover:-rotate-12 group-hover:scale-110', // BL
       'group-hover:translate-x-[120%] group-hover:translate-y-[80%] group-hover:rotate-12 group-hover:scale-110',    // BR
       'group-hover:scale-125 group-hover:rotate-0' // Center
    ];

    const specificTransform = explosionTransforms[index % 5];
    
    return `
        absolute left-1/2 top-1/2 
        -translate-x-1/2 -translate-y-1/2 
        ml-[${basePos.x}px] mt-[${basePos.y}px]
        transition-all duration-700 cubic-bezier(0.19, 1, 0.22, 1)
        ${specificTransform}
        z-${index === 4 ? '20' : '10'}
    `;
  };

  return (
    <div 
        ref={containerRef}
        data-component="collection-card"
        role="button"
        tabIndex={0}
        aria-label={`${title} collection, contains ${items.length} items. ${description || ''}`}
        onKeyDown={handleKeyDown}
        onClick={onClick}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={(e) => {
            setIsPressed(false);
            handleMouseLeave(); // Ensure tilt resets
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        className={`
            group relative perspective-1000 cursor-pointer select-none
            focus:outline-none focus:ring-4 focus:ring-pink-200/50 rounded-[2.5rem]
            ${sizeClasses[size]}
            ${className}
        `}
    >
        <div 
            ref={rotateRef}
            className={`
                w-full h-full transform-style-3d transition-transform duration-500 ease-out
                ${t.bg} rounded-[2.5rem] overflow-hidden border ${t.border}
                shadow-[0_4px_10px_-4px_rgba(0,0,0,0.05),0_15px_30px_-10px_rgba(0,0,0,0.08),inset_0_2px_0_rgba(255,255,255,0.4)]
            `}
        >
            {/* SQUISH WRAPPER - Inner scale independent of Tilt */}
            <div 
                className="w-full h-full flex flex-col relative transition-transform duration-200 ease-out"
                style={{ transform: isPressed ? 'scale(0.98)' : 'scale(1)' }}
            >
                {/* Background Decor Layer - Unique per theme */}
                <div className="absolute inset-0 pointer-events-none">
                    {theme === 'blue' && (
                        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                    )}
                    {theme === 'orange' && (
                        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                    )}
                    {theme === 'purple' && (
                        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-purple-200/20 to-transparent"></div>
                    )}
                    <TextureOverlay type={t.texture} opacity={isDark ? 0.25 : 0.55} />
                    
                    {/* Glare from useTilt */}
                    <div 
                        ref={glareRef}
                        className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
                        style={{
                            background: `radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.4) 0%, transparent 60%)`,
                            opacity: 0, 
                        }}
                    />
                </div>

                {/* VISUAL LAYER (The Items) */}
                <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                    <div className="w-full h-full relative perspective-1000" style={{ transform: 'translateZ(20px)' }}>
                        {items.slice(0, 5).map((item, i) => (
                            <div key={i} className={getItemStyle(i)}>
                                <div className={`
                                    text-6xl md:text-7xl lg:text-8xl 
                                    filter drop-shadow-2xl 
                                    transform transition-transform duration-700 
                                    ${i % 2 === 0 ? 'rotate-3' : '-rotate-6'}
                                `}>
                                    {item}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CONTENT LAYER */}
                <div className="mt-auto relative z-30 p-5 md:p-8" style={{ transform: 'translateZ(40px)' }}>
                    <div className={`
                        backdrop-blur-xl rounded-[2rem] p-6 border shadow-[0_8px_16px_-6px_rgba(0,0,0,0.1)]
                        transition-all duration-500 group-hover:translate-y-0 translate-y-2
                        flex flex-col gap-4
                        ${isDark ? 'bg-gray-800/80 border-gray-700' : 'bg-white/70 border-white/50'}
                    `}>
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                                <Label className={`mb-2 block ${t.label}`}>{items.length} Items</Label>
                                <HeadingS className={`mb-1 leading-tight ${t.text} ${size === 'huge' ? 'md:text-4xl' : ''}`}>
                                    {title}
                                </HeadingS>
                                {description && (
                                    <Body className={`text-xs md:text-sm line-clamp-2 mt-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {description}
                                    </Body>
                                )}
                            </div>
                            
                            <div className="shrink-0 pt-1">
                                <RippleButton 
                                    tabIndex={-1} 
                                    className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-[-15deg] shadow-lg ${isDark ? 'bg-white text-black' : `${t.accent} text-white`}`}
                                    aria-hidden="true"
                                >
                                    <i className="fas fa-arrow-right"></i>
                                </RippleButton>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};