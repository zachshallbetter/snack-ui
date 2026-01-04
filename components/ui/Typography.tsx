import React from 'react';

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  htmlFor?: string;
}

// --- HEADINGS ---

export const Display: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h1', ...props }) => (
  <Component data-component="typography-display" className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight leading-none ${className}`} {...props}>
    {children}
  </Component>
);

export const HeadingL: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h2', ...props }) => (
  <Component data-component="typography-heading-l" className={`text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight ${className}`} {...props}>
    {children}
  </Component>
);

export const HeadingM: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h3', ...props }) => (
  <Component data-component="typography-heading-m" className={`text-xl sm:text-2xl font-black text-gray-900 leading-tight tracking-tight ${className}`} {...props}>
    {children}
  </Component>
);

export const HeadingS: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h4', ...props }) => (
  <Component data-component="typography-heading-s" className={`text-lg md:text-xl font-black text-gray-900 leading-snug tracking-tight ${className}`} {...props}>
    {children}
  </Component>
);

export const HeadingXS: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'h5', ...props }) => (
  <Component data-component="typography-heading-xs" className={`text-sm md:text-base font-black text-gray-900 tracking-wide leading-tight ${className}`} {...props}>
    {children}
  </Component>
);

// --- BODY & TEXT ---

export const Lead: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'p', ...props }) => (
  <Component data-component="typography-lead" className={`text-base sm:text-lg md:text-xl font-medium text-gray-500 leading-relaxed ${className}`} {...props}>
    {children}
  </Component>
);

export const Body: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'p', ...props }) => (
  <Component data-component="typography-body" className={`text-sm sm:text-base text-gray-600 leading-relaxed ${className}`} {...props}>
    {children}
  </Component>
);

export const BodyStrong: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'p', ...props }) => (
  <Component data-component="typography-body-strong" className={`text-base font-bold text-gray-900 leading-relaxed ${className}`} {...props}>
    {children}
  </Component>
);

export const Small: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'p', ...props }) => (
  <Component data-component="typography-small" className={`text-sm text-gray-500 leading-normal ${className}`} {...props}>
    {children}
  </Component>
);

export const Caption: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'span', ...props }) => (
  <Component data-component="typography-caption" className={`text-xs text-gray-500 font-medium leading-relaxed ${className}`} {...props}>
    {children}
  </Component>
);

export const Label: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'span', ...props }) => (
  <Component data-component="typography-label" className={`text-[10px] font-bold text-gray-400 uppercase tracking-[0.15em] ${className}`} {...props}>
    {children}
  </Component>
);

// --- UTILITIES & RICH CONTENT ---

export const Mono: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'code', ...props }) => (
  <Component data-component="typography-mono" className={`font-mono text-[11px] font-medium text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded border border-violet-100 ${className}`} {...props}>
    {children}
  </Component>
);

export const Link: React.FC<TypographyProps & { href?: string }> = ({ children, className = '', as: Component = 'a', ...props }) => (
  <Component data-component="typography-link" className={`font-bold text-gray-900 underline decoration-2 decoration-pink-300 underline-offset-2 hover:text-[var(--primary)] hover:decoration-[var(--primary)] transition-all cursor-pointer ${className}`} {...props}>
    {children}
  </Component>
);

export const Blockquote: React.FC<TypographyProps> = ({ children, className = '', as: Component = 'blockquote', ...props }) => (
  <Component data-component="typography-blockquote" className={`border-l-4 border-[var(--primary)] pl-6 py-2 my-6 italic text-gray-800 text-lg leading-relaxed bg-pink-50/30 rounded-r-xl ${className}`} {...props}>
    {children}
  </Component>
);

export const List: React.FC<TypographyProps & { ordered?: boolean }> = ({ children, className = '', ordered = false, as, ...props }) => {
  const Component = as || (ordered ? 'ol' : 'ul');
  return (
    <Component 
        data-component="typography-list"
        className={`
            space-y-1 my-4 
            ${ordered ? 'list-decimal' : 'list-disc'} 
            list-outside ml-5
            text-gray-600 leading-relaxed
            marker:text-[var(--primary)] marker:font-bold
            ${className}
        `} 
        {...props}
    >
        {children}
    </Component>
  );
};

