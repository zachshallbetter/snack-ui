---
name: Fix Dark Variant Toggle Group
overview: "Fix the dark variant toggle group styling to match the design: deselected toggles should have dark backgrounds (dark blue/gray) with white text, and selected should be pink/magenta. Also review and fix other dark elements following existing code patterns."
todos:
  - id: fix-toggle-dark-deselected
    content: Update ToggleGroup dark variant deselected state to use dark background (slate-900 or blue-950) with white text instead of white background
    status: completed
  - id: verify-toggle-dark-selected
    content: Verify selected state uses pink/magenta background (bg-[var(--primary)]) with white text
    status: completed
  - id: fix-atomic-anatomy-labels
    content: Ensure AtomicAnatomyBlock labels show correct colors (light gray for deselected, white for selected)
    status: completed
    dependencies:
      - fix-toggle-dark-deselected
  - id: review-other-dark-elements
    content: Review other components using dark backgrounds (Select, Input, etc.) for consistency
    status: completed
  - id: update-style-guide-examples
    content: Verify SectionToggleGroup examples show correct dark variant styling
    status: completed
    dependencies:
      - fix-toggle-dark-deselected
---

# Fix Dark Variant Toggle Group and Dark Elements

## Current Issues

- Dark variant deselected toggles are currently white with gray text (should be dark with white text)
- Need to match the design where deselected are dark blue/gray backgrounds
- Other dark elements may need similar fixes

## Implementation Plan

### 1. Fix ToggleGroup Dark Variant Styling

**File**: `components/ToggleGroup.tsx`

- Update deselected state for dark variant (line ~338-339):
- Change from `bg-white text-gray-600` to dark background with white text
- Use Tailwind classes following existing pattern: `bg-slate-900` or `bg-blue-950` for dark blue, or `bg-gray-800` for dark gray
- Ensure white text: `text-white [&_*]:text-white`
- Add appropriate border: `border border-slate-800` or `border-gray-700`
- Keep selected state as pink/magenta: `bg-[var(--primary)]` (already correct)
- Container styling (line ~71): Already uses `bg-gray-800 border-gray-700` which is correct

### 2. Review AtomicAnatomyBlock Styling

**File**: `components/AtomicAnatomyBlock.tsx`

- Currently uses `variant="dark"` with `enableBlob={false}`
- Labels should be light gray (`text-gray-400`) for deselected, white for selected
- Value badges (purple pills) should have white text when selected, gray-700 when deselected
- Ensure the toggle group fills width: already has `width="fill"` ✓

### 3. Add CSS Variables for Dark Surfaces (Optional Enhancement)

**File**: `index.html`

- Consider adding dark surface tokens following existing pattern:
- `--dark-surface: #1e293b` (slate-800)
- `--dark-container: #0f172a` (slate-900)
- Or use Tailwind classes directly (following current pattern)

### 4. Review Other Dark Elements

**Files to check**:

- `components/ui/Select.tsx` - Check if it has dark variant support
- `components/ui/Input.tsx` - Check dark variant styling
- Any other components using `bg-gray-900`, `bg-gray-800` that might need consistency

### 5. Update Style Guide Examples

**File**: `pages/styleguide/SectionToggleGroup.tsx`

- Ensure the "All Variants" section shows correct dark variant styling
- Verify examples match the fixed implementation

## Color Choices (Following Existing Patterns)

- Use Tailwind classes directly (matches existing codebase pattern)
- Dark deselected: `bg-slate-900` or `bg-blue-950` (dark blue) or `bg-gray-800` (dark gray)
- Dark selected: `bg-[var(--primary)]` (pink/magenta)
- Text: `text-white` for dark backgrounds
- Borders: `border-slate-800` or `border-gray-700` for dark elements

## Testing

- Verify dark variant shows dark deselected toggles with white text
- Verify selected toggle is pink/magenta with white text