# Component Review: Tabs, Selects, and Selection Components

## Overview
This document provides a comprehensive review of all tab, select, and selection-related components in the codebase.

---

## 1. Tabs Component

### Component: `BlobTabs`
**Location:** `components/BlobTabs.tsx`

**Features:**
- Animated blob indicator using SVG gooey filter
- Horizontal and vertical orientations
- Full keyboard navigation (Arrow keys, Home, End)
- ARIA compliant (tablist, tab roles)
- Customizable blob color

**Usage Count:** 1 instance

**Instances:**
1. **FloatingControls.tsx** (line 212)
   - Used for filter mode selection (all/saved/collections)
   - Horizontal orientation
   - Integrated into floating navigation dock

**Status:** ✅ Properly implemented, well-documented

---

## 2. Segmented Controls

### Component: `BlobSegmentedControl`
**Location:** `components/BlobSegmentedControl.tsx`

**Features:**
- Animated blob indicator with vertical morphing
- Optional sidebar indicator (InputSideBar)
- Variants: light, dark, glass
- Sizes: sm, md
- Customizable blob color

**Usage Count:** 8 instances

**Instances:**
1. **AtomicAnatomyBlock.tsx** (line 136)
   - Controls layer visibility (all/padding/radius/type)
   - Variant: dark
   - Custom blob color: bg-gray-700

2. **FloatingControls.tsx** (line 256)
   - Card shape selection
   - hideSideBar: true
   - Used in floating controls panel

3. **StyleGuide.tsx** (line 381)
   - Cut type selection (Die-Cut/Kiss-Cut)
   - Has label: "Cut Type"

4. **SectionTypography.tsx** (line 230)
   - Text style selection (Fill/Outline/Glow)
   - Used in typography demo

5. **SectionCards.tsx** (line 55)
   - Product card state selection (Standard/Saved/Added/Shipped)
   - Used in card lab

6. **SectionModals.tsx** (line 163)
   - Modal type selection (Alert/Form/Sheet)
   - Variant: glass
   - hideSideBar: true
   - Used in modal lab controls

7. **SectionModals.tsx** (line 260)
   - View mode selection (Original/Sticker/Contour)
   - Used in product modal demo
   - Custom blob color: bg-pink-500

8. **SectionModals.tsx** (line 304)
   - Cut type selection (Die-Cut/Kiss-Cut/Sheet)
   - Used in product modal demo

**Status:** ✅ Properly implemented, widely used

---

## 3. Select Components

### Component: `Select` (UI Component)
**Location:** `components/ui/Select.tsx`

**Features:**
- Dropdown select with search capability
- Multi-select support
- Grouped options
- Error and disabled states
- Custom sizing (sm, md, lg)
- Uses Surface component for consistent styling
- Full accessibility support

**Usage Count:** 10 instances

**Instances:**

#### SettingsPanel.tsx (4 instances)
1. **Material Finish** (line 42)
   - Options: Holographic, Glossy, Matte Vinyl
   - Size: sm
   - Placeholder: "Select material..."
   - ✅ Properly configured

2. **Cut Mode** (line 80)
   - Options: Die-Cut, Kiss-Cut
   - Size: sm
   - Placeholder: "Select cut..."
   - ✅ Properly configured

3. **Proofing** (line 100)
   - Options: Digital, Physical
   - Size: sm
   - Placeholder: "Select proofing..."
   - ✅ Properly configured

4. **Curated Theme** (line 144)
   - Options: Cyberpunk, Vaporwave, Cottagecore
   - Size: sm
   - Placeholder: "Select theme..."
   - ✅ Properly configured

#### SectionInputs.tsx (6 instances - Documentation)
1. **Basic Select** (line 55)
   - Label: "Select Dropdown"
   - Options: Matte Vinyl, Holographic, Glitter
   - ✅ Documented example

2. **Small Select** (line 142)
   - Size: sm
   - Options: Option A, Option B
   - ✅ Documented example

3. **Searchable Select** (line 156)
   - Searchable: true
   - Placeholder: "Search fruits..."
   - Size: sm
   - ✅ Documented example

4. **Multi-Select** (line 175)
   - Multiple: true
   - Placeholder: "Select colors..."
   - Size: sm
   - ✅ Documented example

5. **Error State** (line 193)
   - Error: "Please select a valid option"
   - Size: sm
   - ✅ Documented example

6. **Grouped Options** (line 223)
   - Options with groups: Fruits, Vegetables
   - Placeholder: "Select item..."
   - Size: sm
   - ✅ Documented example

**Status:** ✅ All instances properly configured, comprehensive documentation

---

## 4. Specialized Selectors

### Component: `ShippingSelector`
**Location:** `components/ShippingSelector.tsx`

**Features:**
- Custom shipping option selector
- Animated blob indicator (gooey filter)
- Shows price and time for each option
- Radio-style selection (single choice)
- Custom icon support

**Usage Count:** 0 instances found (component exists but not used)

**Status:** ⚠️ Component exists but not currently used in codebase

---

### Component: `PaymentSelector`
**Location:** `components/PaymentSelector.tsx`

**Features:**
- Payment method selector
- Brand-specific styling (PayPal, Apple Pay, Google Pay)
- Icon-based selection
- Custom color overrides

**Usage Count:** 0 instances found (component exists but not used)

**Status:** ⚠️ Component exists but not currently used in codebase

---

## 5. Radio Groups

### Component: `RadioGroup`
**Location:** `components/ui/RadioGroup.tsx`

**Features:**
- Radio button group with form integration
- Horizontal and vertical orientations
- Error and help text support
- Custom sizing (sm, md, lg)
- Full accessibility support

**Usage Count:** 0 instances found (component exists but not used)

**Status:** ⚠️ Component exists but not currently used in codebase

---

## 6. Checkbox Groups

### Component: `CheckboxGroup`
**Location:** `components/ui/CheckboxGroup.tsx`

**Features:**
- Multiple selection checkbox group
- Horizontal and vertical orientations
- Min/max selection limits
- Error and help text support
- Custom sizing (sm, md, lg)
- Full accessibility support

**Usage Count:** 0 instances found (component exists but not used)

**Status:** ⚠️ Component exists but not currently used in codebase

---

## 7. Toggle Buttons

### Component: `ToggleButton`
**Location:** `components/ToggleButton.tsx`

**Features:**
- Toggle button with active/inactive states
- Multiple active variants (info, success, error, etc.)
- Custom sizing (sm, md, lg)
- Proper accessibility

**Usage Count:** 1 instance

**Instances:**
1. **SectionInteractive.tsx** (line 122)
   - Physics debug toggle
   - Active variant: info
   - Used in interactive states demo

**Status:** ✅ Properly implemented

---

## 8. Legacy Select Implementation

### Component: `BlobInput` with `as="select"`
**Location:** `components/BlobInput.tsx`

**Status:** ⚠️ **DEPRECATED**
- The `BlobInput` component still supports `as="select"` prop
- This is a legacy implementation
- **All instances have been replaced with the `Select` component**
- Documentation in `SectionInputs.tsx` explicitly states: "Use it instead of BlobInput as="select" for all dropdown needs"

**Recommendation:** Consider removing `as="select"` support from `BlobInput` in a future refactor to prevent confusion.

---

## Summary Statistics

| Component Type | Component Name | Instances | Status |
|---------------|----------------|-----------|--------|
| Tabs | BlobTabs | 1 | ✅ Active |
| Segmented Control | BlobSegmentedControl | 8 | ✅ Active |
| Select | Select (UI) | 10 | ✅ Active |
| Specialized Selector | ShippingSelector | 0 | ⚠️ Unused |
| Specialized Selector | PaymentSelector | 0 | ⚠️ Unused |
| Radio Group | RadioGroup | 0 | ⚠️ Unused |
| Checkbox Group | CheckboxGroup | 0 | ⚠️ Unused |
| Toggle | ToggleButton | 1 | ✅ Active |
| Legacy | BlobInput as="select" | 0 | ⚠️ Deprecated |

---

## Recommendations

### 1. **Documentation**
- ✅ `Select` component is well-documented in `SectionInputs.tsx`
- ⚠️ `BlobTabs` and `BlobSegmentedControl` could benefit from dedicated styleguide sections
- ⚠️ `ToggleButton` is documented in `SectionInteractive.tsx` but could be more comprehensive

### 2. **Unused Components**
- Consider removing or documenting `ShippingSelector` and `PaymentSelector` if they're not needed
- `RadioGroup` and `CheckboxGroup` are well-built but unused - consider adding examples to styleguide

### 3. **Consistency**
- All `Select` components are properly configured with placeholders ✅
- All `BlobSegmentedControl` instances follow consistent patterns ✅
- `BlobTabs` usage is minimal but properly implemented ✅

### 4. **Legacy Code**
- `BlobInput as="select"` should be deprecated/removed in future refactor
- All existing instances have been successfully migrated to `Select` component ✅

---

## Component Usage Patterns

### When to Use Each Component:

1. **BlobTabs** - Use for navigation between different views/sections
   - Example: Filter modes in FloatingControls

2. **BlobSegmentedControl** - Use for selecting between related options (2-4 choices)
   - Example: Cut type, view mode, card state

3. **Select** - Use for dropdown selections with many options
   - Example: Material selection, theme selection, any form dropdown

4. **ToggleButton** - Use for on/off or binary state toggles
   - Example: Debug mode, feature flags

5. **RadioGroup** - Use for single selection from multiple options (when not using segmented control)
   - Currently unused, but available for form scenarios

6. **CheckboxGroup** - Use for multiple selections
   - Currently unused, but available for form scenarios

---

## Conclusion

All active components are properly implemented and follow consistent patterns. The `Select` component migration from `BlobInput as="select"` is complete. Several components exist but are unused - these should either be documented in the styleguide or removed if not needed.

