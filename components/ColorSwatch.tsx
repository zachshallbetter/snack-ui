import React, { useState } from 'react';

interface ColorSwatchProps {
  name: string;
  hex: string;
  className: string;
  shadow?: string;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({ name, hex, className, shadow }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div data-component="color-swatch" className="space-y-3 group cursor-pointer" onClick={handleCopy}>
      <div className={`h-24 rounded-2xl ${className} ${shadow ? `shadow-lg ${shadow}` : 'border border-gray-100 shadow-sm'} transition-transform duration-300 group-hover:scale-105 relative overflow-hidden`}>
         {copied && (
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center animate-fadeIn">
                <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-widest shadow-sm">Copied!</span>
            </div>
         )}
      </div>
      <div className="flex justify-between items-center text-xs px-1">
        <span className="font-bold text-gray-700">{name}</span>
        <span className="font-mono text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded text-[10px] transition-colors group-hover:bg-gray-100">{hex}</span>
      </div>
    </div>
  );
};