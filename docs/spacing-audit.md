# Spacing Token Migration Audit

This document tracks the audit and migration of hardcoded spacing values to design tokens.

## Audit Summary

**Date:** Current
**Scope:** All components in `components/ui/` directory
**Status:** In Progress

## Common Patterns Found

### High-Frequency Patterns

1. **Padding:**
   - `p-4` (16px) → Should use `var(--space-md)` or `padding: var(--space-md)`
   - `p-6` (24px) → Should use `var(--space-lg)` or `padding: var(--space-lg)`
   - `p-8` (32px) → Should use `var(--space-xl)` or `padding: var(--space-xl)`
   - `px-4`, `py-4` → Should use spacing tokens

2. **Gaps:**
   - `gap-4` (16px) → Should use `gap-[var(--space-md)]`
   - `gap-6` (24px) → Should use `gap-[var(--space-lg)]`
   - `gap-8` (32px) → Should use `gap-[var(--space-xl)]`

3. **Margins:**
   - `mb-4`, `mt-4` → Should use `margin-bottom: var(--space-md)`
   - `mb-6`, `mt-6` → Should use `margin-bottom: var(--space-lg)`

## Migration Strategy

### Approach 1: Inline Styles (Recommended for now)

Since Tailwind doesn't easily support CSS variables in arbitrary values, use inline styles:

```tsx
// Before
<div className="p-4 gap-4">

// After
<div 
  className="flex flex-col"
  style={{ 
    padding: 'var(--space-md)',
    gap: 'var(--space-md)'
  }}
>
```

### Approach 2: Tailwind Arbitrary Values

Use Tailwind's arbitrary value syntax:

```tsx
// Before
<div className="p-4">

// After
<div className="p-[var(--space-md)]">
```

### Approach 3: Component Props

For reusable components, add spacing props:

```tsx
<Surface padding="md" gap="md">
  Content
</Surface>
```

## Token Mapping

| Tailwind Class | Value | Token             | Usage                   |
| -------------- | ----- | ----------------- | ----------------------- |
| `p-1`          | 4px   | `var(--space-xs)` | Tight spacing           |
| `p-2`          | 8px   | `var(--space-sm)` | Small spacing           |
| `p-4`          | 16px  | `var(--space-md)` | Medium spacing (common) |
| `p-6`          | 24px  | `var(--space-lg)` | Large spacing           |
| `p-8`          | 32px  | `var(--space-xl)` | Extra large spacing     |
| `gap-2`        | 8px   | `var(--space-sm)` | Small gaps              |
| `gap-4`        | 16px  | `var(--space-md)` | Medium gaps (common)    |
| `gap-6`        | 24px  | `var(--space-lg)` | Large gaps              |

## Components Audit

### ✅ Already Using Tokens

- `Container` - Uses spacing tokens via props
- `Surface` - Uses padding prop with tokens
- `FormField` - Uses gap tokens
- `Stack` - Uses gap tokens
- `Grid` - Uses gap tokens

### ⚠️ Needs Migration

Components with hardcoded spacing that should be migrated:

1. **Select.tsx**
   - `p-2`, `p-4` → Use tokens
   - `gap-3` → Use tokens

2. **Alert.tsx**
   - `p-4`, `gap-4` → Use tokens

3. **Modal.tsx**
   - `p-4`, `p-6` → Use tokens
   - `gap-4` → Use tokens

4. **Accordion.tsx**
   - `p-4`, `gap-2` → Use tokens

5. **Pagination.tsx**
   - `gap-2`, `gap-1` → Use tokens

## Migration Priority

### High Priority (Frequently Used)
1. Core UI components (`Card`, `Surface`, `Modal`)
2. Form components (`Select`, `RadioGroup`, `CheckboxGroup`)
3. Layout components (`Stack`, `Grid`)

### Medium Priority
1. Navigation components (`Breadcrumb`, `Pagination`)
2. Feedback components (`Alert`, `Toast`)

### Low Priority
1. Styleguide components (demonstration purposes)
2. One-off components (less critical)

## Implementation Notes

### Challenges

1. **Tailwind Limitations:** Tailwind doesn't natively support CSS variables in arbitrary values for all properties
2. **Bundle Size:** Inline styles add to bundle size (minimal impact)
3. **Developer Experience:** Inline styles less convenient than Tailwind classes

### Solutions

1. **Use Component Props:** Create spacing props on components
2. **Utility Functions:** Use `utils/theme.ts` helpers
3. **Hybrid Approach:** Use Tailwind for layout, tokens for spacing values

## Example Migration

### Before
```tsx
<div className="p-4 gap-4 flex flex-col">
  <div className="mb-4">Item 1</div>
  <div className="mb-4">Item 2</div>
</div>
```

### After (Option 1: Inline Styles)
```tsx
<div 
  className="flex flex-col"
  style={{ 
    padding: 'var(--space-md)',
    gap: 'var(--space-md)'
  }}
>
  <div style={{ marginBottom: 'var(--space-md)' }}>Item 1</div>
  <div style={{ marginBottom: 'var(--space-md)' }}>Item 2</div>
</div>
```

### After (Option 2: Component Props)
```tsx
<Stack gap="md" padding="md">
  <div className="mb-[var(--space-md)]">Item 1</div>
  <div className="mb-[var(--space-md)]">Item 2</div>
</Stack>
```

## Next Steps

1. ✅ Document spacing patterns
2. ⏳ Audit all UI components
3. ⏳ Create migration plan for each component
4. ⏳ Migrate high-priority components
5. ⏳ Update documentation
6. ⏳ Add spacing prop support to more components

## References

- Design tokens: `index.html`
- Spacing tokens: `--space-xs` through `--space-3xl`
- Theme utilities: `utils/theme.ts`

