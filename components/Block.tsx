import React from 'react';
import { TextureOverlay } from './TextureOverlay';

interface BlockProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  texture?: 'none' | 'grain' | 'paper' | 'dots' | 'grid';
  textureOpacity?: number;
  interactive?: boolean;
}

export const Block: React.FC<BlockProps> = ({ 
  children, 
  className = '', 
  padding = 'p-6',
  texture = 'none', // Default none to allow clean composition, but ready for texture
  textureOpacity = 0.1,
  interactive = false,
  ...props
}) => {
  return (
    <div 
      data-component="block"
      className={`
        bg-white 
        rounded-[var(--radius-xl)]
        border-subtle 
        shadow-[var(--shadow-1)]
        relative flex flex-col
        ${padding} 
        ${interactive ? 'blob-btn cursor-pointer hover:shadow-[var(--shadow-2)]' : ''} 
        ${className}
      `}
      {...props}
    >
      {texture !== 'none' && (
          <div className="absolute inset-0 overflow-hidden rounded-[var(--radius-xl)] pointer-events-none z-0">
             <TextureOverlay type={texture} opacity={textureOpacity} />
          </div>
      )}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};