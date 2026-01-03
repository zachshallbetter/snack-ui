# Responsive Design Guide

This document outlines responsive design patterns and breakpoint usage in the Sticker Snack design system.

## Overview

The design system follows a **mobile-first** approach, meaning styles are designed for mobile devices first, then enhanced for larger screens.

## Breakpoint System

### Tailwind Default Breakpoints

```css
sm:  640px   /* Small devices (landscape phones) */
md:  768px   /* Medium devices (tablets) */
lg:  1024px  /* Large devices (desktops) */
xl:  1280px  /* Extra large devices */
2xl: 1536px  /* 2X Extra large devices */
```

### Usage Pattern

```tsx
// Mobile-first: Base styles apply to mobile, then override for larger screens
<div className="
  text-sm          /* Mobile: small text */
  md:text-base     /* Tablet+: base text */
  lg:text-lg       /* Desktop+: large text */
">
```

## Mobile-First Principles

### ✅ Good - Mobile First

```tsx
// Start with mobile, enhance for larger screens
<div className="
  flex flex-col        /* Mobile: vertical stack */
  md:flex-row          /* Tablet+: horizontal */
  gap-2                /* Mobile: small gap */
  md:gap-4             /* Tablet+: larger gap */
  p-4                  /* Mobile: base padding */
  md:p-6               /* Tablet+: more padding */
">
```

### ❌ Bad - Desktop First

```tsx
// Don't start with desktop and reduce for mobile
<div className="
  flex-row             /* Desktop default */
  flex-col md:flex-row /* Better: mobile first */
  gap-4                /* Desktop default */
  gap-2 md:gap-4       /* Better: mobile first */
">
```

## Common Responsive Patterns

### 1. Layout Changes

```tsx
// Stack to row
<Stack 
  direction="column" 
  className="md:flex-row"
  gap="md"
>
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>

// Grid columns
<Grid 
  cols={{ base: 1, md: 2, lg: 3 }}
  gap="md"
>
  {items.map(item => <Card key={item.id}>{item.content}</Card>)}
</Grid>
```

### 2. Typography Scaling

```tsx
// Responsive text sizes
<h1 className="
  text-2xl      /* Mobile */
  md:text-3xl  /* Tablet */
  lg:text-4xl  /* Desktop */
">
  Heading
</h1>
```

### 3. Spacing Adjustments

```tsx
// Responsive padding
<Container 
  padding={{ base: 'sm', md: 'md', lg: 'lg' }}
>
  Content
</Container>

// Responsive gaps
<Stack gap={{ base: 'sm', md: 'md', lg: 'lg' }}>
  Items
</Stack>
```

### 4. Visibility Control

```tsx
// Hide on mobile, show on desktop
<div className="hidden md:block">Desktop Only</div>

// Show on mobile, hide on desktop
<div className="block md:hidden">Mobile Only</div>
```

### 5. Component Variants

```tsx
// Responsive component behavior
<FloatingControls variant="responsive" />
// Mobile: bottom dock
// Desktop: top-right floating

<Modal size={{ base: 'full', md: 'md', lg: 'lg' }} />
```

## Component-Specific Patterns

### Cards

```tsx
// Responsive card layout
<Grid 
  cols={{ base: 1, sm: 2, lg: 3, xl: 4 }}
  gap={{ base: 'sm', md: 'md', lg: 'lg' }}
>
  {products.map(product => (
    <ProductCard key={product.id} product={product} />
  ))}
</Grid>
```

### Navigation

```tsx
// Responsive navigation
<nav className="
  fixed bottom-0 left-0 right-0  /* Mobile: bottom dock */
  md:fixed md:top-6 md:right-6   /* Desktop: top-right */
  md:bottom-auto md:left-auto
">
  Navigation
</nav>
```

### Forms

```tsx
// Responsive form layout
<Stack 
  direction={{ base: 'column', md: 'row' }}
  gap="md"
>
  <FormField className="flex-1">
    <BlobInput placeholder="Email" />
  </FormField>
  <RippleButton className="w-full md:w-auto">
    Submit
  </RippleButton>
</Stack>
```

### Modals

```tsx
// Responsive modal sizing
<Modal 
  size={{
    base: 'full',    /* Mobile: full screen */
    md: 'md',        /* Tablet: medium */
    lg: 'lg'         /* Desktop: large */
  }}
>
  Content
</Modal>
```

## Touch Targets

### Minimum Sizes

- **Mobile:** 44x44px minimum touch target
- **Desktop:** 32x32px minimum click target (but 44x44px recommended)

### Implementation

```tsx
// ✅ Good - Adequate touch target
<button className="
  w-11 h-11        /* 44px - good for mobile */
  md:w-10 md:h-10  /* 40px - acceptable for desktop */
  flex items-center justify-center
">
  <i className="fas fa-icon"></i>
</button>

// ❌ Bad - Too small
<button className="w-6 h-6">  /* 24px - too small */
  <i className="fas fa-icon"></i>
</button>
```

## Responsive Utilities

### useMediaQuery Hook

```tsx
import { useMediaQuery, useIsMobile, useIsDesktop } from '../hooks/useMediaQuery';

function MyComponent() {
  const isMobile = useIsMobile();
  const isDesktop = useIsDesktop();
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  
  return (
    <div>
      {isMobile && <MobileView />}
      {isDesktop && <DesktopView />}
    </div>
  );
}
```

### Container Component

```tsx
// Responsive container
<Container 
  maxWidth={{ base: 'full', md: 'lg', lg: 'xl' }}
  padding={{ base: 'sm', md: 'md', lg: 'lg' }}
>
  Content
</Container>
```

## Testing Checklist

### Device Testing

- [ ] Mobile (320px - 640px)
- [ ] Tablet (768px - 1024px)
- [ ] Desktop (1024px+)
- [ ] Large Desktop (1280px+)

### Orientation

- [ ] Portrait mode
- [ ] Landscape mode

### Browser Testing

- [ ] Chrome (mobile & desktop)
- [ ] Safari (mobile & desktop)
- [ ] Firefox
- [ ] Edge

## Common Issues & Fixes

### Issue: Content Overflowing on Mobile

```tsx
// ❌ Bad
<div className="w-96">Fixed width</div>

// ✅ Good
<div className="w-full max-w-md">Responsive width</div>
```

### Issue: Text Too Small on Mobile

```tsx
// ❌ Bad
<div className="text-xs">Tiny text</div>

// ✅ Good
<div className="text-sm md:text-xs">Readable on mobile</div>
```

### Issue: Layout Breaking on Tablet

```tsx
// ❌ Bad
<div className="grid grid-cols-3">Always 3 columns</div>

// ✅ Good
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  Responsive columns
</div>
```

## Best Practices

1. **Start Mobile First** - Design for smallest screen first
2. **Progressive Enhancement** - Add features for larger screens
3. **Test Real Devices** - Don't rely only on browser DevTools
4. **Consider Touch** - Ensure adequate touch targets
5. **Performance** - Optimize images and assets for mobile
6. **Content Priority** - Show most important content first on mobile

## Future Enhancements

1. **Container Queries** - Use container queries for component-level responsiveness
2. **Breakpoint Tokens** - Create CSS custom properties for breakpoints
3. **Responsive Typography** - Fluid typography using `clamp()`
4. **Viewport Units** - Better use of `vw`, `vh`, `vmin`, `vmax`

## References

- Tailwind Breakpoints: https://tailwindcss.com/docs/responsive-design
- Mobile-First Design: https://www.lukew.com/ff/entry.asp?933
- Responsive Images: https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images

