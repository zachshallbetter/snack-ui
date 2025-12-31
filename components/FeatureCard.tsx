import React from 'react';
import { RippleButton } from './RippleButton';
import { TextureOverlay } from './TextureOverlay';
import { HeadingM, Body } from './Typography';
import { useTilt } from '../hooks/useTilt';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  actionText: string;
  onAction: () => void;
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ 
  icon, 
  title, 
  description, 
  actionText, 
  onAction,
  className = ''
}) => {
  const { 
      containerRef, 
      rotateRef, 
      glareRef,
      handleMouseMove, 
      handleMouseEnter, 
      handleMouseLeave 
  } = useTilt({
      maxRotation: 5,
      scaleOnHover: 1.02
  });

  return (
    <div 
        ref={containerRef}
        data-component="feature-card"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`group relative w-full h-full perspective-1000 ${className}`}
    >
        <div 
            ref={rotateRef}
            className="w-full h-full bg-gradient-to-br from-white to-gray-50 rounded-[var(--radius-xl)] p-8 border border-gray-100 shadow-depth flex flex-col items-center text-center justify-center transform-style-3d relative overflow-hidden"
            style={{ transition: `transform var(--duration-slower) var(--ease-out)` }}
        >
            <TextureOverlay type="dots" opacity={0.15} />
            
            {/* Glare Overlay */}
            <div 
                ref={glareRef}
                className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-out)] z-30"
                style={{
                    background: `radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.4) 0%, transparent 60%)`,
                    opacity: 0, 
                }}
            />

            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/50 pointer-events-none rounded-[inherit]" />
            
            <div className="w-24 h-24 bg-white rounded-[var(--radius-lg)] shadow-sm flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-[var(--duration-slower)] ease-[var(--ease-out)] border border-gray-50" style={{ transform: 'translateZ(20px)' }}>
                <span className="text-4xl text-gray-400 group-hover:text-[var(--primary)] transition-colors">{icon}</span>
            </div>
            
            <div style={{ transform: 'translateZ(10px)' }}>
                <HeadingM className="mb-2 relative z-10">{title}</HeadingM>
                <Body className="mb-8 text-sm px-4 relative z-10 text-gray-500">{description}</Body>
            </div>
            
            <RippleButton 
                onClick={onAction}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-[var(--primary)] shadow-lg hover:shadow-pink-200 transition-all relative z-20"
                style={{ transform: 'translateZ(30px)' }}
            >
                {actionText}
            </RippleButton>
        </div>
    </div>
  );
};