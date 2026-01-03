---
name: Rename to ToggleGroup, Add Variants, and Create Documentation
overview: Rename BlobSegmentedControl to ToggleGroup, add new variants (outline, minimal, branded), fix alignment bug, replace all custom implementations, and create a comprehensive styleguide section with interactive examples.
todos: []
---

# Rename to Toggl

eGroup, Add Variants, and Create Documentation

## Overview

1. Rename `BlobSegmentedControl` to `ToggleGroup` across the codebase
2. Add new variants: `outline`, `minimal`, `branded` (keeping existing: `light`, `dark`, `glass`)
3. Fix alignment bug (use calculated top/height)
4. Replace all custom segmented control implementations
5. Create new styleguide section `SectionToggleGroup` with interactive examples and documentation

## Implementation Steps

### Step 1: Rename Component and Fix Alignment Bug

**File**: `components/BlobSegmentedControl.tsx` → `components/ToggleGroup.tsx`

- Rename component from `BlobSegmentedControl` to `ToggleGroup`
- Rename interface from `BlobSegmentedControlProps` to `ToggleGroupProps`
- Fix alignment bug: Remove fixed `top-1 bottom-1` classes, use calculated `top` and `height` from `blobStyle`
- Update all 4 blob indicator layers to use calculated values:
  ```typescript
            style={{
              top: `${blobStyle.top}px`,
              left: `${blobStyle.left}px`,
              width: `${blobStyle.width}px`,
              height: `${blobStyle.height}px`,
            }}
  ```




### Step 2: Add New Variants

**File**: `components/ToggleGroup.tsx`

- Extend `variant` type: `'light' | 'dark' | 'glass' | 'outline' | 'minimal' | 'branded'`
- Add variant styles:
- **outline**: Bordered container, transparent background, colored blob on selection
- **minimal**: Subtle styling, minimal visual weight, soft blob
- **branded**: Primary color emphasis, high contrast, vibrant blob
- Update `styles` object with new variant configurations
- Ensure all variants work with `blobColor` override prop

### Step 3: Update All Import Statements

**Files to update** (replace `BlobSegmentedControl` with `ToggleGroup`):

- `components/AtomicAnatomyBlock.tsx`
- `components/FloatingControls.tsx`
- `components/StyleGuide.tsx`
- `components/styleguide/SectionTypography.tsx`
- `components/styleguide/SectionCards.tsx`
- `components/styleguide/SectionModals.tsx`
- All files in Step 4-9 below

### Step 4: Replace SectionDepth Custom Implementation

**File**: `components/styleguide/SectionDepth.tsx`

- Replace custom button group with `ToggleGroup`
- Convert `levels` array to options format
- Use appropriate variant (likely `dark` or `branded`)
- Map numeric `level` state to string option values

### Step 5: Replace SectionData Custom Implementation

**File**: `components/styleguide/SectionData.tsx`

- Replace custom button group with `ToggleGroup`
- Use `variant="light"` with `size="sm"`

### Step 6: Replace SectionBentoGrid Custom Implementation

**File**: `components/styleguide/SectionBentoGrid.tsx`

- Replace custom button group with `ToggleGroup`
- Use `variant="light"` with `size="sm"`

### Step 7: Replace SectionBadges Custom Implementation

**File**: `components/styleguide/SectionBadges.tsx`

- Replace custom button group with `ToggleGroup`
- Use `variant="glass"` to match glassmorphic styling

### Step 8: Replace SectionSpacing Custom Implementation

**File**: `components/styleguide/SectionSpacing.tsx`

- Replace custom button group with `ToggleGroup`
- Use `variant="light"` or `variant="minimal"`

### Step 9: Replace ShapeLogic Custom Implementation

**File**: `components/styleguide/ShapeLogic.tsx`

- Replace custom button group with `ToggleGroup`
- Use `variant="light"` with `size="sm"`

### Step 10: Create New Styleguide Section

**File**: `components/styleguide/SectionToggleGroup.tsx` (new file)Create comprehensive documentation section with:**Structure**:

- Header with number and title "Toggle Groups"
- Left column: Interactive Lab
- Live examples of all variants (light, dark, glass, outline, minimal, branded)
- Size variations (sm, md)
- Different option counts (2, 3, 4, 5 options)
- Custom blob colors demo
- Disabled states
- Icon-based labels example
- Right column: Documentation
- Usage rules and guidelines
- Variant descriptions and use cases
- Props API documentation
- Code examples
- Accessibility notes

**Interactive Examples**:

- Variant switcher (use ToggleGroup to select variant)
- Option count selector
- Size selector
- Blob color picker
- Real-time prop configuration

**Documentation Content**:

- When to use each variant
- Best practices
- Accessibility considerations
- Animation details
- Integration examples

### Step 11: Register New Section in StyleGuide

**File**: `components/StyleGuide.tsx`

- Import `SectionToggleGroup`
- Add section to styleguide render
- Determine appropriate section number (check existing numbering)

### Step 12: Update Navigation

**File**: `components/styleguide/StyleGuideNav.tsx`

- Add navigation entry for new ToggleGroup section
- Ensure proper section ID and number

### Step 13: Test and Verify

- Test all ToggleGroup instances across codebase
- Verify alignment is correct in all cases
- Test all variants render correctly
- Verify animations work smoothly
- Test responsive behavior
- Verify accessibility (keyboard navigation, ARIA)
- Test new styleguide section renders correctly

## Variant Specifications

### Existing Variants (Keep)

- **light**: White background, gray border, pink blob (default)
- **dark**: Dark background with backdrop blur, gray blob
- **glass**: Glassmorphic effect, white/blob background

### New Variants (Add)

- **outline**: 
- Container: Transparent/white background, colored border
- Blob: Colored background matching border
- Text: Active = colored, Inactive = gray
- Use case: Subtle selection, secondary actions
- **minimal**:
- Container: Very subtle background, minimal border
- Blob: Soft, low-contrast background
- Text: Muted colors, subtle contrast
- Use case: Low-emphasis selections, tertiary controls
- **branded**:
- Container: Primary color background or accent
- Blob: High contrast, vibrant color
- Text: High contrast, bold
- Use case: Primary selections, brand emphasis

## Files to Create/Modify

**New Files**:

1. `components/ToggleGroup.tsx` (renamed from BlobSegmentedControl.tsx)
2. `components/styleguide/SectionToggleGroup.tsx` (new)

**Modified Files**:

1. `components/AtomicAnatomyBlock.tsx`
2. `components/FloatingControls.tsx`
3. `components/StyleGuide.tsx`
4. `components/styleguide/SectionTypography.tsx`
5. `components/styleguide/SectionCards.tsx`
6. `components/styleguide/SectionModals.tsx`
7. `components/styleguide/SectionDepth.tsx`
8. `components/styleguide/SectionData.tsx`
9. `components/styleguide/SectionBentoGrid.tsx`
10. `components/styleguide/SectionBadges.tsx`
11. `components/styleguide/SectionSpacing.tsx`
12. `components/styleguide/ShapeLogic.tsx`
13. `components/styleguide/StyleGuideNav.tsx`

**Delete**:

1. `components/BlobSegmentedControl.tsx` (after rename)

## Technical Notes

- Maintain backward compatibility during rename by exporting both names temporarily (if needed)