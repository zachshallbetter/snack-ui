import React from 'react';

interface StyleGuideHeaderProps {
  number: string;
  title: string;
}

export const StyleGuideHeader: React.FC<StyleGuideHeaderProps> = ({ number, title }) => (
  <div data-component="styleguide-header" className="mb-8">
    <h2 className="flex items-center gap-3 text-[10px] font-bold text-[var(--primary)] uppercase tracking-[0.2em] pb-3 border-b border-gray-100">
      <span className="opacity-50">{number}.</span>
      <span>{title}</span>
    </h2>
  </div>
);