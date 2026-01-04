import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Icon } from '../../components/ui/Icon';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { ToggleGroup } from '../../components/ToggleGroup';

export const SectionDepth: React.FC = () => {
    const [selectedLevel, setSelectedLevel] = useState<string>('grounded');

    const [showInset, setShowInset] = useState<boolean>(false);

    const levels = [
        { 
            id: 'l0', 
            value: 'flat', 
            label: 'Flat', 
            shadow: 'shadow-l0', 
            y: 'translate-y-0', 
            desc: 'Backgrounds, Base Layer',
            index: 0,
            type: 'elevated'
        },
        { 
            id: 'l1', 
            value: 'grounded', 
            label: 'Grounded', 
            shadow: 'shadow-l1', 
            y: 'translate-y-0', 
            desc: 'Cards, Panels, Inputs',
            index: 1,
            type: 'elevated'
        },
        { 
            id: 'l2', 
            value: 'raised', 
            label: 'Raised', 
            shadow: 'shadow-l2', 
            y: '-translate-y-2', 
            desc: 'Hover States, Active Elements',
            index: 2,
            type: 'elevated'
        },
        { 
            id: 'l3', 
            value: 'floating', 
            label: 'Floating', 
            shadow: 'shadow-l3', 
            y: '-translate-y-4', 
            desc: 'Modals, Toasts, Sticky Nav',
            index: 3,
            type: 'elevated'
        }
    ];

    const insetLevels = [
        { 
            id: 'inset-1', 
            value: 'inset-1', 
            label: 'Inset 1', 
            shadow: 'shadow-inset-1', 
            y: 'translate-y-0', 
            desc: 'Pressed Buttons, Active Inputs',
            index: 1,
            type: 'inset'
        },
        { 
            id: 'inset-2', 
            value: 'inset-2', 
            label: 'Inset 2', 
            shadow: 'shadow-inset-2', 
            y: 'translate-y-0', 
            desc: 'Deep Pressed, Selected States',
            index: 2,
            type: 'inset'
        },
        { 
            id: 'inset-3', 
            value: 'inset-3', 
            label: 'Inset 3', 
            shadow: 'shadow-inset-3', 
            y: 'translate-y-0', 
            desc: 'Fully Depressed, Recessed',
            index: 3,
            type: 'inset'
        }
    ];

    const allLevels = showInset ? insetLevels : levels;

    const currentLevel = allLevels.find(l => l.value === selectedLevel) || (showInset ? insetLevels[0] : levels[1]);

    return (
        <section>
            <StyleGuideHeader number="07" title="Depth System" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Left Column: LEVITATION LAB */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <SubsectionHeader 
                            title="LEVITATION LAB" 
                            icon="fa-layer-group"
                            iconColor="text-[var(--primary)]"
                            className="mb-0"
                        />
                        
                        {/* Toggle for Inset/Elevated Mode */}
                        <ToggleGroup
                            options={[
                                { value: 'elevated', label: 'ELEVATED' },
                                { value: 'inset', label: 'INSET' }
                            ]}
                            value={showInset ? 'inset' : 'elevated'}
                            onChange={(val) => {
                                const isInset = val === 'inset';
                                setShowInset(isInset);
                                if (isInset) {
                                    setSelectedLevel('inset-1');
                                } else {
                                    setSelectedLevel('grounded');
                                }
                            }}
                            variant="light"
                            size="sm"
                            width="hug"
                        />
                    </div>
                    
                    {/* Interactive Demo Container */}
                    <div className="bg-gray-50 rounded-[var(--radius-xl)] h-[500px] flex flex-col items-center justify-center relative overflow-hidden border border-gray-200">
                        {/* Base/Ground Layer */}
                        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-gray-100"></div>
                        
                        {/* The Floating/Inset Card */}
                        <div 
                            className={`
                                w-48 h-48 rounded-[2rem] 
                                flex flex-col items-center justify-center 
                                transition-all duration-700 ease-[var(--ease-spring)]
                                relative z-10 transform-gpu
                                ${currentLevel.shadow} 
                                ${currentLevel.type === 'inset' ? 'translate-y-0' : currentLevel.y}
                                border border-gray-100
                                ${currentLevel.type === 'inset' ? 'bg-gray-50' : 'bg-white'}
                            `}
                        >
                            {/* Icon - Cube for elevated, Box for inset */}
                            <div className="mb-3">
                                <Icon 
                                    name={currentLevel.type === 'inset' ? 'fa-box' : 'fa-cube'} 
                                    size="xl" 
                                    className={`${currentLevel.type === 'inset' ? 'text-gray-500' : 'text-[var(--primary)]'}`}
                                    aria-hidden="true" 
                                />
                            </div>
                            
                            {/* Level Text */}
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                                {currentLevel.type === 'inset' ? 'INSET' : 'LEVEL'} {currentLevel.index}
                            </span>
                        </div>
                        
                        {/* Level Selector Toggle Groups - Inline */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                            {/* Elevated Levels ToggleGroup */}
                            {!showInset && (
                                <ToggleGroup
                                    options={levels.map((level) => ({
                                        value: level.value,
                                        label: level.label.toUpperCase()
                                    }))}
                                    value={selectedLevel}
                                    onChange={(val) => setSelectedLevel(val as string)}
                                    variant="light"
                                    size="xs"
                                    width="fill"
                                    blobColor="bg-[var(--primary)]"
                                />
                            )}
                            
                            {/* Inset Levels ToggleGroup */}
                            {showInset && (
                                <ToggleGroup
                                    options={insetLevels.map((level) => ({
                                        value: level.value,
                                        label: level.label.toUpperCase()
                                    }))}
                                    value={selectedLevel}
                                    onChange={(val) => setSelectedLevel(val as string)}
                                    variant="dark"
                                    size="xs"
                                    width="fill"
                                    blobColor="bg-gray-700"
                                />
                            )}
                        </div>
                    </div>
                </div>
                
                {/* Right Column: ELEVATION RULES & SHADOW TOKENS */}
                <div className="space-y-8">
                    {/* ELEVATION RULES Section */}
                    <div>
                        <SubsectionHeader 
                            title="ELEVATION RULES" 
                            icon="fa-sort-amount-up"
                            iconColor="text-[var(--primary)]"
                        />
                        
                        <div className="space-y-6">
                            {/* Core Principle */}
                            <UsageRule 
                                title="SHADOW IS DISTANCE" 
                                rule="As an element lifts (interactive state), its shadow becomes larger, softer, and more distant. The element physically translates upward (-Y) to reinforce the metaphor."
                                variant="primary"
                            />
                            
                            {/* Elevation Levels List */}
                            <div className="space-y-2">
                                {allLevels.map((level) => (
                                    <div 
                                        key={level.id}
                                        className={`
                                            flex items-center gap-3 p-3 rounded-xl
                                            transition-all duration-200
                                            border
                                            ${
                                                selectedLevel === level.value
                                                    ? 'bg-pink-50 border-pink-200 shadow-l1'
                                                    : 'bg-transparent border-transparent hover:bg-gray-50 hover:border-gray-100'
                                            }
                                        `}
                                    >
                                        {/* Level Badge */}
                                        <span 
                                            className={`
                                                w-10 h-10 rounded-xl 
                                                flex items-center justify-center 
                                                text-[10px] font-bold
                                                transition-all duration-200
                                                ${
                                                    selectedLevel === level.value
                                                        ? level.type === 'inset'
                                                            ? 'bg-gray-700 text-white shadow-inset-2'
                                                            : 'bg-[var(--primary)] text-white shadow-l2'
                                                        : 'bg-gray-100 text-gray-400'
                                                }
                                            `}
                                        >
                                            {level.id.toUpperCase().replace('INSET-', 'I')}
                                        </span>
                                        
                                        {/* Level Info */}
                                        <div className="flex-1">
                                            <div 
                                                className={`
                                                    text-xs font-bold mb-0.5
                                                    ${
                                                        selectedLevel === level.value
                                                            ? 'text-gray-900'
                                                            : 'text-gray-500'
                                                    }
                                                `}
                                            >
                                                {level.label}
                                            </div>
                                            <div className="text-[10px] text-gray-400">
                                                {level.desc}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            {/* Developer Note */}
                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                <h4 className="font-bold text-blue-900 text-[10px] uppercase tracking-wider mb-2">
                                    DEVELOPER NOTE
                                </h4>
                                <p className="text-[10px] text-blue-700 leading-relaxed">
                                    We use a custom Tailwind shadow scale that includes multiple drop shadows (ambient + key light) for realistic diffusion. Avoid default tailwind shadows.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    {/* SHADOW TOKENS Section */}
                    <div>
                        <SubsectionHeader 
                            title="SHADOW TOKENS" 
                            icon="fa-code"
                            iconColor="text-gray-400"
                        />
                        
                        <div className="bg-[var(--overlay)] p-4 rounded-xl border border-gray-200 space-y-3">
                            {/* Elevated Shadows */}
                            <div className="pb-2 border-b border-gray-200">
                                <h5 className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-2">Elevated</h5>
                                {[
                                    { 
                                        name: '--shadow-1', 
                                        value: 'var(--shadow-1)', 
                                        desc: 'Level 1: Grounded' 
                                    },
                                    { 
                                        name: '--shadow-2', 
                                        value: 'var(--shadow-2)', 
                                        desc: 'Level 2: Interactive' 
                                    },
                                    { 
                                        name: '--shadow-3', 
                                        value: 'var(--shadow-3)', 
                                        desc: 'Level 3: Elevated' 
                                    },
                                    { 
                                        name: '--shadow-glass', 
                                        value: 'var(--shadow-glass)', 
                                        desc: 'Floating controls' 
                                    },
                                ].map((token, i) => (
                                    <div 
                                        key={i} 
                                        className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                                    >
                                        <code className="font-mono text-[10px] text-gray-700 bg-white px-3 py-1.5 rounded-lg border border-gray-200">
                                            {token.name}
                                        </code>
                                        <span className="text-[10px] text-gray-500 ml-4">
                                            {token.desc}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            
                            {/* Inset Shadows */}
                            <div>
                                <h5 className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-2">Inset</h5>
                                {[
                                    { 
                                        name: '--shadow-inset-1', 
                                        value: 'var(--shadow-inset-1)', 
                                        desc: 'Inset 1: Pressed' 
                                    },
                                    { 
                                        name: '--shadow-inset-2', 
                                        value: 'var(--shadow-inset-2)', 
                                        desc: 'Inset 2: Deep Pressed' 
                                    },
                                    { 
                                        name: '--shadow-inset-3', 
                                        value: 'var(--shadow-inset-3)', 
                                        desc: 'Inset 3: Recessed' 
                                    },
                                ].map((token, i) => (
                                    <div 
                                        key={i} 
                                        className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                                    >
                                        <code className="font-mono text-[10px] text-gray-700 bg-white px-3 py-1.5 rounded-lg border border-gray-200">
                                            {token.name}
                                        </code>
                                        <span className="text-[10px] text-gray-500 ml-4">
                                            {token.desc}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
