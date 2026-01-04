# UI Primitives Breaking Changes

This document lists all breaking changes introduced by the UI Primitives architecture migration.

## Overview

Most changes are **backwards-compatible** with deprecation warnings. However, some breaking changes require code updates.

## Severity Levels

- 🔴 **Critical** - Will break functionality
- 🟡 **Warning** - Works but shows deprecation warnings
- 🟢 **Minor** - Cosmetic or optional changes

---

## Critical Breaking Changes

### None

All critical functionality is preserved through backwards-compatible re-exports.

---

## Deprecation Warnings (Will Break in Future)

### Typography Imports

**Status:** 🟡 Warning (backwards-compatible)

**Old:**
```tsx
import { Display, HeadingL, Body } from './Typography';
```

**New:**
```tsx
import { Display, HeadingL, Body } from './ui/Typography';
// Or
import { Display, HeadingL, Body } from './ui';
```

**Impact:** Works but shows deprecation warning in development console.

**Migration:** Update imports to use `./ui/Typography` or `./ui`.

---

### Badge Component Import

**Status:** 🟡 Warning (backwards-compatible)

**Old:**
```tsx
import { Badge } from './Badge';
```

**New:**
```tsx
import { Badge } from './ui/Badge';
// Or
import { Badge } from './ui';
```

**Impact:** Works but shows deprecation warning. Component now uses unified Badge primitive.

**Migration:** Update imports to use `./ui/Badge` or `./ui`.

---

### LabelBadge Component

**Status:** 🟡 Warning (backwards-compatible)

**Old:**
```tsx
import { LabelBadge } from './LabelBadge';

<LabelBadge variant="success">Active</LabelBadge>
```

**New:**
```tsx
import { Badge } from './ui/Badge';

<Badge variant="success" shape="pill">Active</Badge>
```

**Impact:** Works but shows deprecation warning. Component now uses Badge primitive with `shape="pill"`.

**Migration:** 
1. Replace `LabelBadge` imports with `Badge` from `./ui/Badge`
2. Add `shape="pill"` prop to maintain pill shape
3. Variant names remain the same

---

## Minor Breaking Changes

### Badge Variant Names

**Status:** 🟢 Minor (some variants renamed)

**Changed Variants:**

| Old                          | New             | Notes                  |
| ---------------------------- | --------------- | ---------------------- |
| `primary` (in some contexts) | `brand`         | For brand color badges |
| N/A                          | `accent-violet` | New variant            |
| N/A                          | `accent-yellow` | New variant            |
| N/A                          | `glass-orange`  | New variant            |
| N/A                          | `glass-violet`  | New variant            |

**Impact:** Most variants remain the same. `primary` may need to change to `brand` for brand-colored badges.

**Migration:** Update variant prop if using brand-colored badges:

```tsx
// If badge should be brand color
<Badge variant="brand">New</Badge>  // Instead of variant="primary"
```

---

### Button Variant Names

**Status:** 🟢 Minor (new variants added)

**New Variants Available:**

- `brand` - Alias for `primary` (for consistency)
- `success` - Dark gray (used for success states in some contexts)

**Impact:** No breaking changes - existing variants still work. New variants available for use.

---

### IconButton API Changes

**Status:** 🟢 Minor (API preserved, implementation changed)

**Old Implementation:**
- Custom button implementation

**New Implementation:**
- Uses `Button` primitive internally

**Impact:** API remains the same, but now requires `aria-label` for icon-only buttons (accessibility best practice).

**Migration:** Add `aria-label` for icon-only buttons:

```tsx
// ✅ Good - Accessible
<IconButton icon="fa-heart" ariaLabel="Like" />

// ⚠️ Works but less accessible
<IconButton icon="fa-heart" />
```

---

## Component-Specific Changes

### CheckboxGroup

**Status:** 🟢 Minor (internal changes only)

**Changes:**
- Now uses `Checkbox` primitive internally
- API remains the same

**Impact:** No breaking changes - same API, better implementation.

---

### RadioGroup

**Status:** 🟢 Minor (internal changes only)

**Changes:**
- Now uses `Radio` primitive internally
- API remains the same

**Impact:** No breaking changes - same API, better implementation.

---

### Accordion

**Status:** 🟢 Minor (internal changes only)

**Changes:**
- Now uses `Button` and `Icon` primitives
- API remains the same

**Impact:** No breaking changes - same API, better implementation.

---

### Alert

**Status:** 🟢 Minor (internal changes only)

**Changes:**
- Now uses `Button` and `Icon` primitives
- API remains the same

**Impact:** No breaking changes - same API, better implementation.

---

### Pagination

**Status:** 🟢 Minor (internal changes only)

**Changes:**
- Now uses `Button` primitive for navigation buttons
- Page number buttons use `Button` primitive
- API remains the same

**Impact:** No breaking changes - same API, better implementation.

---

### Select

**Status:** 🟢 Minor (internal changes only)

**Changes:**
- Now uses `Icon` primitive for chevron and check icons
- API remains the same

**Impact:** No breaking changes - same API, better implementation.

---

### QuantityStepper

**Status:** 🟢 Minor (internal changes only)

**Changes:**
- Now uses `Button` primitive for increment/decrement buttons
- API remains the same

**Impact:** No breaking changes - same API, better implementation.

---

### Dropdown

**Status:** 🟢 Minor (internal changes only)

**Changes:**
- `DropdownItem` now uses `Button` primitive
- API remains the same

**Impact:** No breaking changes - same API, better implementation.

---

## Type Changes

### New Types Available

**Status:** 🟢 Minor (additions only)

New types exported from `./ui/types`:

```tsx
import { 
  PrimitiveSize,      // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  PrimitiveVariant,  // Extended variant types
  ValidationState,    // 'idle' | 'validating' | 'success' | 'error'
  ShapeVariant,       // 'rounded' | 'pill' | 'square'
  IconPosition,       // 'left' | 'right'
} from './ui/types';
```

**Impact:** No breaking changes - new types available for use.

---

## Migration Checklist

Use this checklist to migrate your codebase:

### Immediate (Required for Future Compatibility)

- [ ] Update Typography imports from `./Typography` to `./ui/Typography`
- [ ] Update Badge imports from `./Badge` to `./ui/Badge`
- [ ] Replace `LabelBadge` with `Badge` + `shape="pill"`

### Recommended (Best Practices)

- [ ] Add `aria-label` to icon-only buttons
- [ ] Review Badge variants - use `brand` instead of `primary` for brand-colored badges
- [ ] Consider using primitives directly instead of wrapper components

### Optional (Enhancements)

- [ ] Use new Badge variants (`accent-violet`, `glass-orange`, etc.)
- [ ] Leverage new shared types from `./ui/types`
- [ ] Use utility functions from `./ui/utils`

---

## Backwards Compatibility Timeline

### Phase 1: Current (Deprecation Warnings)

- Old import paths work but show warnings
- Components function identically
- **Duration:** Indefinite (until Phase 2)

### Phase 2: Future (Breaking)

- Old import paths will be removed
- Deprecated components will be removed
- **Timeline:** TBD (will be announced)

---

## Testing Your Migration

### 1. Check Console Warnings

Run your app in development mode and check for deprecation warnings:

```
[Typography] Importing from "./Typography" is deprecated...
[Badge] Badge from `components/Badge.tsx` is deprecated...
```

### 2. Visual Regression

Ensure components look identical after migration:

```bash
# Run visual regression tests
pnpm test:visual
```

### 3. Type Checking

Ensure TypeScript is happy:

```bash
# Check types (if available)
pnpm type-check
```

---

## Getting Help

If you encounter issues during migration:

1. **Check Documentation:**
   - [Migration Guide](./ui-primitives-migration.md)
   - [API Documentation](./ui-primitives-api.md)
   - [Composition Guide](./ui-primitives-composition.md)

2. **Review Source Code:**
   - Check primitive implementations in `components/ui/`
   - Review refactored components for examples

3. **Check Deprecation Warnings:**
   - Browser console (development mode)
   - Look for specific migration instructions

---

## Summary

| Change Type          | Count | Severity | Action Required       |
| -------------------- | ----- | -------- | --------------------- |
| Critical Breaking    | 0     | 🔴        | None                  |
| Deprecation Warnings | 3     | 🟡        | Update imports        |
| Minor Changes        | 10+   | 🟢        | Optional improvements |

**Overall Impact:** Low - Most changes are backwards-compatible with deprecation warnings. Migration can be done gradually.

---

## Quick Reference

### Import Path Changes

| Old            | New                                |
| -------------- | ---------------------------------- |
| `./Typography` | `./ui/Typography` or `./ui`        |
| `./Badge`      | `./ui/Badge` or `./ui`             |
| `./LabelBadge` | `./ui/Badge` (with `shape="pill"`) |

### Component Replacements

| Old                                       | New                                |
| ----------------------------------------- | ---------------------------------- |
| `<LabelBadge variant="x">`                | `<Badge variant="x" shape="pill">` |
| `<Badge variant="primary">` (brand color) | `<Badge variant="brand">`          |

### API Additions

- All primitives now available from `./ui`
- New shared types in `./ui/types`
- New utility functions in `./ui/utils`

