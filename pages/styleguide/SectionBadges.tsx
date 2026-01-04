import React, { useState, useEffect } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Badge, BadgeVariant } from '../../components/ui/Badge';
import { Icon } from '../../components/ui/Icon';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { TextureOverlay } from '../../components/TextureOverlay';
import { ToggleGroup } from '../../components/ToggleGroup';
import { ColorSwatchButton } from '../../components/ColorSwatchButton';

export const SectionBadges: React.FC = () => {
  // Anatomy Lab State
  const [bgContext, setBgContext] = useState<'white' | 'dark' | 'grid'>('white');
  const [labStatus, setLabStatus] = useState<'verified' | 'pending' | 'rejected'>('verified');
  const [showGuides, setShowGuides] = useState(false);

  // Interactive Counter State
  const [notifCount, setNotifCount] = useState(12);
  const [bellCount, setBellCount] = useState(3);
  const [msgCount, setMsgCount] = useState(99);

  // Auto-increment demonstration
  useEffect(() => {
    const interval = setInterval(() => {
        setNotifCount(c => c > 99 ? 1 : c + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const bgConfig = {
    white: { 
        class: 'bg-white border-gray-100', 
    },
    dark: { 
        class: 'bg-gray-900 border-gray-800', 
    },
    grid: { 
        class: 'bg-blue-50 border-blue-100', 
    }
  };

  const getLabBadge = () => {
      switch(labStatus) {
          case 'verified': return { variant: 'success' as BadgeVariant, icon: 'fa-check', label: 'Verified' };
          case 'pending': return { variant: 'warning' as BadgeVariant, icon: 'fa-clock', label: 'Pending' };
          case 'rejected': return { variant: 'danger' as BadgeVariant, icon: 'fa-times', label: 'Rejected' };
      }
  };
  const labBadge = getLabBadge();

  return (
  <section>
    <StyleGuideHeader number="08" title="Status Indicators & Badges" />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* LEFT COLUMN: ANATOMY LAB */}
        <div>
            <SubsectionHeader title="Badge Anatomy Lab" icon="fa-microscope" />
            
            <div className={`rounded-[var(--radius-xl)] h-[400px] border transition-all duration-500 relative overflow-hidden flex flex-col shadow-[var(--shadow-1)] ${bgConfig[bgContext].class}`}>
                
                {/* Texture Layers */}
                {bgContext === 'grid' && <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,var(--cyan)_1px,transparent_1px),linear-gradient(to_bottom,var(--cyan)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>}
                {bgContext === 'dark' && <TextureOverlay type="grain" opacity={0.15} />}
                
                {/* Header Controls */}
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-30">
                    <ToggleGroup
                        options={[
                            { value: 'verified', label: 'Verified' },
                            { value: 'pending', label: 'Pending' },
                            { value: 'rejected', label: 'Rejected' }
                        ]}
                        value={labStatus}
                        onChange={(val) => setLabStatus(val as 'verified' | 'pending' | 'rejected')}
                        variant="glass"
                        size="sm"
                        className="bg-white/80 backdrop-blur-md rounded-full p-1 border border-black/5 shadow-sm"
                    />

                    <div className="flex gap-2">
                         <button 
                            onClick={() => setShowGuides(!showGuides)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${showGuides ? 'bg-pink-500 text-white shadow-md' : 'bg-white text-gray-400 border border-gray-100 hover:bg-gray-50'}`}
                            title="Toggle Guides"
                        >
                            <Icon name="fa-ruler-combined" size="xs" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {/* Footer Controls (Background) */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center z-30">
                     <div className="flex gap-2 p-1.5 bg-white/80 backdrop-blur-md rounded-full border border-gray-100 shadow-sm">
                        {(['white', 'dark', 'grid'] as const).map(bg => {
                            const colorMap = {
                                white: '#fff',
                                dark: '#1A1A1A',
                                grid: '#EFF6FF',
                            };
                            return (
                                <ColorSwatchButton
                                    key={bg}
                                    color={colorMap[bg]}
                                    isActive={bg === bgContext}
                                    size="sm"
                                    onClick={() => setBgContext(bg)}
                                    className={bg !== bgContext ? 'opacity-50' : ''}
                                />
                            );
                        })}
                    </div>
                </div>

                {/* The Subject Badge */}
                <div className="flex-1 flex items-center justify-center relative z-10">
                    <div className="relative group cursor-default">
                        {/* Guides Layer */}
                        {showGuides && (
                            <div className="absolute -inset-10 pointer-events-none animate-fadeIn">
                                {/* Vertical Center Line */}
                                <div className="absolute left-1/2 top-0 bottom-0 border-l border-dashed border-pink-400/40"></div>
                                {/* Horizontal Center Line */}
                                <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-pink-400/40"></div>
                                
                                {/* Padding Box Simulation (Outer) */}
                                <div className="absolute inset-2 border border-blue-400/30 rounded-xl scale-[2.5]"></div>
                                
                                {/* Measurements */}
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1 translate-x-full pl-2">
                                    <div className="h-[24px] border-y border-pink-500 w-1 scale-y-[2.5]"></div>
                                    <span className="text-[10px] font-mono text-pink-500 font-bold bg-pink-50 px-1 rounded shadow-sm">24px</span>
                                </div>
                            </div>
                        )}

                        <div className="transform scale-[2.5] origin-center shadow-sm transition-all duration-300">
                            <Badge variant={labBadge.variant} icon={labBadge.icon}>{labBadge.label}</Badge>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="mt-8">
                <UsageRule 
                  title="Scale & Legibility" 
                  rule="Badges come in two fixed heights: 24px (MD) for table rows/cards and 20px (SM) for dense metadata lines. Font size is calibrated to 10px bold." 
                />
            </div>
        </div>

        {/* RIGHT COLUMN: VARIANTS */}
        <div>
           
           {/* 1. NOTIFICATION COUNTERS */}
           <SubsectionHeader title="Notification Counters" />
           <div className="bg-white rounded-[var(--radius-xl)] p-8 border border-gray-100 shadow-[var(--shadow-1)] mb-12 flex justify-around items-center h-32">
                
                {/* Standalone - Auto Incrementing */}
                <div className="flex flex-col items-center gap-3 group w-20">
                    <div className="relative h-8 flex items-center">
                        <Badge variant="notification" className="min-w-[2rem] text-xs shadow-lg shadow-pink-200 group-hover:-translate-y-1 transition-transform">
                            {notifCount}
                        </Badge>
                    </div>
                    <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest group-hover:text-pink-400 transition-colors">Standalone</span>
                </div>

                {/* Icon - Interactive */}
                <div className="flex flex-col items-center gap-3 group cursor-pointer w-20" onClick={() => setBellCount(c => c + 1)}>
                    <div className="relative">
                        <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-gray-900 group-hover:bg-white border border-transparent group-hover:border-gray-100 shadow-sm transition-all">
                            <Icon name="fa-bell" size="lg" className={bellCount > 0 ? 'animate-tada' : ''} aria-hidden="true" />
                        </div>
                        {bellCount > 0 && (
                            <div className="absolute -top-1 -right-1 animate-bounce-subtle">
                                <Badge variant="notification" size="dot" className="border-2 border-white shadow-md bg-red-500">
                                    {bellCount}
                                </Badge>
                            </div>
                        )}
                    </div>
                    <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest group-hover:text-gray-500 transition-colors">On Icon</span>
                </div>

                {/* Button - Interactive */}
                <div className="flex flex-col items-center gap-3 group cursor-pointer w-20" onClick={() => setMsgCount(c => c + 1)}>
                    <div className="relative">
                        <div className="h-10 w-10 bg-gray-900 rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                            <Icon name="fa-envelope" size="md" aria-hidden="true" />
                        </div>
                        <div className="absolute -top-2 -right-2 transition-all duration-300">
                            <Badge variant="notification" className="h-5 px-1.5 text-[9px] border-2 border-white shadow-md bg-pink-500 rounded-full">
                                {msgCount > 99 ? '99+' : msgCount}
                            </Badge>
                        </div>
                    </div>
                    <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest group-hover:text-gray-500 transition-colors">Action</span>
                </div>
           </div>

           {/* 2. CONTEXTUAL USAGE (TABLE ROWS) */}
           <SubsectionHeader title="Contextual Usage" />
           <div className="space-y-3">
                {/* Header Row */}
                <div className="flex items-center px-4 pb-2 text-[9px] font-black text-gray-300 uppercase tracking-widest">
                    <div className="w-24">Order ID</div>
                    <div className="flex-1">Status</div>
                    <div className="w-20 text-right">Date</div>
                </div>

               {[
                   { id: '#SK-9921', label: 'Delivered', icon: 'fa-check', variant: 'success', date: 'Just now' },
                   { id: '#SK-9920', label: 'Shipped', icon: 'fa-truck', variant: 'info', date: '2h ago' },
                   { id: '#SK-9919', label: 'Processing', icon: 'fa-clock', variant: 'warning', date: '1d ago' },
                   { id: '#SK-8800', label: 'Cancelled', icon: 'fa-times', variant: 'neutral', date: 'Oct 20' },
               ].map((item) => (
                   <div key={item.id} className="group flex items-center p-3 px-4 bg-white rounded-xl transition-all hover:shadow-md border border-gray-100 cursor-default hover:-translate-y-0.5">
                       <div className="w-24 font-mono text-xs font-bold text-gray-900">{item.id}</div>
                       <div className="flex-1">
                           <Badge variant={item.variant as any} icon={item.icon} size="sm">
                               {item.label}
                           </Badge>
                       </div>
                       <div className="w-20 text-right text-[10px] font-mono text-gray-400 group-hover:text-gray-600">
                           {item.date}
                       </div>
                   </div>
               ))}
           </div>
        </div>
    </div>
  </section>
  );
};