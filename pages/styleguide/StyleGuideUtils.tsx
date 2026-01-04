import React from 'react';
import { Icon } from '../../components/ui/Icon';

export const TypeRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-baseline">
    <span className="text-gray-300 font-mono text-xs">{label}</span>
    <div className="md:col-span-2">{children}</div>
  </div>
);

export const SubsectionHeader: React.FC<{ title: string; icon?: string; iconColor?: string; className?: string }> = ({ 
    title, 
    icon, 
    iconColor = 'text-[var(--primary)]', 
    className = '' 
}) => (
  <h3 className={`font-black text-gray-900 text-xs uppercase tracking-widest border-b border-gray-100 pb-2 mb-6 flex items-center gap-2 ${className}`}>
    {icon && <Icon name={icon} size="sm" className={iconColor} aria-hidden="true" />}
    {title}
  </h3>
);

export const UsageRule: React.FC<{ 
    title: string; 
    rule: React.ReactNode; 
    code?: string; 
    variant?: 'default' | 'primary' | 'pink' | 'blue' | 'emerald' 
}> = ({ title, rule, code, variant = 'default' }) => {
    
    const borderColors = {
        default: 'border-gray-100',
        primary: 'border-pink-200',
        pink: 'border-pink-200',
        blue: 'border-blue-200',
        emerald: 'border-emerald-200',
    };

    return (
        <div className={`border-l-2 ${borderColors[variant]} pl-4 py-2`}>
            <h4 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider mb-1">{title}</h4>
            <div className="text-xs text-gray-600 mb-2 leading-relaxed">{rule}</div>
            {code && <code className="text-[9px] bg-gray-50 px-2 py-1 rounded text-gray-400 font-mono block w-fit border border-gray-100">{code}</code>}
        </div>
    );
};