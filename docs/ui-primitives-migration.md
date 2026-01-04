# UI Primitives Migration Guide

This guide helps you migrate from the old component structure to the new UI Primitives architecture.

## Overview

The UI Primitives layer (`components/ui/`) provides atomic, reusable building blocks that sit between the Design Language (tokens) and Component System. This architecture:

- **Eliminates duplication** - Single source of truth for common patterns
- **Ensures consistency** - Shared design tokens and styling
- **Improves maintainability** - Changes propagate through primitives
- **Enables composition** - Components build on primitives

## Architecture Layers

```
Design Language (Tokens)
    ↓
UI Primitives (components/ui/)
    ↓
Component System (components/)
    ↓
Blocks & Pages
```

## Migration Status

### ✅ Completed Refactorings

All major components have been refactored to use primitives:

- **Button-based**: IconButton, ResetButton, QuantityStepper, DropdownItem, Accordion, Alert, Pagination
- **Toggle-based**: ToggleButton, ToggleGroup, BlobTabs
- **Form primitives**: CheckboxGroup, RadioGroup, BlobCheckbox, BlobNumber
- **Badge**: Badge, LabelBadge
- **Typography**: All typography components moved to `ui/`

### ⚠️ Backwards Compatibility

The following components maintain backwards-compatible re-exports with deprecation warnings:

- `components/Typography.tsx` → `components/ui/Typography.tsx`
- `components/Badge.tsx` → `components/ui/Badge.tsx`
- `components/LabelBadge.tsx` → Uses `Badge` primitive with `shape="pill"`

## Import Paths

### New Recommended Imports

```tsx
// Import from ui/ directory
import { Button, Icon, Badge } from './ui';
import { Display, HeadingL, Body } from './ui/Typography';

// Or import specific primitives
import { Button } from './ui/Button';
import { Checkbox } from './ui/Checkbox';
import { Input } from './ui/Input';
```

### Deprecated Imports (Still Work, But Show Warnings)

```tsx
// These still work but show deprecation warnings in development
import { Display, HeadingL } from './Typography'; // ⚠️ Deprecated
import { Badge } from './Badge'; // ⚠️ Deprecated
```

## Component Migration Examples

### Button Components

**Before:**
```tsx
import { IconButton } from './IconButton';
import { ResetButton } from './ResetButton';

<IconButton icon="fa-heart" size="sm" variant="ghost" />
<ResetButton>Reset</ResetButton>
```

**After:**
```tsx
import { Button } from './ui/Button';

<Button icon="fa-heart" size="sm" variant="ghost" aria-label="Like" />
<Button variant="ghost" className="text-[10px] uppercase">Reset</Button>
```

### Badge Components

**Before:**
```tsx
import { Badge } from './Badge';
import { LabelBadge } from './LabelBadge';

<Badge variant="primary">New</Badge>
<LabelBadge variant="success">Active</LabelBadge>
```

**After:**
```tsx
import { Badge } from './ui/Badge';

<Badge variant="brand">New</Badge>
<Badge variant="success" shape="pill">Active</Badge>
```

### Typography Components

**Before:**
```tsx
import { Display, HeadingL, Body } from './Typography';
```

**After:**
```tsx
import { Display, HeadingL, Body } from './ui/Typography';
// Or
import { Display, HeadingL, Body } from './ui';
```

### Form Components

**Before:**
```tsx
// CheckboxGroup and RadioGroup already used embedded rendering
```

**After:**
```tsx
import { Checkbox } from './ui/Checkbox';
import { Radio } from './ui/Radio';
import { CheckboxGroup } from './ui/CheckboxGroup';
import { RadioGroup } from './ui/RadioGroup';

// CheckboxGroup and RadioGroup now use Checkbox/Radio primitives internally
```

## Primitive Components

### Button

Unified button component supporting:
- Text-only buttons
- Icon-only buttons
- Icon + text buttons
- Loading states
- Multiple variants (default, primary, success, info, warning, error, ghost, neutral, brand)
- Multiple sizes (xs, sm, md, lg, xl)

```tsx
<Button variant="primary" size="md">Click Me</Button>
<Button icon="fa-heart" aria-label="Like" />
<Button icon="fa-save" iconPosition="left">Save</Button>
<Button loading loadingText="Saving...">Save</Button>
```

### Badge

Unified badge component replacing both `Badge` and `LabelBadge`:
- Multiple variants (default, primary, success, info, warning, error, neutral, brand, etc.)
- Multiple sizes (sm, md, lg, xl, dot)
- Shape options (rounded, pill, square)
- Optional icons

```tsx
<Badge variant="brand">New</Badge>
<Badge variant="success" shape="pill">Active</Badge>
<Badge variant="notification" size="dot" />
```

### Icon

Consistent FontAwesome icon wrapper:
- Standardized sizing
- Accessibility support

```tsx
<Icon name="fa-heart" size="md" aria-label="Like" />
```

### Input

Base input component:
- Support for icons (left and right)
- Validation states (success, error)
- Labels and help text
- Multiple sizes

```tsx
<Input label="Email" type="email" icon="fa-envelope" />
<Input variant="error" error="Invalid email" />
```

### Checkbox & Radio

Base form input primitives:
- Consistent styling
- Labels and descriptions
- Error states
- Multiple sizes

```tsx
<Checkbox label="Accept terms" checked={checked} onChange={handleChange} />
<Radio label="Option A" checked={selected === 'a'} onChange={handleChange} name="group" />
```

### Toggle

Base toggle button component:
- Active/inactive states
- Customizable variants
- Multiple sizes

```tsx
<Toggle isActive={isOn} activeVariant="primary" onClick={handleToggle}>
  {isOn ? 'On' : 'Off'}
</Toggle>
```

## Specialized Components

Some components are too specialized to fully refactor but still benefit from primitives:

### Blob Components

- **BlobInput** - Too complex (scroll tracking, validation, sidebar morphing) - kept as-is
- **BlobCheckbox** - Uses `Checkbox` primitive with blob animations
- **BlobNumber** - Uses `Input` primitive with blob animations
- **BlobTabs** - Uses `Toggle` primitive for individual tabs
- **ToggleGroup** - Uses `Toggle` primitive with blob animations

These components preserve their unique blob animation systems while using primitives for base functionality.

## Breaking Changes

### Minimal Breaking Changes

Most changes are backwards-compatible. The main breaking changes are:

1. **Typography imports** - Should migrate from `./Typography` to `./ui/Typography` (old path still works with warnings)
2. **Badge variants** - Some variant names changed (e.g., `primary` → `brand` for brand color)
3. **LabelBadge** - Now uses `Badge` with `shape="pill"` prop

### Migration Checklist

- [ ] Update Typography imports to `./ui/Typography`
- [ ] Update Badge imports to `./ui/Badge`
- [ ] Replace `LabelBadge` with `Badge` + `shape="pill"`
- [ ] Review Button usage - consider using `Button` primitive directly
- [ ] Check for any custom icon rendering - use `Icon` primitive

## Best Practices

### 1. Use Primitives Directly

When possible, use primitives directly rather than wrapper components:

```tsx
// ✅ Good - Direct primitive usage
import { Button } from './ui/Button';
<Button variant="primary">Click</Button>

// ⚠️ Acceptable - Wrapper component (if it adds value)
import { IconButton } from './IconButton';
<IconButton icon="fa-heart" />
```

### 2. Compose with Primitives

Build new components using primitives:

```tsx
import { Button, Icon, Badge } from './ui';

export const MyComponent = () => (
  <div>
    <Button icon="fa-plus">Add</Button>
    <Badge variant="success">Active</Badge>
  </div>
);
```

### 3. Preserve Specialized Behavior

For components with unique animations or behavior (like blob components), use primitives for base functionality but preserve the specialized parts:

```tsx
// BlobCheckbox uses Checkbox primitive but adds blob animations
import { Checkbox } from './ui/Checkbox';
// ... blob animation logic ...
<Checkbox checked={checked} onChange={onChange} />
```

## Type Safety

All primitives export TypeScript types:

```tsx
import { Button, type ButtonProps } from './ui/Button';
import { Badge, type BadgeProps } from './ui/Badge';
import { type PrimitiveSize, type PrimitiveVariant } from './ui/types';
```

## Support

For questions or issues with migration:

1. Check this guide first
2. Review primitive component source code in `components/ui/`
3. Check deprecation warnings in browser console (development mode)

## Future Plans

- [ ] Remove deprecated re-exports (after migration period)
- [ ] Add more primitives as needed
- [ ] Expand primitive documentation
- [ ] Create Storybook stories for all primitives

