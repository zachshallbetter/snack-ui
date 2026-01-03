# Theme System Documentation

This document describes the design token system used throughout the Sticker Snack design system.

## Overview

All design values (colors, spacing, shadows, etc.) are defined as CSS custom properties (design tokens) in `index.html`. These tokens ensure consistency and make theme changes easier.

## Color Tokens

### Brand Colors

```css
--primary: #FF4785;        /* Punch - Primary brand color */
```

### Accent Colors

```css
--cyan: #00E5FF;           /* Cyan accent */
--lime: #00FF94;           /* Lime accent */
--banana: #FFD600;         /* Yellow accent */
--ultra: #D500F9;          /* Purple accent */
--orange: #FF6D00;         /* Orange accent */
```

### Neutral Colors

```css
--blackberry: #111827;     /* Dark text & surfaces */
--surface: #FFFFFF;        /* White surfaces */
--canvas: #FAFAFA;         /* Page background */
--overlay: #F3F4F6;        /* Overlay backgrounds */
```

### Status Colors

```css
--status-error: #ef4444;           /* red-500 */
--status-error-light: #fee2e2;      /* red-100 */
--status-success: #10b981;          /* emerald-500 */
--status-success-light: #d1fae5;    /* emerald-100 */
--status-warning: #f59e0b;          /* amber-500 */
--status-warning-light: #fef3c7;    /* amber-100 */
--status-info: #3b82f6;             /* blue-500 */
--status-info-light: #dbeafe;       /* blue-100 */
```

## Usage Guidelines

### ✅ Use Tokens

```tsx
// ✅ Good - Using tokens
<div className="bg-[var(--primary)] text-white">
<div className="text-[var(--status-error)]">
<div className="border-[var(--primary)]">
<div style={{ backgroundColor: 'var(--primary)' }}>

// ✅ Good - Using status tokens
<div className="bg-[var(--status-success-light)] text-[var(--status-success)]">
```

### ❌ Avoid Hardcoded Colors

```tsx
// ❌ Bad - Hardcoded colors
<div className="bg-pink-500 text-white">
<div className="text-red-500">
<div style={{ backgroundColor: '#FF4785' }}>
```

### When Tailwind Classes Are Acceptable

Tailwind utility classes are acceptable for:
- **Neutral grays** (`bg-gray-50`, `text-gray-900`) - These are standard and consistent
- **Opacity modifiers** (`bg-white/50`, `text-gray-900/80`) - Token + opacity
- **Responsive/state variants** (`hover:bg-gray-100`) - Standard Tailwind patterns

However, prefer tokens for:
- **Brand colors** (primary, accents)
- **Status colors** (error, success, warning, info)
- **Semantic colors** that might change with theme

## Token Categories

### Border Radius

```css
--radius-xs: 0.5rem;      /* 8px - small elements */
--radius-sm: 1rem;        /* 16px - buttons, inputs */
--radius-md: 1.5rem;      /* 24px - cards */
--radius-lg: 2rem;        /* 32px - large cards */
--radius-xl: 2.5rem;      /* 40px - "sticker cut" signature */
--radius-2xl: 3rem;       /* 48px - modals, containers */
--radius-full: 9999px;    /* fully rounded */
```

### Shadows

```css
--shadow-1: 0 10px 40px -10px rgba(0,0,0,0.05);  /* Level 1: Grounded */
--shadow-2: 0 20px 50px -12px rgba(0,0,0,0.1);   /* Level 2: Interactive */
--shadow-3: 0 35px 60px -15px rgba(0,0,0,0.2);   /* Level 3: Elevated */
--shadow-glass: 0 20px 40px -12px rgba(0,0,0,0.1); /* Floating controls */
```

### Spacing

```css
--space-xs: 0.25rem;     /* 4px */
--space-sm: 0.5rem;      /* 8px */
--space-md: 1rem;        /* 16px */
--space-lg: 1.5rem;      /* 24px */
--space-xl: 2rem;        /* 32px */
--space-2xl: 3rem;       /* 48px */
--space-3xl: 4rem;       /* 64px */
```

### Timing & Easing

```css
--duration-fast: 150ms;
--duration-base: 200ms;
--duration-slow: 300ms;
--duration-slower: 500ms;
--duration-slowest: 700ms;

--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-bounce: cubic-bezier(0.175, 0.885, 0.32, 1.275);
```

### Z-Index

```css
--z-base: 0;
--z-raised: 10;
--z-dropdown: 50;
--z-sticky: 100;
--z-modal: 110;
--z-toast: 120;
--z-tooltip: 130;
```

## Component Color Mapping

### Buttons

- **Primary**: `bg-[var(--primary)]`
- **Secondary**: `bg-gray-900` or `bg-white border`
- **Ghost**: `bg-transparent`

### Alerts/Toasts

- **Success**: `bg-[var(--status-success-light)]` / `text-[var(--status-success)]`
- **Error**: `bg-[var(--status-error-light)]` / `text-[var(--status-error)]`
- **Warning**: `bg-[var(--status-warning-light)]` / `text-[var(--status-warning)]`
- **Info**: `bg-[var(--status-info-light)]` / `text-[var(--status-info)]`

### Cards/Surfaces

- **Default**: `bg-white` or `bg-[var(--surface)]`
- **Elevated**: `bg-white` with `shadow-[var(--shadow-2)]`
- **Background**: `bg-[var(--canvas)]` or `bg-[var(--overlay)]`

## Migration Strategy

When migrating hardcoded colors to tokens:

1. **Identify** hardcoded brand/status colors
2. **Replace** with token equivalents
3. **Test** visual consistency
4. **Document** any exceptions

### Common Replacements

```tsx
// Brand colors
'bg-pink-500' → 'bg-[var(--primary)]'
'text-pink-500' → 'text-[var(--primary)]'

// Status colors
'bg-red-500' → 'bg-[var(--status-error)]'
'bg-emerald-500' → 'bg-[var(--status-success)]'
'bg-amber-500' → 'bg-[var(--status-warning)]'
'bg-blue-500' → 'bg-[var(--status-info)]'

// Accent colors
'bg-cyan-500' → 'bg-[var(--cyan)]'
'bg-yellow-400' → 'bg-[var(--banana)]'
```

## Future Enhancements

### Dark Mode Support

The token system is designed to support dark mode. Future implementation:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --surface: #1f2937;
    --canvas: #111827;
    --blackberry: #f9fafb;
    /* ... */
  }
}
```

### Theme Variants

Multiple theme variants can be supported by switching token values:

```css
[data-theme="ocean"] {
  --primary: #00E5FF;
  --accent: #0066CC;
}
```

## Best Practices

1. **Always use tokens** for brand and status colors
2. **Prefer Tailwind utilities** for neutral grays and standard patterns
3. **Use inline styles** with tokens when Tailwind classes aren't available
4. **Document exceptions** when hardcoded values are necessary
5. **Test color contrast** for accessibility (WCAG AA minimum)

## References

- Design tokens defined in `index.html`
- Component examples in `components/ui/`
- Token usage patterns in `README.md`

