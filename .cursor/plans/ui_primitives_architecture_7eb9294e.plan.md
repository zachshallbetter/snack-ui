---
name: UI Primitives Architecture
overview: Create a new UI primitives layer between design language and component system. Extract common primitives (Button, Badge, Toggle, Input, Checkbox, Radio, Icon, Card) into `components/ui/`, then refactor existing components to use these primitives. Includes migration guide and systematic refactoring approach.
todos:
  - id: create-ui-index
    content: Create or update components/ui/index.ts to export all primitives
    status: pending
  - id: implement-button-primitive
    content: Create Button primitive unifying IconButton, ToggleButton, ResetButton patterns
    status: pending
    dependencies:
      - create-ui-index
  - id: implement-badge-primitive
    content: Create Badge primitive merging Badge and LabelBadge into single source of truth
    status: pending
    dependencies:
      - create-ui-index
  - id: evaluate-toggle-primitive
    content: Evaluate if ToggleGroup needs a Toggle primitive or if blob animation coupling makes extraction impractical
    status: pending
    dependencies:
      - create-ui-index
  - id: evaluate-input-primitive
    content: Evaluate if BlobInput's complexity (scroll tracking, validation, sidebar morphing) makes extraction practical or if composition pattern is better
    status: pending
    dependencies:
      - create-ui-index
  - id: implement-checkbox-primitive
    content: Create Checkbox primitive extracted from BlobCheckbox and CheckboxGroup
    status: pending
    dependencies:
      - create-ui-index
  - id: implement-radio-primitive
    content: Create Radio primitive extracted from RadioGroup
    status: pending
    dependencies:
      - create-ui-index
  - id: implement-icon-primitive
    content: Create Icon primitive wrapper for consistent icon rendering
    status: pending
    dependencies:
      - create-ui-index
  - id: review-card-primitive
    content: Review Card in ui/ to ensure it follows primitive patterns
    status: pending
    dependencies:
      - create-ui-index
  - id: move-typography-to-ui
    content: Move Typography components to ui/ with backwards-compatible re-export strategy
    status: pending
    dependencies:
      - create-ui-index
  - id: review-layout-primitives
    content: Review Stack, Grid, Container in ui/ to ensure they follow primitive patterns
    status: pending
    dependencies:
      - create-ui-index
  - id: document-spacing-system
    content: Document proximity & grouping principles and component encapsulation rules
    status: pending
    dependencies:
      - review-layout-primitives
  - id: refactor-icon-button
    content: Refactor IconButton to use Button primitive
    status: pending
    dependencies:
      - implement-button-primitive
  - id: refactor-action-button
    content: Refactor ActionButton to use Button primitive (currently composes IconButton - good pattern to preserve)
    status: pending
    dependencies:
      - implement-button-primitive
      - refactor-icon-button
  - id: refactor-toggle-button
    content: Refactor ToggleButton to use Toggle primitive (if Toggle primitive is created)
    status: pending
    dependencies:
      - evaluate-toggle-primitive
  - id: refactor-reset-button
    content: Refactor ResetButton to use Button primitive
    status: pending
    dependencies:
      - implement-button-primitive
  - id: refactor-badge-components
    content: Refactor Badge and LabelBadge to use Badge primitive
    status: pending
    dependencies:
      - implement-badge-primitive
  - id: refactor-blob-input
    content: Refactor BlobInput to use Input primitive (if Input primitive is created)
    status: pending
    dependencies:
      - evaluate-input-primitive
  - id: refactor-blob-checkbox
    content: Refactor BlobCheckbox to use Checkbox primitive with blob animations
    status: pending
    dependencies:
      - implement-checkbox-primitive
  - id: refactor-checkbox-group
    content: Refactor CheckboxGroup to use Checkbox primitive
    status: pending
    dependencies:
      - implement-checkbox-primitive
  - id: refactor-radio-group
    content: Refactor RadioGroup to use Radio primitive
    status: pending
    dependencies:
      - implement-radio-primitive
  - id: refactor-toggle-group
    content: Refactor ToggleGroup to use Toggle primitive (if Toggle primitive is created)
    status: pending
    dependencies:
      - evaluate-toggle-primitive
  - id: refactor-composed-ui-components
    content: Refactor Accordion, Alert, Pagination, Select to use primitives
    status: pending
    dependencies:
      - implement-button-primitive
      - implement-badge-primitive
      - implement-icon-primitive
      - evaluate-input-primitive
  - id: update-all-imports
    content: Update all imports across codebase to use primitives
    status: pending
    dependencies:
      - refactor-icon-button
      - refactor-action-button
      - refactor-toggle-button
      - refactor-reset-button
      - refactor-badge-components
  - id: create-migration-guide
    content: Create comprehensive migration guide document in docs/
    status: pending
    dependencies:
      - update-all-imports
  - id: verify-types-tests
    content: Run type-check and tests to ensure no regressions
    status: pending
    dependencies:
      - update-all-imports
  - id: evaluate-slider-primitive
    content: Evaluate if Slider primitive is needed (BlobSlider exists but may not need extraction)
    status: pending
    dependencies:
      - create-ui-index
  - id: refactor-blob-slider
    content: Refactor BlobSlider to use Slider primitive with blob animations
    status: pending
    dependencies:
      - evaluate-slider-primitive
  - id: refactor-blob-number
    content: Refactor BlobNumber to use Input primitive with type='number' (conditional on Input primitive being created)
    status: pending
    dependencies:
      - evaluate-input-primitive
  - id: refactor-blob-tabs
    content: Refactor BlobTabs to use Toggle primitive for individual tabs (conditional on Toggle primitive being created)
    status: pending
    dependencies:
      - evaluate-toggle-primitive
  - id: refactor-quantity-stepper
    content: Refactor QuantityStepper to use Button primitive for increment/decrement
    status: pending
    dependencies:
      - implement-button-primitive
  - id: refactor-dropdown
    content: Refactor Dropdown and DropdownItem to use Button primitive
    status: pending
    dependencies:
      - implement-button-primitive
  - id: refactor-modal
    content: Refactor Modal to use Button primitive for close button
    status: pending
    dependencies:
      - implement-button-primitive
  - id: refactor-tooltip
    content: Refactor Tooltip to use Surface primitive for content
    status: pending
    dependencies:
      - review-card-primitive
  - id: create-primitive-types
    content: Create shared types file for primitives (types.ts)
    status: pending
    dependencies:
      - create-ui-index
  - id: create-primitive-utils
    content: Create utility functions file for primitives (utils.ts)
    status: pending
    dependencies:
      - create-ui-index
  - id: write-unit-tests
    content: Write unit tests for all primitives (including conditional ones if created)
    status: pending
    dependencies:
      - implement-button-primitive
      - implement-badge-primitive
      - evaluate-toggle-primitive
      - evaluate-input-primitive
      - implement-checkbox-primitive
      - implement-radio-primitive
      - implement-icon-primitive
      - evaluate-slider-primitive
  - id: write-integration-tests
    content: Write integration tests for refactored components
    status: pending
    dependencies:
      - refactor-icon-button
      - refactor-blob-input
      - refactor-toggle-group
  - id: visual-regression-testing
    content: Run visual regression tests to ensure no visual changes
    status: pending
    dependencies:
      - update-all-imports
  - id: accessibility-audit
    content: Perform accessibility audit and fix any issues
    status: pending
    dependencies:
      - update-all-imports
  - id: performance-testing
    content: Run performance tests and optimize if needed
    status: pending
    dependencies:
      - update-all-imports
  - id: create-api-documentation
    content: Create comprehensive API documentation for all primitives (including conditional ones if created)
    status: pending
    dependencies:
      - implement-button-primitive
      - implement-badge-primitive
      - evaluate-toggle-primitive
      - evaluate-input-primitive
      - implement-checkbox-primitive
      - implement-radio-primitive
      - implement-icon-primitive
      - evaluate-slider-primitive
  - id: create-composition-guide
    content: Create component composition guide showing how to use primitives
    status: pending
    dependencies:
      - create-api-documentation
  - id: create-breaking-changes-doc
    content: Document all breaking changes and migration paths
    status: pending
    dependencies:
      - update-all-imports
  - id: create-migration-scripts
    content: Create codemod scripts to help with migration
    status: pending
    dependencies:
      - create-migration-guide
  - id: bundle-size-analysis
    content: Analyze bundle size impact and optimize if needed
    status: pending
    dependencies:
      - update-all-imports
  - id: final-cleanup
    content: Remove deprecated components and finalize migration
    status: pending
    dependencies:
      - verify-types-tests
      - visual-regression-testing
      - accessibility-audit
      - performance-testing
---

# UI Primitives Architecture Plan

## Overview

Create a new **UI Primitives** layer that sits between the Design Language (tokens) and Component System. These primitives will be atomic, reusable building blocks that all design system and application components will use.

## Plan Review & Decisions

### Key Architectural Decisions

1. **Directory Structure**: Primitives go directly in `components/ui/` (no `primitives/` subdirectory)

- Simpler imports: `from './ui/Button'` instead of `from './ui/primitives/Button'`
- Aligns with existing structure where Card, Stack, Grid already exist in `components/ui/`

2. **Toggle Primitive Decision**: **EVALUATE FIRST**

- `ToggleGroup` has sophisticated blob animations (gooey SVG filter, trailing blobs)
- The visual behavior is tightly coupled to the blob animation system
- Decision: Evaluate if extraction is practical or if composition pattern is better
- If extraction is impractical, keep `ToggleGroup` as-is and extract only if needed elsewhere

3. **Input Primitive Decision**: **EVALUATE FIRST**

- `BlobInput` handles multiple types (`input`, `textarea`, `select`), password toggle, scroll tracking, validation
- Sidebar morphing is tightly integrated
- Decision: Evaluate if extraction is practical or if composition/slot pattern is better
- Consider: Extract base input logic vs. keep BlobInput as specialized component

4. **ActionButton Pattern**: **PRESERVE COMPOSITION**

- `ActionButton` already composes `IconButton` - this is good composition
- Refactor `IconButton` first, then `ActionButton` will automatically benefit
- Preserve the wrapper pattern as it's already well-designed

5. **Typography Migration Strategy**: **BACKWARDS COMPATIBLE**

- 35+ files import from `components/Typography.tsx`
- Strategy: Move to `components/ui/Typography.tsx` and create re-export in old location
- Add deprecation warning in old location pointing to new import
- Gradual migration over time

6. **InputSideBar Component**: **EVALUATE AS PRIMITIVE**

- Used by `BlobInput`, `BlobCheckbox`, `ToggleGroup`
- Provides unified sidebar feedback system
- Decision: Consider making `InputSideBar` a primitive if it's reusable across components

7. **Optional Primitives** (Defer or Mark as Low Priority):

- `Slider` primitive - `BlobSlider` exists at `components/BlobSlider.tsx` but may not need extraction
- `Image` primitive - Not currently a problem in codebase
- `Dot` primitive - Useful but low priority

### Backwards Compatibility Strategy

- **Old components remain as wrappers** during migration period
- **Deprecation warnings** in development mode pointing to new primitives
- **Re-exports** from old locations where possible
- **Gradual migration** - no breaking changes until all consumers updated
- **Timeline**: Keep old components for at least one major version cycle

## Architecture

```javascript
Design Language (Tokens)
    ↓
UI Primitives (Atomic Components)
    ↓
Design System Components (Composed)
    ↓
Application Components (Domain-Specific)
```



## Directory Structure

```javascript
components/
├── ui/                          # UI Primitives Layer
│   ├── Button.tsx              # Base button (unifies IconButton, ToggleButton, etc.)
│   ├── Badge.tsx               # Unified badge (merges Badge + LabelBadge)
│   ├── Toggle.tsx              # Base toggle primitive
│   ├── Input.tsx               # Base input primitive
│   ├── Checkbox.tsx            # Base checkbox primitive
│   ├── Radio.tsx               # Base radio primitive
│   ├── Icon.tsx                # Icon wrapper primitive
│   ├── Slider.tsx              # Base slider primitive
│   ├── Image.tsx               # Image primitive
│   ├── Dot.tsx                 # Status indicator primitive
│   ├── FormField.tsx           # Form field wrapper primitive
│   ├── Typography.tsx          # Typography primitives (Display, Heading, Body, etc.)
│   ├── Card.tsx                # Card primitive (already exists)
│   ├── Stack.tsx               # Stack layout primitive (already exists)
│   ├── Grid.tsx                # Grid layout primitive (already exists)
│   ├── Container.tsx           # Container primitive (already exists)
│   ├── Surface.tsx             # Surface primitive (already exists)
│   │
│   └── [composed components - may move later]
│       ├── Accordion.tsx       # Uses Button, Card primitives
│       ├── Alert.tsx           # Uses Badge, Icon primitives
│       ├── CheckboxGroup.tsx   # Uses Checkbox primitive
│       ├── RadioGroup.tsx      # Uses Radio primitive
│       ├── Select.tsx          # Uses Input, Button primitives
│       └── ...
│
└── [design system components]
    ├── ToggleGroup.tsx         # Uses Toggle primitive
    ├── BlobInput.tsx          # Uses Input primitive
    ├── BlobCheckbox.tsx       # Uses Checkbox primitive
    ├── ActionButton.tsx       # Uses Button primitive
    ├── IconButton.tsx          # Uses Button primitive
    └── ...
```



## Phase 1: Create Primitives Directory & Core Primitives

### 1.1 Create UI Index (FIRST STEP)

**CRITICAL**: This must be the very first step as it's a prerequisite for clean imports.

- Create `components/ui/index.ts` if it doesn't exist
- Export all existing primitives: Card, Stack, Grid, Container, Surface, FormField
- Set up structure for future primitive exports
- This enables `import { Button, Badge } from './ui'` pattern

### 1.2 Button Primitive (`components/ui/Button.tsx`)

**Purpose:** Unify all button patterns (IconButton, ToggleButton, ActionButton, ResetButton)**API:**

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'success' | 'info' | 'warning' | 'error' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: string;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  loading?: boolean;
}
```

**Implementation:**

- Extract common patterns from `IconButton`, `ToggleButton`, `ResetButton`
- Use design tokens for sizing/spacing
- Support icon-only, text-only, and icon+text modes
- Forward refs properly

### 1.3 Badge Primitive (`components/ui/Badge.tsx`)

**Purpose:** Unify `Badge` and `LabelBadge` into single source of truth**API:**

```typescript
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'info' | 'warning' | 'error' | 'neutral' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'rounded' | 'pill' | 'square';
  icon?: string;
  onClick?: React.MouseEventHandler<HTMLSpanElement>;
}
```

**Implementation:**

- Merge styles from both `Badge.tsx` and `LabelBadge.tsx`
- Support all variants from both components
- Use design tokens consistently

### 1.4 Toggle Primitive (`components/ui/Toggle.tsx`) - EVALUATE FIRST

**Purpose:** Base toggle for use in ToggleGroup and standalone**DECISION NEEDED**: `ToggleGroup` has sophisticated blob animations (gooey SVG filter, trailing blobs) that are tightly coupled. Evaluate if extraction is practical.**Option A: Extract Toggle Primitive**

- Extract from `ToggleButton.tsx`
- Make it composable for use in `ToggleGroup`
- `ToggleGroup` uses Toggle primitive and adds blob animations on top

**Option B: Keep ToggleGroup As-Is**

- If blob animation coupling makes extraction impractical, keep `ToggleGroup` as specialized component
- Only extract `Toggle` if needed elsewhere (e.g., standalone toggle buttons)

**API (if extracted):**

```typescript
interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  activeVariant?: 'primary' | 'success' | 'info' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
}
```



### 1.5 Input Primitive (`components/ui/Input.tsx`) - EVALUATE FIRST

**Purpose:** Base input for BlobInput and other input variants**DECISION NEEDED**: `BlobInput` is complex - handles `input`, `textarea`, `select`, password toggle, scroll tracking, validation states, sidebar morphing. Evaluate if extraction is practical.**Option A: Extract Input Primitive**

- Extract core input logic from `BlobInput.tsx`
- Focus on base functionality (no blob animations, no sidebar)
- `BlobInput` uses Input primitive and adds blob animations + sidebar on top
- Risk: May require significant refactoring of scroll tracking and validation logic

**Option B: Composition Pattern**

- Keep `BlobInput` as specialized component
- Use composition/slot pattern if base input is needed elsewhere
- Extract only if there's clear reuse case

**API (if extracted):**

```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'error' | 'success';
  icon?: string;
  rightIcon?: string;
  onRightIconClick?: () => void;
}
```



### 1.6 Checkbox Primitive (`components/ui/Checkbox.tsx`)

**Purpose:** Base checkbox for BlobCheckbox and CheckboxGroup**API:**

```typescript
interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  checked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary';
}
```

**Implementation:**

- Extract from `BlobCheckbox.tsx` and `CheckboxGroup.tsx`
- Base checkbox rendering without blob animations

### 1.7 Radio Primitive (`components/ui/Radio.tsx`)

**Purpose:** Base radio button for RadioGroup**API:**

```typescript
interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  checked?: boolean;
  size?: 'sm' | 'md' | 'lg';
}
```

**Implementation:**

- Extract from `RadioGroup.tsx` radio rendering logic

### 1.8 Icon Primitive (`components/ui/Icon.tsx`)

**Purpose:** Consistent icon rendering wrapper**API:**

```typescript
interface IconProps {
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
```

**Implementation:**

- Simple wrapper around FontAwesome icons
- Consistent sizing using design tokens

### 1.9 Typography Primitives (`components/ui/Typography.tsx`)

**Purpose:** Move typography system to primitives layer - these are rich content primitives**Typography Components to Move:**

- `Display` - Largest heading (H1)
- `HeadingL` - Large heading (H2)
- `HeadingM` - Medium heading (H3)
- `HeadingS` - Small heading (H4)
- `HeadingXS` - Extra small heading (H5)
- `Lead` - Lead/intro paragraph
- `Body` - Body text
- `BodyStrong` - Bold body text
- `Small` - Small text
- `Caption` - Caption text
- `Label` - Label/overline text
- `Mono` - Monospace/code text
- `Link` - Link text with pink underline (rich content primitive)
- `Blockquote` - Blockquote with pink border (rich content primitive)
- `List` - Ordered/unordered list with pink markers (rich content primitive)

**Implementation Requirements:**

- Move from `components/Typography.tsx` to `components/ui/Typography.tsx`
- Maintain all existing functionality
- Use design tokens for spacing, colors, typography
- Support polymorphic `as` prop
- Proper semantic HTML elements
- Follow typography scale from design system
- Link, Blockquote, List follow pink accent color pattern

### 1.10 Layout Primitives

#### Stack Primitive (`components/ui/Stack.tsx`)

**Purpose:** Stack is already a primitive (handles layout gap/spacing)**Implementation Requirements:**

- Already exists in `components/ui/Stack.tsx` - ensure it follows primitive patterns
- Implements "LAYOUT GAP (BLUE)" principle from design system
- Components never define external margins, only parent layout handles spacing
- Use design tokens for gap values

#### Grid Primitive (`components/ui/Grid.tsx`)

**Purpose:** Grid is already a primitive (handles layout gap/spacing)**Implementation Requirements:**

- Already exists in `components/ui/Grid.tsx` - ensure it follows primitive patterns
- Implements "LAYOUT GAP (BLUE)" principle
- Responsive column support
- Use design tokens for gap values

#### Container Primitive (`components/ui/Container.tsx`)

**Purpose:** Base container primitive following component encapsulation principle**API:**

```typescript
interface ContainerProps {
  children: React.ReactNode;
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  className?: string;
}
```

**Implementation Requirements:**

- Implements "COMPONENT PADDING (PINK)" principle
- Components define internal padding, never external margins
- Use design tokens for padding values
- Support max-width constraints
- Base for cards, surfaces, etc.

### 1.11 Additional Primitives (Optional/Low Priority)

#### Image Primitive (`components/ui/Image.tsx`) - DEFER

**Status:** Not currently a problem in codebase. Defer unless clear need emerges.**Purpose:** Consistent and accessible image rendering**API (if implemented):**

```typescript
interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  aspectRatio?: '1/1' | '4/3' | '16/9' | '3/4' | 'auto';
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  loading?: 'lazy' | 'eager';
  fallbackSrc?: string;
  alt: string; // Required for accessibility
  overlay?: boolean; // Gradient overlay for video thumbnails
  texture?: 'none' | 'grain' | 'dots';
  className?: string;
}
```



#### Dot/Indicator Primitive (`components/ui/Dot.tsx`) - LOW PRIORITY

**Status:** Useful but low priority. Implement if needed for status indicators.**Purpose:** Simple visual indicator for status, presence, or non-interactive states**API (if implemented):**

```typescript
interface DotProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  outlined?: boolean; // For outlined circle style
  className?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
}
```



#### FormField Wrapper (`components/ui/FormField.tsx`)

**Status:** Already exists - review and ensure it follows primitive patterns**Purpose:** Unified input ecology wrapper with sidebar feedback**Implementation Requirements:**

- Already exists in `components/ui/FormField.tsx`
- Review to ensure it follows primitive patterns
- Integrates with sidebar feedback system (morphing vertical bar)
- Validation state management
- Unified ecology principle

#### InputSideBar Component - EVALUATE AS PRIMITIVE

**Status:** Used by `BlobInput`, `BlobCheckbox`, `ToggleGroup` - evaluate if it should be a primitive**Purpose:** Morphing vertical sidebar for input feedback**Current Location:** `components/InputSideBar.tsx`**Decision:** If `InputSideBar` is reusable across multiple components, consider making it a primitive in `components/ui/InputSideBar.tsx`

### 1.12 Spacing System Documentation

**Purpose:** Document and implement proximity & grouping principles**Requirements:**

- Document "Atomic" spacing (for related items like Label + Input) - uses tight spacing
- Document "Component" spacing (for distinct functional blocks) - uses standard spacing
- Create spacing utilities if needed
- Ensure primitives follow component encapsulation:
- Components define internal padding (PINK) - handled by Container/primitive padding
- Layout handles external spacing via gap (BLUE) - handled by Stack/Grid gap
- Never use margins on primitives - spacing between components is parent's responsibility

### 1.12 Review Existing Primitives in ui/

**Already exist and are primitives:**

- `components/ui/Card.tsx` - Already a primitive
- `components/ui/Stack.tsx` - Already a primitive
- `components/ui/Grid.tsx` - Already a primitive
- `components/ui/Container.tsx` - Already a primitive
- `components/ui/Surface.tsx` - Already a primitive
- `components/ui/FormField.tsx` - Already exists, ensure it follows primitive patterns

**Action:** Review and ensure these follow primitive patterns (minimal, composable, use design tokens)

### 1.13 Create/Update UI Index

- Create or update `components/ui/index.ts` to export all primitives
- Export typography components
- Export layout components
- Export all interactive primitives

## Phase 2: Refactor Design System Components

### 2.1 Refactor Button-Based Components

- **IconButton** (`components/IconButton.tsx`): Use `Button` primitive with `icon` prop
- **ActionButton** (`components/ActionButton.tsx`): Use `Button` primitive
- **ToggleButton** (`components/ToggleButton.tsx`): Use `Toggle` primitive
- **ResetButton** (`components/ResetButton.tsx`): Use `Button` primitive with variant

### 2.2 Refactor Badge Components

- **LabelBadge** (`components/LabelBadge.tsx`): Use `Badge` primitive with `shape="pill"`
- Update all `Badge` imports to use primitive version

### 2.3 Refactor Form Components

- **BlobInput** (`components/BlobInput.tsx`): Use `Input` primitive, add blob animations on top
- **BlobCheckbox** (`components/BlobCheckbox.tsx`): Use `Checkbox` primitive, add blob animations
- **CheckboxGroup** (`components/ui/CheckboxGroup.tsx`): Use `Checkbox` primitive
- **RadioGroup** (`components/ui/RadioGroup.tsx`): Use `Radio` primitive
- **Select** (`components/ui/Select.tsx`): Use `Input` and `Button` primitives

### 2.4 Refactor ToggleGroup

- **ToggleGroup** (`components/ToggleGroup.tsx`): Use `Toggle` primitive for individual buttons

### 2.5 Refactor Composed UI Components

- **Accordion** (`components/ui/Accordion.tsx`): Use `Button` primitive
- **Alert** (`components/ui/Alert.tsx`): Use `Badge` and `Icon` primitives
- **Pagination** (`components/ui/Pagination.tsx`): Use `Button` primitive

### 2.6 Move Typography to Primitives

- **Typography** (`components/Typography.tsx`): Move all typography components to `components/ui/Typography.tsx`
- Update all imports across codebase
- Ensure all typography components use design tokens
- Document typography scale usage
- Link, Blockquote, List are rich content primitives with pink accent styling

### 2.7 Ensure Layout Primitives Follow Patterns

- **Stack** (`components/ui/Stack.tsx`): Already exists, ensure it follows primitive patterns
- **Grid** (`components/ui/Grid.tsx`): Already exists, ensure it follows primitive patterns
- **Container** (`components/ui/Container.tsx`): Already exists, ensure it follows primitive patterns
- Update all imports
- Ensure layout components follow spacing principles (no margins, only gap)
- Document component encapsulation principle (padding inside, gap outside)

## Phase 3: Update Imports & Cleanup

### 3.1 Update All Imports

- Find all imports of old components
- Update to use primitives where appropriate
- Use grep to find all usages: `grep -r "from.*IconButton\|from.*Badge\|from.*ToggleButton"`

### 3.2 Deprecation Strategy

- Keep old components as wrappers initially (for backward compatibility)
- Add JSDoc `@deprecated` tags
- Export from primitives with same names where possible

### 3.3 Remove Duplicates

- After migration, remove duplicate implementations
- Consolidate `Badge` and `LabelBadge` into single primitive usage

## Phase 4: Documentation

### 4.1 Create Migration Guide (`docs/ui-primitives-migration.md`)

- Overview of primitives architecture
- Migration steps for each component type
- Examples of before/after
- Common patterns and best practices

### 4.2 Update Component API Standards

- Document primitives usage patterns
- Add examples of composing with primitives

### 4.3 Add JSDoc to Primitives

- Full documentation for each primitive
- Usage examples
- Prop descriptions

## Implementation Order (Operational)

See "Implementation Order (Operational)" section above for detailed phase-by-phase breakdown. Key principle: implement in dependency order, complete each phase before moving to the next.

## Success Criteria

- [ ] All primitives created in `components/ui/`
- [ ] All design system components use primitives
- [ ] No duplicate badge/button implementations
- [ ] All imports updated
- [ ] Migration guide created
- [ ] TypeScript types pass (`pnpm type-check`)
- [ ] Tests pass (`pnpm test:ci`)
- [ ] Visual tests pass (no regressions)

## Files to Create

- `components/ui/Button.tsx`
- `components/ui/Badge.tsx`
- `components/ui/Toggle.tsx`
- `components/ui/Input.tsx`
- `components/ui/Checkbox.tsx`
- `components/ui/Radio.tsx`
- `components/ui/Icon.tsx`
- `components/ui/index.ts`
- `docs/ui-primitives-migration.md`

## Files to Modify

- `components/ui/Card.tsx` → move to primitives
- `components/IconButton.tsx` → use Button primitive
- `components/ActionButton.tsx` → use Button primitive
- `components/ToggleButton.tsx` → use Toggle primitive
- `components/ResetButton.tsx` → use Button primitive
- `components/Badge.tsx` → use Badge primitive (or replace)
- `components/LabelBadge.tsx` → use Badge primitive
- `components/ToggleGroup.tsx` → use Toggle primitive
- `components/BlobInput.tsx` → use Input primitive
- `components/BlobCheckbox.tsx` → use Checkbox primitive
- `components/ui/CheckboxGroup.tsx` → use Checkbox primitive
- `components/ui/RadioGroup.tsx` → use Radio primitive
- `components/ui/Select.tsx` → use Input/Button primitives
- `components/ui/Accordion.tsx` → use Button primitive
- `components/ui/Alert.tsx` → use Badge/Icon primitives
- `components/ui/Pagination.tsx` → use Button primitive
- All files importing these components (update imports)

## Detailed Implementation Specifications

### Button Primitive Details

**File:** `components/ui/Button.tsx`**Full API:**

```typescript
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'success' | 'info' | 'warning' | 'error' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: string;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  children?: React.ReactNode;
  className?: string;
}
```

**Implementation Requirements:**

- Forward refs using `React.forwardRef`
- Support icon-only mode (when `children` is empty and `icon` is provided)
- Support text-only mode (when `icon` is not provided)
- Support icon+text mode (both provided)
- Loading state: show spinner icon, disable button, optionally show loading text
- Use design tokens: `--radius-*`, `--space-*`, `--duration-*`, `--ease-*`
- Proper disabled state styling
- Focus-visible ring for accessibility
- TypeScript: extend `React.ButtonHTMLAttributes<HTMLButtonElement>`
- JSDoc with `@example` tags

**Design Token Mapping:**

- Size `sm`: `px-3 py-1.5 text-[9px]`
- Size `md`: `px-4 py-2 text-[10px]`
- Size `lg`: `px-6 py-3 text-xs`
- Size `xl`: `px-8 py-4 text-sm`
- Variants use CSS custom properties: `var(--primary)`, `var(--radius-md)`, etc.

### Badge Primitive Details

**File:** `components/ui/Badge.tsx`**Full API:**

```typescript
export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'info' | 'warning' | 'error' | 'neutral' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'rounded' | 'pill' | 'square';
  icon?: string;
  iconPosition?: 'left' | 'right';
  onClick?: React.MouseEventHandler<HTMLSpanElement>;
  className?: string;
  'aria-label'?: string;
}
```

**Implementation Requirements:**

- Merge all variants from `Badge.tsx` and `LabelBadge.tsx`
- Support clickable badges (when `onClick` provided)
- Icon support with positioning
- Use semantic HTML (`<span>` by default, `<button>` if clickable)
- Proper ARIA attributes
- Design tokens for spacing and sizing

**Variant Mapping:**

- `primary`: `bg-[var(--primary)] text-white`
- `success`: `bg-emerald-50 text-emerald-600`
- `info`: `bg-blue-50 text-blue-600`
- `warning`: `bg-orange-50 text-orange-600`
- `error`: `bg-red-50 text-red-600`
- `neutral`: `bg-gray-100 text-gray-600`
- `brand`: `bg-[var(--primary)] text-white shadow-sm`

### Toggle Primitive Details

**File:** `components/ui/Toggle.tsx`**Full API:**

```typescript
export interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  activeVariant?: 'primary' | 'success' | 'info' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}
```

**Implementation Requirements:**

- Extract from `ToggleButton.tsx`
- Support active/inactive states
- Variant colors for active state
- Size variants matching Button primitive
- Designed to be used in `ToggleGroup` composition
- Proper ARIA attributes (`aria-pressed`)

### Input Primitive Details

**File:** `components/ui/Input.tsx`**Full API:**

```typescript
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'error' | 'success';
  icon?: string;
  rightIcon?: string;
  onRightIconClick?: () => void;
  label?: string;
  error?: string;
  helpText?: string;
  className?: string;
  containerClassName?: string;
}
```

**Implementation Requirements:**

- Base input without blob animations (animations added in BlobInput)
- Support left/right icons
- Validation states (error/success)
- Label, error, and help text support
- Use design tokens for sizing
- Proper ARIA attributes (`aria-invalid`, `aria-describedby`)
- Forward refs

### Checkbox Primitive Details

**File:** `components/ui/Checkbox.tsx`**Full API:**

```typescript
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  checked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary';
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: string;
  className?: string;
  containerClassName?: string;
}
```

**Implementation Requirements:**

- Base checkbox rendering (no blob animations)
- Support label and description
- Size variants
- Variant colors (default uses gray, primary uses `var(--primary)`)
- Proper ARIA attributes
- Can be used standalone or in CheckboxGroup

### Radio Primitive Details

**File:** `components/ui/Radio.tsx`**Full API:**

```typescript
export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  checked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}
```

**Implementation Requirements:**

- Base radio button rendering
- Support label and description
- Size variants
- Proper ARIA attributes (`role="radio"`, `aria-checked`)
- Designed for use in RadioGroup

### Icon Primitive Details

**File:** `components/ui/Icon.tsx`**Full API:**

```typescript
export interface IconProps {
  name: string; // FontAwesome icon name (e.g., 'fa-heart', 'fa-check')
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
}
```

**Implementation Requirements:**

- Simple wrapper around FontAwesome icons
- Consistent sizing using design tokens
- Size mapping:
- `xs`: `text-[8px]`
- `sm`: `text-[10px]`
- `md`: `text-sm`
- `lg`: `text-base`
- `xl`: `text-lg`
- Proper ARIA support
- Returns `<i>` element with FontAwesome classes

### Slider Primitive (New)

**File:** `components/ui/Slider.tsx`**Purpose:** Base slider for BlobSlider**API:**

```typescript
export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'error' | 'success';
  label?: string;
  showValue?: boolean;
  className?: string;
}
```

**Implementation Requirements:**

- Base range input functionality
- Track and thumb rendering
- Value display option
- Validation states
- No blob animations (added in BlobSlider)

## Additional Components to Refactor

### Phase 2.6: Refactor Slider Components

- **BlobSlider** (`components/BlobSlider.tsx`): Use `Slider` primitive, add blob animations
- Create `Slider` primitive first

### Phase 2.7: Refactor Number Input Components

- **BlobNumber** (`components/BlobNumber.tsx`): Use `Input` primitive with `type="number"`, add blob styling

### Phase 2.8: Refactor Tab Components

- **BlobTabs** (`components/BlobTabs.tsx`): Use `Toggle` primitive for individual tabs, add blob animations

### Phase 2.9: Refactor Stepper Components

- **QuantityStepper** (`components/QuantityStepper.tsx`): Use `Button` primitive for increment/decrement buttons

### Phase 2.10: Refactor Dropdown Components

- **Dropdown** (`components/Dropdown.tsx`): Use `Button` primitive for trigger, `Surface` for menu
- **DropdownItem** (`components/Dropdown.tsx`): Use `Button` primitive

### Phase 2.11: Refactor Modal Components

- **Modal** (`components/ui/Modal.tsx`): Use `Button` primitive for close button, `Surface` for content

### Phase 2.12: Refactor Tooltip Components

- **Tooltip** (`components/ui/Tooltip.tsx`): Use `Surface` primitive for tooltip content

### Phase 2.13: Refactor Other UI Components

- **Pagination** (`components/ui/Pagination.tsx`): Already uses IconButton, update to use Button primitive
- **Breadcrumb** (`components/ui/Breadcrumb.tsx`): Check for button usage
- **Avatar** (`components/ui/Avatar.tsx`): May not need primitives, but check for consistency

## Testing Strategy

### Phase 5: Comprehensive Testing

### 5.1 Unit Tests

**Files to Create:**

- `components/ui/__tests__/Button.test.tsx`
- `components/ui/__tests__/Badge.test.tsx`
- `components/ui/__tests__/Toggle.test.tsx`
- `components/ui/__tests__/Input.test.tsx`
- `components/ui/__tests__/Checkbox.test.tsx`
- `components/ui/__tests__/Radio.test.tsx`
- `components/ui/__tests__/Icon.test.tsx`
- `components/ui/__tests__/Slider.test.tsx`

**Test Coverage:**

- All props work correctly
- Variants render properly
- Sizes apply correctly
- Event handlers fire
- Ref forwarding works
- Accessibility attributes present
- Disabled states work
- Loading states work (Button)
- Validation states work (Input, Checkbox)

### 5.2 Integration Tests

**Files to Create:**

- `components/__tests__/IconButton.integration.test.tsx` (tests IconButton uses Button primitive)
- `components/__tests__/BlobInput.integration.test.tsx` (tests BlobInput uses Input primitive)
- `components/__tests__/ToggleGroup.integration.test.tsx` (tests ToggleGroup uses Toggle primitive)

**Test Coverage:**

- Components correctly use primitives
- Props pass through correctly
- Composed behavior works
- No regressions in functionality

### 5.3 Visual Regression Tests

**Files to Update:**

- Update existing visual tests in `tests/visual/`
- Add new visual tests for primitives
- Ensure all variants/sizes are tested

**Test Coverage:**

- All primitive variants render correctly
- All sizes render correctly
- Composed components look identical to before
- No visual regressions

### 5.4 Accessibility Tests

**Tools:**

- Use `@testing-library/react` for accessibility queries
- Use `jest-axe` for automated accessibility testing
- Manual testing with screen readers

**Test Coverage:**

- ARIA attributes present and correct
- Keyboard navigation works
- Focus management works
- Screen reader announcements correct
- Color contrast meets WCAG AA
- Focus indicators visible

### 5.5 Performance Tests

**Metrics to Track:**

- Component render time
- Bundle size impact
- Re-render frequency
- Memory usage

**Tools:**

- React DevTools Profiler
- Bundle analyzer
- Lighthouse CI

## Accessibility Requirements

### Phase 6: Accessibility Audit & Implementation

### 6.1 ARIA Attributes

**Requirements for All Primitives:**

- Proper `role` attributes
- `aria-label` or `aria-labelledby` when needed
- `aria-describedby` for help text/errors
- `aria-invalid` for validation states
- `aria-disabled` for disabled states
- `aria-pressed` for toggle buttons
- `aria-checked` for checkboxes/radios
- `aria-expanded` for collapsible components

### 6.2 Keyboard Navigation

**Requirements:**

- All interactive primitives keyboard accessible
- Tab order logical
- Enter/Space activate buttons
- Arrow keys for groups (ToggleGroup, Tabs)
- Escape closes modals/dropdowns
- Focus trap in modals
- Focus return after modal close

### 6.3 Focus Management

**Requirements:**

- Visible focus indicators (focus-visible rings)
- Focus trap in modals
- Focus return after close
- Programmatic focus management
- Skip links where appropriate

### 6.4 Screen Reader Support

**Requirements:**

- Semantic HTML where possible
- Proper heading hierarchy
- Alt text for icons
- Live regions for dynamic content
- Announcements for state changes

### 6.5 Color Contrast

**Requirements:**

- All text meets WCAG AA contrast (4.5:1 for normal text, 3:1 for large text)
- Focus indicators meet contrast requirements
- Error states clearly distinguishable

## Performance Considerations

### Phase 7: Performance Optimization

### 7.1 Code Splitting

- Primitives should be tree-shakeable
- Use named exports, not default exports
- Avoid side effects in module scope

### 7.2 Memoization

- Use `React.memo` for primitives that receive stable props
- Memoize expensive computations (style calculations)
- Use `useMemo` for derived values
- Use `useCallback` for event handlers passed as props

### 7.3 Bundle Size

- Minimize dependencies
- Use design tokens instead of hardcoded values
- Avoid duplicating logic
- Tree-shake unused variants (if using variant objects)

### 7.4 Render Optimization

- Avoid unnecessary re-renders
- Use refs for DOM access when possible
- Debounce/throttle expensive operations
- Virtualize long lists (future consideration)

## Type System Enhancements

### Phase 8: Type Safety Improvements

### 8.1 Shared Types

**File:** `components/ui/types.ts`**Types to Create:**

```typescript
export type PrimitiveSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type PrimitiveVariant = 'default' | 'primary' | 'success' | 'info' | 'warning' | 'error';
export type ValidationState = 'idle' | 'success' | 'error' | 'loading';
export type ShapeVariant = 'rounded' | 'pill' | 'square';
```



### 8.2 Type Utilities

**File:** `components/ui/utils.ts`**Utilities:**

- Type guards for validation
- Prop type extractors
- Variant type helpers

### 8.3 Strict Type Checking

- Enable strict mode in `tsconfig.json` if not already
- Use `satisfies` operator for variant objects
- Proper generic constraints
- Discriminated unions for variant props

## Documentation Structure

### Phase 9: Comprehensive Documentation

### 9.1 Migration Guide (`docs/ui-primitives-migration.md`)

**Sections:**

1. Overview of primitives architecture
2. Why primitives?
3. Migration strategy
4. Component-by-component migration guide
5. Before/after examples
6. Common patterns
7. Troubleshooting
8. Breaking changes
9. Rollback procedure

### 9.2 Primitives API Reference (`docs/ui-primitives-api.md`)

**For Each Primitive:**

- Full API documentation
- Prop descriptions with types
- Usage examples
- Variant examples
- Size examples
- Accessibility notes
- Best practices

### 9.3 Component Composition Guide (`docs/component-composition.md`)

**Sections:**

- How to compose with primitives
- Examples of design system components
- Patterns for adding animations
- Patterns for adding validation
- Patterns for adding complex interactions

### 9.4 Design Tokens Reference (`docs/design-tokens.md`)

**Sections:**

- List of all design tokens
- Usage in primitives
- How to extend tokens
- Token naming conventions

### 9.5 Accessibility Guide (`docs/accessibility-guide.md`)

**Update with:**

- Primitives accessibility features
- How to use ARIA attributes
- Keyboard navigation patterns
- Screen reader testing

### 9.6 Comprehensive Migration Document (`docs/ui-primitives-migration.md`)

**Structure:**This will be the master migration document covering all design system sections and their migration to primitives.**Sections:**

1. **Overview & Philosophy**

- Why primitives?
- Architecture layers
- Migration strategy

2. **Section 01: Typography Primitives**

- Display, Headings, Body, Lead, Small, Caption, Label, Mono
- Link, Blockquote, List (rich content primitives)
- Migration from `components/Typography.tsx`
- Typography scale reference

3. **Section 02: Interactive Primitives**

- Button (physics: hover scale 1.05, active scale 0.85)
- Touch targets (44x44px minimum)
- Disabled states (layout stability, visual feedback)
- Loading states (morphing animations)
- Icon primitive (rounded vs circle variants)
- Migration from IconButton, ActionButton, ToggleButton, ResetButton

4. **Section 03: Form Primitives**

- Input (standard, password, textarea)
- Checkbox, Radio
- Select (searchable, multi-select, grouped)
- Slider, Number input
- FormField wrapper (unified ecology with sidebar feedback)
- Validation states (idle, loading, success, error)
- Sidebar feedback system (morphing vertical bar)
- Migration from BlobInput, BlobCheckbox, BlobNumber, BlobSlider, Select

5. **Section 04: Layout Primitives**

- Stack (vertical/horizontal, gap spacing)
- Grid (responsive columns, dense packing)
- Container (component padding)
- Bento Grid System (responsive collapse, card spanning)
- Proximity & Grouping principles
- Component encapsulation (padding inside, gap outside)
- Migration from Stack, Grid, Container

6. **Section 05: Depth & Elevation System**

- Shadow tokens (--shadow-1, --shadow-2, --shadow-3, --shadow-glass)
- Elevation levels (L0: Flat, L1: Grounded, L2: Raised, L3: Floating)
- Card primitive (elevation support)
- Surface primitive (elevation support)
- Interactive state elevation (hover/active translate-y)
- Custom Tailwind shadow implementation
- Migration from Card, Surface

7. **Section 06: Badge & Status Primitives**

- Badge (unified Badge + LabelBadge)
- Dot/Indicator primitive (simple status indicators)
- Status coloring (semantic colors)
- Migration from Badge, LabelBadge

8. **Section 07: Media & Image Primitives**

- Image primitive (aspect ratios, object-fit, lazy loading)
- Media container (video, square, portrait)
- Overlay system (gradient, texture)
- Migration from ProductCard images, Avatar, media components

9. **Section 08: Data Display Primitives**

- Card with texture (dots texture for data cards)
- Status-driven coloring
- Density principles (spacious padding)
- Migration from OrderCard, data display components

10. **Section 09: Toggle & Tab Primitives**

    - Toggle primitive (base toggle button)
    - ToggleGroup (blob animations)
    - BlobTabs (tab system with blob animations)
    - Migration from ToggleButton, ToggleGroup, BlobTabs

11. **Section 10: Component Composition Patterns**

    - How to compose with primitives
    - Adding animations on top of primitives
    - Morphing patterns (conservation of mass)
    - Blob animation system
    - Texture overlays

12. **Section 11: Breaking Changes**

    - Import path changes
    - API changes
    - Behavior changes
    - Migration steps for each

13. **Section 12: Testing & Validation**

    - Unit tests
    - Integration tests
    - Visual regression tests
    - Accessibility tests

14. **Section 13: Rollout Timeline**

    - Week-by-week breakdown
    - Dependencies
    - Risk mitigation

**Each Section Should Include:**

- Overview of the section
- Primitives involved
- Design principles/rules
- Before/after code examples
- Migration steps
- Common patterns
- Troubleshooting

## Migration Utilities

### Phase 10: Migration Tools

### 10.1 Codemod Script

**File:** `scripts/migrate-to-primitives.js`**Functionality:**

- Find and replace imports
- Update component usage
- Add deprecation warnings
- Generate migration report

### 10.2 Migration Checklist Generator

**File:** `scripts/generate-migration-checklist.js`**Functionality:**

- Scan codebase for component usage
- Generate checklist of files to update
- Prioritize by usage frequency

### 10.3 Type Check Script

**File:** `scripts/check-primitive-types.ts`**Functionality:**

- Verify all primitives export correct types
- Check for type mismatches
- Validate prop types

## Implementation Order (Operational)

### Operational Implementation Sequence

Implementation follows dependency order - each step builds on previous steps. No timeline constraints, focus on completing each phase before moving to the next.

### Phase 1: Foundation & Infrastructure (PRIORITY ORDER)

1. **Create `components/ui/index.ts`** (FIRST - prerequisite for all imports)

- Export existing primitives: Card, Stack, Grid, Container, Surface, FormField
- Set up structure for future exports

2. **Review existing primitives in `components/ui/`**

- Card, Stack, Grid, Container, Surface, FormField
- Ensure they follow primitive patterns (minimal, composable, use design tokens)

3. **Set up testing infrastructure**

- Test file structure
- Testing utilities

4. **Create type definitions and utilities**

- `components/ui/types.ts` - shared types
- `components/ui/utils.ts` - utility functions

5. **Create migration guide structure**

### Phase 2: Core Interactive Primitives (PRIORITY ORDER)

1. **Implement Button primitive** (HIGHEST PRIORITY - 4+ components use button patterns)

- Unifies IconButton, ToggleButton, ResetButton, ActionButton patterns
- Most commonly used primitive

2. **Implement Icon primitive** (HIGH PRIORITY - used by Button and everywhere)

- Consistent icon rendering wrapper
- Used by Button primitive

3. **Implement Badge primitive** (HIGH PRIORITY - clear duplication)

- Unifies Badge + LabelBadge into single source of truth
- Clear duplication issue

4. **Evaluate Toggle primitive** (EVALUATE FIRST)

- Decision: Extract or keep ToggleGroup as specialized component?
- If extraction impractical, defer

### Phase 3: Form Primitives (PRIORITY ORDER)

1. **Implement Checkbox primitive** (HIGH PRIORITY - embedded in CheckboxGroup, not reusable)

- Extract from CheckboxGroup inline rendering
- Used by BlobCheckbox and CheckboxGroup

2. **Implement Radio primitive** (HIGH PRIORITY - embedded in RadioGroup, not reusable)

- Extract from RadioGroup inline rendering
- Used by RadioGroup

3. **Evaluate Input primitive** (EVALUATE FIRST)

- Decision: Extract from BlobInput or keep as specialized component?
- Consider complexity: scroll tracking, validation, sidebar morphing
- If extraction impractical, defer

4. **Review FormField** (ALREADY EXISTS)

- Ensure it follows primitive patterns
- Unified ecology principle

5. **Evaluate Slider primitive** (DEFER - BlobSlider exists but may not need extraction)

- Only implement if clear reuse case emerges

### Phase 4: Layout & Structure Primitives

- Review Card, Stack, Grid, Container, Surface in `components/ui/` (already exist)
- Ensure they follow primitive patterns
- Document spacing system principles

### Phase 5: Content & Media Primitives

- Move Typography to primitives (all text components)
- Implement Image primitive (media handling)
- Implement Dot primitive (status indicators)

### Phase 6: Refactor Button-Based Components

- Refactor IconButton (uses Button primitive)
- Refactor ActionButton (uses Button primitive)
- Refactor ToggleButton (uses Toggle primitive)
- Refactor ResetButton (uses Button primitive)

### Phase 7: Refactor Badge Components

- Refactor Badge (uses Badge primitive)
- Refactor LabelBadge (uses Badge primitive)

### Phase 8: Refactor Form Components

- Refactor BlobInput (uses Input + FormField primitives)
- Refactor BlobCheckbox (uses Checkbox primitive)
- Refactor BlobNumber (uses Input primitive)
- Refactor BlobSlider (uses Slider primitive)
- Refactor CheckboxGroup (uses Checkbox primitive)
- Refactor RadioGroup (uses Radio primitive)
- Refactor Select (uses Input + Button primitives)

### Phase 9: Refactor Layout Components

- Refactor ToggleGroup (uses Toggle primitive)
- Refactor BlobTabs (uses Toggle primitive)
- Refactor QuantityStepper (uses Button primitive)

### Phase 10: Refactor Composed UI Components

- Refactor Accordion (uses Button primitive)
- Refactor Alert (uses Badge + Icon primitives)
- Refactor Pagination (uses Button primitive)
- Refactor Dropdown (uses Button primitive)
- Refactor Modal (uses Button + Card primitives)
- Refactor Tooltip (uses Surface primitive)

### Phase 11: Update Imports & Integration

- Update all imports across codebase
- Ensure all components use primitives
- Fix any integration issues

### Phase 12: Testing & Validation

- Write unit tests for all primitives
- Write integration tests for refactored components
- Run visual regression tests
- Perform accessibility audit
- Run performance tests
- Type checking validation

### Phase 13: Documentation & Cleanup

- Complete migration guide
- Complete API documentation
- Document all design system sections
- Remove deprecated components (or mark for removal)
- Final bundle size analysis

## Breaking Changes Documentation

### Phase 12: Breaking Changes Tracking

### 12.1 Document All Breaking Changes

**File:** `docs/breaking-changes.md`**Include:**

- Component API changes
- Prop name changes
- Behavior changes
- Import path changes
- Migration steps for each breaking change

### 12.2 Deprecation Warnings

- Add `@deprecated` JSDoc tags to old components
- Console warnings in development
- Link to migration guide in warnings

### 12.3 Version Strategy

- Consider semantic versioning
- Major version bump for breaking changes
- Provide migration path

## Edge Cases & Error Handling

### Phase 13: Edge Case Handling

### 13.1 Input Validation

- Handle invalid prop combinations
- Type checking at runtime (development only)
- Console warnings for misuse
- Graceful degradation

### 13.2 Browser Compatibility

- Test in all supported browsers
- Polyfills if needed
- CSS fallbacks
- Feature detection

### 13.3 Error Boundaries

- Wrap primitives in error boundaries where appropriate
- Graceful error messages
- Fallback UI for errors

### 13.4 Null/Undefined Handling

- Proper handling of optional props
- Default values
- Null checks where needed

## Success Metrics

### Phase 14: Measurement & Validation

### 14.1 Code Quality Metrics

- [ ] TypeScript strict mode passes
- [ ] All tests pass (unit, integration, visual)
- [ ] No linter errors
- [ ] Code coverage > 80% for primitives
- [ ] Bundle size increase < 5%

### 14.2 Functionality Metrics

- [ ] All existing components work identically
- [ ] No visual regressions
- [ ] No accessibility regressions
- [ ] Performance maintained or improved

### 14.3 Developer Experience Metrics

- [ ] Migration guide complete
- [ ] API documentation complete
- [ ] Examples provided
- [ ] Type definitions complete
- [ ] Developer feedback positive

## Files to Create (Expanded List)

### Primitives

- `components/ui/index.ts` (create - FIRST STEP, export all primitives)
- `components/ui/Button.tsx` (new - HIGH PRIORITY)
- `components/ui/Badge.tsx` (new - HIGH PRIORITY)
- `components/ui/Icon.tsx` (new - HIGH PRIORITY)
- `components/ui/Checkbox.tsx` (new - HIGH PRIORITY)
- `components/ui/Radio.tsx` (new - HIGH PRIORITY)
- `components/ui/Typography.tsx` (move from components/Typography.tsx - with backwards-compatible re-export)
- `components/ui/types.ts` (new - shared types)
- `components/ui/utils.ts` (new - utility functions)

**Evaluate First (may not be needed):**

- `components/ui/Toggle.tsx` (evaluate if ToggleGroup needs extraction)
- `components/ui/Input.tsx` (evaluate if BlobInput extraction is practical)

**Optional/Low Priority (defer unless needed):**

- `components/ui/Slider.tsx` (evaluate if BlobSlider needs extraction)
- `components/ui/Image.tsx` (defer - not currently a problem)
- `components/ui/Dot.tsx` (low priority - implement if needed)

**Already exist in components/ui/ (review and ensure primitive patterns):**

- `components/ui/Card.tsx` (already exists)
- `components/ui/Stack.tsx` (already exists)
- `components/ui/Grid.tsx` (already exists)
- `components/ui/Container.tsx` (already exists)
- `components/ui/Surface.tsx` (already exists)
- `components/ui/FormField.tsx` (already exists)

### Tests

- `components/ui/__tests__/Button.test.tsx`
- `components/ui/__tests__/Badge.test.tsx`
- `components/ui/__tests__/Toggle.test.tsx`
- `components/ui/__tests__/Input.test.tsx`
- `components/ui/__tests__/Checkbox.test.tsx`
- `components/ui/__tests__/Radio.test.tsx`
- `components/ui/__tests__/Icon.test.tsx`
- `components/ui/__tests__/Slider.test.tsx`
- `components/__tests__/IconButton.integration.test.tsx`
- `components/__tests__/BlobInput.integration.test.tsx`
- `components/__tests__/ToggleGroup.integration.test.tsx`

### Documentation

- `docs/ui-primitives-migration.md` (new - comprehensive migration guide covering all sections)
- `docs/ui-primitives-api.md`
- `docs/component-composition.md` (update existing)
- `docs/design-tokens.md` (update existing)
- `docs/accessibility-guide.md` (update existing)
- `docs/breaking-changes.md`
- `docs/spacing-system.md` (new - document proximity & grouping principles)
- `docs/typography-primitives.md` (new - typography scale reference)
- `docs/depth-elevation-system.md` (new - shadow tokens, elevation levels)
- `docs/interactive-states.md` (new - button physics, touch targets, morphing)
- `docs/form-primitives.md` (new - input ecology, validation states, sidebar feedback)
- `docs/bento-grid-system.md` (new - responsive grid, dense packing)
- `docs/data-display-principles.md` (new - row ecology, status coloring, texture, density)

### Scripts

- `scripts/migrate-to-primitives.js`
- `scripts/generate-migration-checklist.js`
- `scripts/check-primitive-types.ts`

## Files to Modify (Expanded List)

### Move to Primitives

- `components/ui/Card.tsx` → `components/ui/Card.tsx`

### Refactor to Use Primitives

- `components/IconButton.tsx`
- `components/ActionButton.tsx`
- `components/ToggleButton.tsx`
- `components/ResetButton.tsx`
- `components/Badge.tsx`
- `components/LabelBadge.tsx`
- `components/ToggleGroup.tsx`
- `components/BlobInput.tsx`
- `components/BlobCheckbox.tsx`
- `components/BlobSlider.tsx` (if Slider primitive is created)
- `components/BlobNumber.tsx`
- `components/BlobTabs.tsx`
- `components/QuantityStepper.tsx`
- `components/Dropdown.tsx`
- `components/ui/CheckboxGroup.tsx`
- `components/ui/RadioGroup.tsx`
- `components/ui/Select.tsx`
- `components/ui/Accordion.tsx`
- `components/ui/Alert.tsx`
- `components/ui/Pagination.tsx`
- `components/ui/Modal.tsx`
- `components/ui/Tooltip.tsx`
- All files importing these components (update imports)

## Notes

- Primitives should be **minimal** - no complex animations or design-specific features
- Design system components add the "blob" animations, morphing, etc. on top of primitives
- Use design tokens consistently (`--radius-*`, `--space-*`, `--shadow-*`)
- Follow existing component API standards from `docs/component-api-standards.md`
- Maintain backward compatibility during migration (keep old components as wrappers initially)
- All primitives must forward refs properly
- All primitives must support all standard HTML attributes
- All primitives must have proper TypeScript types
- All primitives must have JSDoc documentation
- All primitives must have unit tests
- All primitives must be accessible (WCAG AA compliant)