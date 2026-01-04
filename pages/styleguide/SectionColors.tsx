import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { Card } from '../../components/ui/Card';
import { ColorSwatch } from '../../components/ColorSwatch';
import { ColorSwatchButton } from '../../components/ColorSwatchButton';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';

export const SectionColors: React.FC = () => {
  const [activeHue, setActiveHue] = useState<'pink' | 'blue' | 'lime' | 'violet' | 'yellow' | 'orange'>('pink');
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [showColorInfo, setShowColorInfo] = useState(false);
  
  // Helper to convert hex to RGB
  const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  // Helper to convert hex to HSL
  const hexToHsl = (hex: string): { h: number; s: number; l: number } | null => {
    const rgb = hexToRgb(hex);
    if (!rgb) return null;
    
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  // Copy to clipboard helper
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedValue(label);
    setTimeout(() => setCopiedValue(null), 2000);
  };

  // Get CSS variable name for accent colors
  const getCssVarName = (key: string): string => {
    const varMap: Record<string, string> = {
      pink: '--primary',
      blue: '--cyan',
      lime: '--lime',
      violet: '--ultra',
      yellow: '--banana',
      orange: '--orange',
    };
    return varMap[key] || '--primary';
  };
  
  // Redesigned palette with improved harmony and accessibility
  const hues = {
    pink: { 
      name: 'Magenta', 
      hex: '#E91E63', 
      bg: 'bg-[var(--primary)]', 
      text: 'text-pink-600', 
      light: 'bg-pink-50', 
      border: 'border-pink-200', 
      ramp: ['#FCE4EC', '#F8BBD0', '#F48FB1', '#E91E63', '#C2185B', '#880E4F'] 
    },
    blue: { 
      name: 'Azure', 
      hex: '#00BCD4', 
      bg: 'bg-[var(--cyan)]', 
      text: 'text-cyan-700', 
      light: 'bg-cyan-50', 
      border: 'border-cyan-200', 
      ramp: ['#E0F7FA', '#B2EBF2', '#4DD0E1', '#00BCD4', '#0097A7', '#006064'] 
    },
    lime: { 
      name: 'Emerald', 
      hex: '#4CAF50', 
      bg: 'bg-[var(--lime)]', 
      text: 'text-green-700', 
      light: 'bg-green-50', 
      border: 'border-green-200', 
      ramp: ['#E8F5E9', '#C8E6C9', '#81C784', '#4CAF50', '#388E3C', '#1B5E20'] 
    },
    violet: { 
      name: 'Violet', 
      hex: '#9C27B0', 
      bg: 'bg-[var(--ultra)]', 
      text: 'text-purple-700', 
      light: 'bg-purple-50', 
      border: 'border-purple-200', 
      ramp: ['#F3E5F5', '#E1BEE7', '#BA68C8', '#9C27B0', '#7B1FA2', '#4A148C'] 
    },
    yellow: { 
      name: 'Amber', 
      hex: '#FFC107', 
      bg: 'bg-[var(--banana)]', 
      text: 'text-amber-700', 
      light: 'bg-amber-50', 
      border: 'border-amber-200', 
      ramp: ['#FFF8E1', '#FFECB3', '#FFE082', '#FFC107', '#FFA000', '#FF6F00'] 
    },
    orange: { 
      name: 'Coral', 
      hex: '#FF5722', 
      bg: 'bg-[var(--orange)]', 
      text: 'text-orange-700', 
      light: 'bg-orange-50', 
      border: 'border-orange-200', 
      ramp: ['#FFEBEE', '#FFCCBC', '#FFAB91', '#FF5722', '#E64A19', '#BF360C'] 
    },
  };

  // Accent colors mapping for interactive selection
  const accentColors = [
    { key: 'pink' as const, name: 'Magenta', hex: '#E91E63', className: 'bg-[var(--primary)]' },
    { key: 'blue' as const, name: 'Azure', hex: '#00BCD4', className: 'bg-[var(--cyan)]' },
    { key: 'lime' as const, name: 'Emerald', hex: '#4CAF50', className: 'bg-[var(--lime)]' },
    { key: 'yellow' as const, name: 'Amber', hex: '#FFC107', className: 'bg-[var(--banana)]' },
    { key: 'violet' as const, name: 'Violet', hex: '#9C27B0', className: 'bg-[var(--ultra)]' },
    { key: 'orange' as const, name: 'Coral', hex: '#FF5722', className: 'bg-[var(--orange)]' },
  ];

  const current = hues[activeHue];

  // Get complementary/harmonious pairings for each color
  const getColorPairings = (hue: typeof activeHue): Array<{key: typeof activeHue, name: string, hex: string, bg: string, description: string}> => {
    const pairings: Record<typeof activeHue, Array<{key: typeof activeHue, name: string, hex: string, bg: string, description: string}>> = {
      pink: [
        { key: 'blue', name: 'Azure', hex: '#00BCD4', bg: 'bg-[var(--cyan)]', description: 'Complementary' },
        { key: 'lime', name: 'Emerald', hex: '#4CAF50', bg: 'bg-[var(--lime)]', description: 'Harmonious' },
        { key: 'violet', name: 'Violet', hex: '#9C27B0', bg: 'bg-[var(--ultra)]', description: 'Analogous' },
      ],
      blue: [
        { key: 'pink', name: 'Magenta', hex: '#E91E63', bg: 'bg-[var(--primary)]', description: 'Complementary' },
        { key: 'lime', name: 'Emerald', hex: '#4CAF50', bg: 'bg-[var(--lime)]', description: 'Harmonious' },
        { key: 'yellow', name: 'Amber', hex: '#FFC107', bg: 'bg-[var(--banana)]', description: 'Vibrant' },
      ],
      lime: [
        { key: 'pink', name: 'Magenta', hex: '#E91E63', bg: 'bg-[var(--primary)]', description: 'Bridges' },
        { key: 'blue', name: 'Azure', hex: '#00BCD4', bg: 'bg-[var(--cyan)]', description: 'Bridges' },
        { key: 'yellow', name: 'Amber', hex: '#FFC107', bg: 'bg-[var(--banana)]', description: 'Natural' },
      ],
      violet: [
        { key: 'pink', name: 'Magenta', hex: '#E91E63', bg: 'bg-[var(--primary)]', description: 'Analogous' },
        { key: 'yellow', name: 'Amber', hex: '#FFC107', bg: 'bg-[var(--banana)]', description: 'Contrast' },
        { key: 'orange', name: 'Coral', hex: '#FF5722', bg: 'bg-[var(--orange)]', description: 'Energetic' },
      ],
      yellow: [
        { key: 'blue', name: 'Azure', hex: '#00BCD4', bg: 'bg-[var(--cyan)]', description: 'Vibrant' },
        { key: 'lime', name: 'Emerald', hex: '#4CAF50', bg: 'bg-[var(--lime)]', description: 'Natural' },
        { key: 'violet', name: 'Violet', hex: '#9C27B0', bg: 'bg-[var(--ultra)]', description: 'Contrast' },
      ],
      orange: [
        { key: 'blue', name: 'Azure', hex: '#00BCD4', bg: 'bg-[var(--cyan)]', description: 'Dynamic' },
        { key: 'violet', name: 'Violet', hex: '#9C27B0', bg: 'bg-[var(--ultra)]', description: 'Energetic' },
        { key: 'yellow', name: 'Amber', hex: '#FFC107', bg: 'bg-[var(--banana)]', description: 'Warm' },
      ],
    };
    return pairings[hue] || [];
  };

  // Redesigned status colors with better distinction
  const statusTokens = [
    { name: '--status-error', desc: 'Error states', hex: '#DC3545', tw: 'bg-red-500/20' },
    { name: '--status-success', desc: 'Success states', hex: '#28A745', tw: 'bg-green-500/20' },
    { name: '--status-warning', desc: 'Warning states', hex: '#FF9800', tw: 'bg-orange-500/20' },
    { name: '--status-loading', desc: 'Loading states', hex: '#17A2B8', tw: 'bg-teal-500/20' },
    { name: '--status-info', desc: 'Info states', hex: '#2196F3', tw: 'bg-blue-500/20' },
  ];

  return (
    <section>
      <StyleGuideHeader number="02" title="Color Palette" />
      
      {/* Philosophy & Introduction */}
      <div className="mb-12">
        <Card variant="elevated" shadow="1" className="p-8 lg:p-12 relative overflow-hidden">
          {/* Subtle animated gradient background */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
            <div 
              className="absolute top-0 left-0 w-full h-full transition-opacity duration-1000"
              style={{
                background: `radial-gradient(circle at 20% 30%, ${hues[activeHue].hex} 0%, transparent 50%)`
              }}
            ></div>
          </div>
          
          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-10">
              <h2 className="text-4xl font-black text-gray-900 mb-3">Mathematical Harmony</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Each accent color is carefully positioned on the color wheel to create 
                <strong className="text-gray-900"> visual harmony</strong>. Click any color to explore its complete system.
              </p>
            </div>

            {/* Interactive Color Wheel */}
            <div className="relative mb-10">
              <div className="relative h-80 flex items-center justify-center [&:hover]:!transform-none [&:hover]:!translate-y-0 [&:hover]:!shadow-none">
                {/* Central hub with active color */}
                <div 
                  className="absolute w-40 h-40 rounded-full shadow-2xl transition-opacity duration-500 cursor-pointer group/hub [&:hover]:!transform-none [&:hover]:!translate-y-0 [&:hover]:!shadow-2xl"
                  style={{
                    background: `radial-gradient(circle, ${current.hex} 0%, ${current.hex}88 100%)`,
                    transform: 'translate(-50%, -50%)',
                    left: '50%',
                    top: '50%',
                  }}
                  onClick={() => setActiveHue(activeHue)}
                >
                  <div className="absolute inset-0 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover/hub:opacity-100 transition-opacity duration-300">
                    <span className="text-xs font-black text-white drop-shadow-lg">{current.name}</span>
                  </div>
                </div>
                
                {/* Orbiting color circles with labels */}
                {accentColors.map((accent, index) => {
                  const angle = (index * 60 - 90) * (Math.PI / 180);
                  const radius = 140;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  const isActive = activeHue === accent.key;
                  
                  return (
                    <div
                      key={accent.key}
                      className="absolute group/color [&:hover]:!transform-none [&:hover]:!translate-y-0"
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    >
                      {/* Color circle */}
                      <button
                        className={`
                          relative w-16 h-16 rounded-full shadow-lg transition-transform duration-300 
                          cursor-pointer border-4 border-white
                          ${isActive ? 'scale-125 shadow-2xl ring-4 ring-gray-900 ring-offset-2' : ''}
                          [&:hover]:!translate-y-0
                        `}
                        style={{
                          backgroundColor: accent.hex,
                          transform: isActive ? 'translate(-50%, -50%) scale(1.25)' : 'translate(-50%, -50%) scale(1)',
                        }}
                        onClick={() => setActiveHue(accent.key)}
                        aria-label={`Select ${accent.name} color`}
                        onMouseEnter={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.1)';
                            e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) {
                            e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)';
                            e.currentTarget.style.boxShadow = '';
                          }
                        }}
                      >
                        {isActive && (
                          <div className="absolute inset-0 rounded-full flex items-center justify-center">
                            <Icon name="fa-check" size="sm" className="text-white drop-shadow-lg" />
                          </div>
                        )}
                      </button>
                      
                      {/* Label tooltip */}
                      <div className={`
                        absolute left-1/2 -translate-x-1/2 mt-2 
                        opacity-0 group-hover/color:opacity-100 
                        transition-opacity duration-200 pointer-events-none
                        ${index < 3 ? 'top-full' : 'bottom-full mb-2'}
                      `}>
                        <div className="bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
                          {accent.name}
                          <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"
                            style={{ [index < 3 ? 'bottom' : 'top']: '-4px' }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                
                {/* Animated connecting lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
                  {accentColors.map((accent, index) => {
                    const angle = (index * 60 - 90) * (Math.PI / 180);
                    const radius = 140;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    const isActive = activeHue === accent.key;
                    
                    return (
                      <line
                        key={accent.key}
                        x1="50%"
                        y1="50%"
                        x2={`calc(50% + ${x}px)`}
                        y2={`calc(50% + ${y}px)`}
                        stroke={accent.hex}
                        strokeWidth={isActive ? '2' : '1'}
                        opacity={isActive ? 0.3 : 0.1}
                        className="transition-all duration-300"
                      />
                    );
                  })}
                </svg>
              </div>
              
              {/* Color relationship legend */}
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex gap-1">
                    <div className="w-4 h-4 rounded bg-[var(--primary)]"></div>
                    <div className="w-4 h-4 rounded bg-[var(--cyan)]"></div>
                  </div>
                  <span className="text-xs font-semibold text-gray-700">Complementary</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex gap-1">
                    <div className="w-4 h-4 rounded bg-[var(--primary)]"></div>
                    <div className="w-4 h-4 rounded bg-[var(--lime)]"></div>
                    <div className="w-4 h-4 rounded bg-[var(--cyan)]"></div>
                  </div>
                  <span className="text-xs font-semibold text-gray-700">Harmonious</span>
                </div>
              </div>
            </div>

            {/* Philosophy sections in grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-gray-200">
              <div className="p-6 bg-gray-50 rounded-xl">
                <h3 className="text-lg font-black text-gray-900 mb-3 flex items-center gap-2">
                  <Icon name="fa-palette" size="sm" className="text-[var(--primary)]" />
                  The Sticker Aesthetic
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Sticker Snack is about <strong className="text-gray-900">playful self-expression</strong>. Our colors capture 
                  that energy—bold, vibrant, and memorable. But we're also a serious e-commerce platform, so we refined these 
                  vibrant hues to feel <strong className="text-gray-900">sophisticated, not childish</strong>.
                </p>
              </div>
              
              <div className="p-6 bg-gray-50 rounded-xl">
                <h3 className="text-lg font-black text-gray-900 mb-3 flex items-center gap-2">
                  <Icon name="fa-circle" size="sm" className="text-gray-400" />
                  The Refined Neutrals
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Our neutrals aren't pure grays—they have <strong className="text-gray-900">subtle warm undertones</strong> that prevent 
                  the interface from feeling cold or sterile. This warmth makes the interface feel 
                  <strong className="text-gray-900"> inviting and human</strong>, even when showing technical information.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* LEFT: COLOR LAB */}
        <div className="space-y-6">
          <div>
            <SubsectionHeader title="Color Alchemy Lab" icon="fa-flask" />
            <p className="text-sm text-gray-600 mt-2 mb-6">
              Each accent color generates a complete system—from whisper-light backgrounds (50) to bold, attention-grabbing 
              interactions (500) to deep, dramatic accents (900). This ensures every color can serve multiple roles while 
              maintaining visual consistency.
            </p>
          </div>

          <Card
            variant="elevated"
            shadow="2"
            texture="dots"
            textureOpacity={0.08}
            className="p-8 relative overflow-hidden w-full"
          >
            {/* Gradient Background Accent */}
            <div 
              className="absolute inset-0 opacity-5 pointer-events-none transition-opacity duration-700"
              style={{ 
                background: `radial-gradient(circle at 30% 20%, ${current.hex} 0%, transparent 50%)`
              }}
            />

            {/* Header with Color Name */}
            <div className="relative z-10 mb-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-black text-gray-900">{current.name}</h3>
                    <button
                      onClick={() => setShowColorInfo(!showColorInfo)}
                      className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <Icon name={showColorInfo ? "fa-chevron-up" : "fa-info-circle"} size="sm" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => copyToClipboard(current.hex, 'hex')}
                      className="text-xs font-mono text-gray-500 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
                    >
                      {copiedValue === 'hex' ? '✓ Copied!' : current.hex}
                    </button>
                    <button
                      onClick={() => copyToClipboard(`var(${getCssVarName(activeHue)})`, 'css')}
                      className="text-xs font-mono text-gray-500 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
                    >
                      {copiedValue === 'css' ? '✓ Copied!' : `var(${getCssVarName(activeHue)})`}
                    </button>
                  </div>
                </div>
                <div 
                  className="w-14 h-14 rounded-2xl shadow-lg border-4 border-white transition-all duration-500 cursor-pointer hover:scale-110"
                  style={{ backgroundColor: current.hex }}
                  onClick={() => copyToClipboard(current.hex, 'hex')}
                  title="Click to copy hex"
                />
              </div>

              {/* Color Information Panel */}
              {showColorInfo && (() => {
                const rgb = hexToRgb(current.hex);
                const hsl = hexToHsl(current.hex);
                return (
                  <div className="mb-4 p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      {rgb && (
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">RGB</p>
                          <button
                            onClick={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, 'rgb')}
                            className="text-xs font-mono text-gray-700 hover:text-gray-900 transition-colors"
                          >
                            {copiedValue === 'rgb' ? '✓ Copied!' : `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`}
                          </button>
                        </div>
                      )}
                      {hsl && (
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">HSL</p>
                          <button
                            onClick={() => copyToClipboard(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, 'hsl')}
                            className="text-xs font-mono text-gray-700 hover:text-gray-900 transition-colors"
                          >
                            {copiedValue === 'hsl' ? '✓ Copied!' : `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`}
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-2">Usage</p>
                      <div className="space-y-1.5">
                        <code className="block text-xs font-mono bg-white px-2 py-1 rounded border border-gray-200">
                          {`className="bg-[var(${getCssVarName(activeHue)})]"`}
                        </code>
                        <code className="block text-xs font-mono bg-white px-2 py-1 rounded border border-gray-200">
                          {`style={{ backgroundColor: '${current.hex}' }}`}
                        </code>
                      </div>
                    </div>
                  </div>
                );
              })()}

            </div>

            {/* The Resulting System */}
            <div className="space-y-4 relative z-10">
              {/* 1. Surface */}
              <div className={`p-5 rounded-2xl ${current.light} border-2 ${current.border} flex items-center justify-between transition-all duration-500 hover:shadow-md group`}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-black uppercase tracking-widest ${current.text}`}>
                      Surface
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono bg-white/60 px-2 py-0.5 rounded-full">
                      50
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">Backgrounds &amp; Cards</p>
                </div>
                <div className={`w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center ${current.text} text-xl group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name="fa-layer-group" size="lg" aria-hidden="true" />
                </div>
              </div>

              {/* 2. Interactive */}
              <div
                className={[
                  "p-5 rounded-2xl shadow-lg flex items-center justify-between transition-all duration-500 hover:shadow-xl group",
                  current.bg,
                  ['yellow', 'lime', 'orange'].includes(activeHue)
                    ? 'text-black'
                    : 'text-white'
                ].join(' ')}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-black uppercase tracking-widest block">
                      Interactive
                    </span>
                    <span
                      className={[
                        "text-[10px] font-mono px-2 py-0.5 rounded-full",
                        ['yellow', 'lime', 'orange'].includes(activeHue)
                          ? "bg-black/20"
                          : "bg-white/30"
                      ].join(' ')}
                    >
                      500
                    </span>
                  </div>
                  <span
                    className={[
                      "text-xs",
                      ['yellow', 'lime', 'orange'].includes(activeHue)
                        ? "text-black/70"
                        : "text-white/90"
                    ].join(' ')}
                  >
                    Buttons &amp; Actions
                  </span>
                </div>
                <div
                  className={[
                    "w-12 h-12 backdrop-blur-md rounded-2xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300",
                    ['yellow', 'lime', 'orange'].includes(activeHue)
                      ? "bg-black/15"
                      : "bg-white/25"
                  ].join(' ')}
                >
                  <Icon name="fa-mouse-pointer" size="lg" aria-hidden="true" />
                </div>
              </div>

              {/* 3. Enhanced Ramp Visualization */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">Color Ramp</span>
                  <span className="text-[10px] text-gray-400 font-mono">50 → 900</span>
                </div>
                <div className="flex h-12 rounded-xl overflow-hidden shadow-md border-2 border-gray-100 group/ramp relative">
                  {current.ramp.map((hex, index) => {
                    const shade = index === 0 ? '50' : index === current.ramp.length - 1 ? '900' : `${(index + 1) * 100}`;
                    return (
                      <button
                        key={hex}
                        onClick={() => copyToClipboard(hex, `ramp-${index}`)}
                        className="flex-1 flex flex-col items-center justify-center hover:flex-[1.5] transition-all duration-300 group/item relative cursor-pointer overflow-visible"
                        style={{ backgroundColor: hex }}
                      >
                        <span className="opacity-0 group-hover/item:opacity-100 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-[9px] font-mono font-bold absolute top-2 left-1/2 -translate-x-1/2 transition-all duration-200 z-20 whitespace-nowrap shadow-lg pointer-events-none">
                          {copiedValue === `ramp-${index}` ? '✓ Copied!' : hex}
                        </span>
                        <span className="opacity-0 group-hover/item:opacity-100 text-[8px] font-black text-white/90 absolute bottom-2 left-1/2 -translate-x-1/2 transition-all duration-200 z-20 drop-shadow-lg pointer-events-none">
                          {shade}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Comprehensive Usage Examples */}
              <div className="space-y-3 pt-3 border-t border-gray-200">
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">Usage Examples</span>
                
                {/* Buttons */}
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-500 font-medium">Buttons</p>
                  <div className="flex flex-wrap gap-2">
                    <button className={`px-4 py-2 rounded-xl ${current.bg} ${['yellow', 'lime', 'orange'].includes(activeHue) ? 'text-black' : 'text-white'} font-semibold text-xs shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105`}>
                      Primary Button
                    </button>
                    <button className={`px-4 py-2 rounded-xl border-2 ${current.border} ${current.light} ${current.text} font-semibold text-xs hover:bg-opacity-80 transition-all duration-200 hover:scale-105`}>
                      Secondary Button
                    </button>
                    <button 
                      className={`px-4 py-2 rounded-xl bg-transparent border-2 ${current.border} ${current.text} font-semibold text-xs transition-all duration-200 hover:scale-105`}
                    >
                      Outline Button
                    </button>
                  </div>
                </div>

                {/* Alerts */}
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-500 font-medium">Alerts & Notifications</p>
                  <div className={`p-3 rounded-xl ${current.light} border-l-4 ${current.border.replace('border-', 'border-l-')} space-y-1`}>
                    <div className="flex items-center gap-2">
                      <Icon name="fa-info-circle" size="sm" className={current.text} />
                      <p className={`text-xs font-semibold ${current.text}`}>Information Alert</p>
                    </div>
                    <p className="text-[10px] text-gray-600">This is an example alert using the {current.name.toLowerCase()} color system.</p>
                  </div>
                </div>

                {/* Text Examples */}
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-500 font-medium">Text & Typography</p>
                  <div className="space-y-1.5">
                    <h4 className={`text-base font-black ${current.text}`}>Heading Text</h4>
                    <p className={`text-sm font-semibold ${current.text}`}>Subheading Text</p>
                    <p className={`text-xs ${current.text} opacity-80`}>Body text using the accent color for emphasis.</p>
                    <p className="text-xs text-gray-600">
                      Regular body text with <span className={current.text + ' font-semibold'}>accented words</span> for highlights.
                    </p>
                  </div>
                </div>

                {/* Badges & Tags */}
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-500 font-medium">Badges & Tags</p>
                  <div className="flex flex-wrap gap-2">
                    <span className={`px-2.5 py-1 rounded-lg ${current.bg} ${['yellow', 'lime', 'orange'].includes(activeHue) ? 'text-black' : 'text-white'} text-[10px] font-semibold`}>
                      New
                    </span>
                    <span className={`px-2.5 py-1 rounded-lg ${current.light} ${current.text} border ${current.border} text-[10px] font-semibold`}>
                      Featured
                    </span>
                    <span className={`px-2.5 py-1 rounded-lg bg-white ${current.text} border-2 ${current.border} text-[10px] font-semibold`}>
                      Tag
                    </span>
                  </div>
                </div>

                {/* Color Pairings */}
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-500 font-medium">Color Pairings</p>
                  <p className="text-[9px] text-gray-500 mb-2">These colors work harmoniously with {current.name}:</p>
                  <div className="space-y-2">
                    {getColorPairings(activeHue).map((pairing) => {
                      const isLightPairing = ['yellow', 'lime', 'orange'].includes(pairing.key);
                      const isCurrentLight = ['yellow', 'lime', 'orange'].includes(activeHue);
                      return (
                        <div key={pairing.key} className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              <div 
                                className="w-6 h-6 rounded-lg shadow-sm border border-gray-200"
                                style={{ backgroundColor: current.hex }}
                              />
                              <div className="text-gray-400 text-xs">+</div>
                              <div 
                                className="w-6 h-6 rounded-lg shadow-sm border border-gray-200"
                                style={{ backgroundColor: pairing.hex }}
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold text-gray-900">{current.name} + {pairing.name}</span>
                                <span className="text-[9px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{pairing.description}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button 
                              className={`flex-1 px-3 py-1.5 rounded-lg ${current.bg} ${isCurrentLight ? 'text-black' : 'text-white'} text-[9px] font-semibold shadow-sm hover:scale-105 transition-transform`}
                              onClick={() => setActiveHue(activeHue)}
                            >
                              Primary
                            </button>
                            <button 
                              className={`flex-1 px-3 py-1.5 rounded-lg ${pairing.bg} ${isLightPairing ? 'text-black' : 'text-white'} text-[9px] font-semibold shadow-sm hover:scale-105 transition-transform`}
                              onClick={() => setActiveHue(pairing.key)}
                            >
                              Accent
                            </button>
                          </div>
                          <div className="p-2 rounded-lg bg-gray-50 border border-gray-200">
                            <div className="flex items-center gap-2 mb-1">
                              <div 
                                className="w-2 h-2 rounded-full border border-gray-300"
                                style={{ backgroundColor: current.hex }}
                              ></div>
                              <span className={`text-[9px] font-semibold ${current.text}`}>{current.name} text</span>
                              <span className="text-[8px] text-gray-400">on</span>
                              <div 
                                className="w-2 h-2 rounded-full border border-gray-300"
                                style={{ backgroundColor: pairing.hex }}
                              ></div>
                              <span className="text-[9px] text-gray-600">{pairing.name} background</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-2 h-2 rounded-full border border-gray-300"
                                style={{ backgroundColor: pairing.hex }}
                              ></div>
                              <span className={`text-[9px] font-semibold ${hues[pairing.key].text}`}>{pairing.name} text</span>
                              <span className="text-[8px] text-gray-400">on</span>
                              <div 
                                className="w-2 h-2 rounded-full border border-gray-300"
                                style={{ backgroundColor: current.hex }}
                              ></div>
                              <span className="text-[9px] text-gray-600">{current.name} background</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Color Combinations */}
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-500 font-medium">Background Combinations</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className={`p-3 rounded-lg ${current.bg} ${['yellow', 'lime', 'orange'].includes(activeHue) ? 'text-black' : 'text-white'}`}>
                      <p className="text-[10px] font-bold mb-1">On Color</p>
                      <p className="text-[9px] opacity-90">White/Black text</p>
                    </div>
                    <div className={`p-3 rounded-lg ${current.light} border ${current.border}`}>
                      <p className={`text-[10px] font-bold mb-1 ${current.text}`}>On Light</p>
                      <p className="text-[9px] text-gray-600">Accent text</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div>
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-3">The Color Scale System</h3>
            <div className="space-y-4 text-sm text-gray-700">
              <div>
                <p className="font-semibold text-gray-900 mb-2">Why a Scale?</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  A single color can't serve every purpose. We need light tints for backgrounds, medium tones for 
                  interactive elements, and deep shades for emphasis. Each color in our palette generates a complete 
                  scale—ensuring we never have to compromise or mix systems.
                </p>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <p className="font-semibold text-gray-900 mb-2">The Numbers</p>
                <p className="text-xs text-gray-600 leading-relaxed">
                  <strong className="text-gray-900">50</strong> = Subtle backgrounds, barely-there hints of color<br/>
                  <strong className="text-gray-900">500</strong> = Primary interactive color, the "true" hue<br/>
                  <strong className="text-gray-900">900</strong> = Deep, dramatic accents for maximum contrast
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: COLOR PALETTE */}
        <div className="space-y-6">
          <div>
            <SubsectionHeader title="Color Palette" />
            <p className="text-sm text-gray-600 mt-2 mb-6">
              Our complete color system organized by purpose. Each category serves a specific role in creating 
              clear, accessible, and delightful interfaces.
            </p>
          </div>
          
          {/* Vibrant Accents */}
          <div>
            <div className="mb-5">
              <div className="mb-4">
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-2">
                  Vibrant Accents
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  These six colors form the heart of our brand. We chose them because they're <strong className="text-gray-900">energetic without 
                  being overwhelming</strong>, <strong className="text-gray-900">distinct without clashing</strong>, and <strong className="text-gray-900">memorable without being gimmicky</strong>. 
                  Each serves a specific emotional purpose:
                </p>
                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-[var(--primary)] flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Magenta</strong> — Our primary brand color. Bold, confident, and unmistakably ours.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-[var(--cyan)] flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Azure</strong> — Fresh and modern. Used for positive actions and highlights.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-[var(--lime)] flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Emerald</strong> — Growth and success. More sophisticated than pure green.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-[var(--banana)] flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Amber</strong> — Warmth and attention. Less aggressive than pure yellow.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-[var(--ultra)] flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Violet</strong> — Creativity and depth. Adds sophistication to the palette.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-[var(--orange)] flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Coral</strong> — Energy and urgency. Perfect for sales and promotions.</div>
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-gray-500 mt-4 font-medium">
                💡 Click any color to explore its complete system in the Color Alchemy Lab
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {accentColors.map((accent) => {
                const isActive = activeHue === accent.key;
                return (
                  <button
                    key={accent.key}
                    onClick={() => setActiveHue(accent.key)}
                    className={`
                      group text-left transition-all duration-200 relative
                    `}
                  >
                    <ColorSwatch 
                      name={accent.name} 
                      hex={accent.hex} 
                      className={accent.className}
                      shadow={isActive ? 'shadow-lg' : undefined}
                    />
                    {isActive && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-gray-900 rounded-full flex items-center justify-center">
                        <Icon name="fa-check" size="xs" className="text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Neutrals Section */}
          <div>
            <div className="mb-5">
              <div className="mb-4">
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-2">
                  Neutrals &amp; Base
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  We deliberately chose neutrals with <strong className="text-gray-900">warm undertones</strong> rather than pure grays. 
                  This prevents the interface from feeling cold or sterile. Each serves a specific foundational role:
                </p>
                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-gray-900 flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Blackberry</strong> — Deep charcoal with subtle warmth. Readable but not harsh. Used for primary text and dark surfaces.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-white border border-gray-200 flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Surface</strong> — Pure white for cards and elevated elements. Creates clear separation and hierarchy.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-gray-50 border border-gray-200 flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Canvas</strong> — Soft off-white for page backgrounds. Warm enough to feel inviting, neutral enough to not compete.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded bg-gray-100 border border-gray-200 flex-shrink-0 mt-0.5"></span>
                    <div><strong className="text-gray-900">Overlay</strong> — Subtle gray for overlays and dividers. Provides depth without visual weight.</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-2 rounded-lg border border-gray-200">
                <p className="text-[9px] text-gray-600 leading-relaxed">
                  <strong className="text-gray-900">The 80/20 Rule:</strong> Use neutrals for 80% of your interface (text, backgrounds, 
                  borders). Reserve vibrant accents for the 20% that needs attention (buttons, highlights, status indicators). 
                  This creates visual hierarchy and prevents color fatigue.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'Blackberry', hex: '#1A1A1A', className: 'bg-gray-900', var: '--blackberry' },
                { name: 'Surface', hex: '#FFFFFF', className: 'bg-white border border-gray-100', var: '--surface' },
                { name: 'Canvas', hex: '#F8F9FA', className: 'bg-gray-50 border border-gray-200', var: '--canvas' },
                { name: 'Overlay', hex: '#E9ECEF', className: 'bg-gray-100 border border-gray-200', var: '--overlay' },
              ].map((neutral) => (
                <div key={neutral.name} className="group">
                  <div 
                    className={`h-20 rounded-xl shadow-md transition-shadow duration-300 group-hover:shadow-lg relative overflow-hidden cursor-pointer ${neutral.className}`}
                    onClick={() => copyToClipboard(neutral.hex, `neutral-hex-${neutral.name}`)}
                  >
                    {copiedValue === `neutral-hex-${neutral.name}` && (
                      <div className="absolute inset-0 bg-black/10 flex items-center justify-center animate-fadeIn">
                        <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest shadow-sm">Copied!</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-2">
                    <code className="font-mono text-gray-700 bg-white px-1.5 py-0.5 rounded border border-gray-200 text-[9px] block mb-1 font-semibold">
                      {neutral.var}
                    </code>
                    <p className="text-[10px] text-gray-600 font-medium mb-0.5">{neutral.name}</p>
                    <p className="text-[9px] font-mono text-gray-400">{neutral.hex}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-[10px] text-gray-600 leading-relaxed">
                All neutrals are available as CSS variables. Use <code className="text-gray-700 bg-gray-100 px-1 py-0.5 rounded border border-gray-200 font-mono text-[9px]">var(--blackberry)</code> for 
                dark text, <code className="text-gray-700 bg-gray-100 px-1 py-0.5 rounded border border-gray-200 font-mono text-[9px]">var(--surface)</code> for 
                white surfaces, <code className="text-gray-700 bg-gray-100 px-1 py-0.5 rounded border border-gray-200 font-mono text-[9px]">var(--canvas)</code> for 
                page backgrounds, and <code className="text-gray-700 bg-gray-100 px-1 py-0.5 rounded border border-gray-200 font-mono text-[9px]">var(--overlay)</code> for 
                overlay layers.
              </p>
            </div>
          </div>

          {/* Status Colors Section */}
          <div>
            <div className="mb-5">
              <div className="mb-4">
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-2">
                  Status Colors
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  We follow <strong className="text-gray-900">universal color conventions</strong>—red for errors, green for success—but 
                  we've refined each to be more distinct and less alarming. Each color serves a specific semantic purpose:
                </p>
                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded flex-shrink-0 mt-0.5" style={{ backgroundColor: '#DC3545' }}></span>
                    <div><strong className="text-gray-900">Error</strong> — Clear but not panic-inducing. Communicates problems without creating anxiety.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded flex-shrink-0 mt-0.5" style={{ backgroundColor: '#28A745' }}></span>
                    <div><strong className="text-gray-900">Success</strong> — Fresh and positive. More sophisticated than pure green, less overwhelming.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded flex-shrink-0 mt-0.5" style={{ backgroundColor: '#FF9800' }}></span>
                    <div><strong className="text-gray-900">Warning</strong> — Warm and attention-grabbing without feeling aggressive or alarming.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded flex-shrink-0 mt-0.5" style={{ backgroundColor: '#17A2B8' }}></span>
                    <div><strong className="text-gray-900">Loading</strong> — Distinct teal that stands apart from other statuses. Signals progress clearly.</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-3 h-3 rounded flex-shrink-0 mt-0.5" style={{ backgroundColor: '#2196F3' }}></span>
                    <div><strong className="text-gray-900">Info</strong> — Clear, informative blue. Trustworthy and professional without being cold.</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-2 rounded-lg border border-gray-200">
                <p className="text-[9px] text-gray-600 leading-relaxed">
                  <strong className="text-gray-900">Accessibility First:</strong> Every status color meets WCAG AA contrast requirements 
                  (4.5:1 for normal text, 3:1 for large text). We test each color against both white and dark backgrounds to ensure 
                  readability in all contexts.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {statusTokens.map((token, i) => (
                <div key={i} className="group">
                  <div 
                    className="h-20 rounded-xl shadow-md transition-shadow duration-300 group-hover:shadow-lg relative overflow-hidden cursor-pointer"
                    style={{ backgroundColor: token.hex }}
                    onClick={() => copyToClipboard(token.hex, `status-${i}`)}
                  >
                    {copiedValue === `status-${i}` && (
                      <div className="absolute inset-0 bg-black/10 flex items-center justify-center animate-fadeIn">
                        <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest shadow-sm">Copied!</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-2">
                    <code className="font-mono text-gray-700 bg-white px-1.5 py-0.5 rounded border border-gray-200 text-[9px] block mb-1 font-semibold">
                      {token.name}
                    </code>
                    <p className="text-[10px] text-gray-600 font-medium mb-0.5">{token.desc}</p>
                    <p className="text-[9px] font-mono text-gray-400">{token.hex}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-[10px] text-gray-600 leading-relaxed">
                Each status color includes a 
                <code className="text-gray-700 bg-gray-100 px-1 py-0.5 rounded border border-gray-200 font-mono text-[9px] mx-1">
                  -light
                </code> 
                variant for subtle backgrounds (e.g., 
                <code className="text-gray-700 bg-gray-100 px-1 py-0.5 rounded border border-gray-200 font-mono text-[9px] mx-1">
                  --status-error-light
                </code>).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};