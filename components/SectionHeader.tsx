import React from 'react';
import { HeadingL, Lead } from './ui/Typography';

interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
  number?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, description, className = '', number }) => (
  <div data-component="section-header" className={`mb-8 ${className}`}>
    {number && (
        <span className="block text-[10px] font-bold text-[var(--primary)] uppercase tracking-[0.2em] mb-2">
             <span className="opacity-50 mr-1">{number}.</span>
        </span>
    )}
    <HeadingL className="mb-4">{title}</HeadingL>
    {description && <Lead className="mb-6 max-w-3xl">{description}</Lead>}
    <div className="h-px bg-gray-100 w-full"></div>
  </div>
);